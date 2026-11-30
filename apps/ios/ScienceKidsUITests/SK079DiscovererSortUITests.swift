import XCTest

/// SK-079 B, app part: the Discoverer baskets (every basket at once, words on the baskets and the
/// cards, the XP chip) on the iOS test lesson `apps/ios/TestContent/discoverer/fixture-discoverer-sort`
/// (3 baskets × 8 cards; words from `nao-bo-va-giac-quan/01` plus the designer's two draft cards),
/// played from the repo's folder with `-SKContentFolder` (no pack, no audio, stand-in pictures):
/// the built pack has no Discoverer lesson with baskets yet. Rerun on the real lessons once the
/// pack is rebuilt after the SK-079 lô giỏ.
///
/// What the voice does is checked by unit tests (`DiscovererSortTests`: a wrong card's feedback
/// is not read by itself); here the speaker's label says it has a hint ("Listen to the hint").
/// The lit basket and the wrong mark are read from the debug probe (`-SKPlayProbe YES`).
@MainActor
final class SK079DiscovererSortUITests: XCTestCase {
    static let lessonID = "00000000-0000-4000-8000-0000000079b2"
    struct Words { let en: String; let vi: String }
    let start = Words(en: "Look at each job. Which basket fits it?", vi: "Em xem từng việc. Việc đó hợp với giỏ nào?")
    let done = Words(en: "Great! Your brain does all these jobs.", vi: "Tuyệt! Bộ não của em làm hết những việc này.")
    let pulseFeedback = Words(en: "Do you have to tell your heart to beat?", vi: "Em có phải bảo tim đập không?")
    /// Every card and its basket (the fixture).
    let cards: [(key: String, group: String)] = [
        ("tray_book", "tray_think"), ("tray_bike", "tray_move"), ("tray_pulse", "tray_auto"), ("tray_puzzle", "tray_think"),
        ("tray_sweat", "tray_auto"), ("tray_jump", "tray_move"), ("tray_run", "tray_move"), ("tray_blink", "tray_auto"),
    ]
    let groupNames = ["tray_think": Words(en: "Think and remember", vi: "Suy nghĩ và ghi nhớ"),
                      "tray_move": Words(en: "Move", vi: "Cử động"),
                      "tray_auto": Words(en: "Without thinking", vi: "Không cần nghĩ")]

    override func setUp() {
        continueAfterFailure = false
    }

    /// Bắt đầu → xem to → sai (feedback printed, speaker "Listen to the hint") → sai lần 2 (the
    /// right basket lit) → đúng → hết thẻ (praise, arrow) → Quiz → Thưởng: XP counts
    /// `xp_game_complete` once (2 × 10 + 10 = 30; two questions do not complete a lesson, so no
    /// `xp_lesson_complete`). Reduce Motion: the wrong card is home at
    /// once, the right one in at once.
    func testDiscovererBaskets() throws {
        let app = launch(reduceMotion: true)
        let chip = element(app, "lesson.play.xp")
        XCTAssertTrue(chip.exists, "the XP chip in the header")
        XCTAssertTrue(chip.label.contains("10 XP"), "chip: \(chip.label)")
        XCTAssertTrue(says(bubble(app), start), "start: \(bubble(app))")
        XCTAssertEqual(app.buttons["lesson.play.listen"].label, "Listen again")
        // One screen: no scrolling (the drag lifts at once), every card on screen, touch ≥ 56.
        XCTAssertTrue(element(app, "lesson.play.dragmode.immediate").exists,
                      "3 baskets + 8 cards fit: \(element(app, "lesson.play.dragmode.hold").value ?? "")")
        let screen = app.windows.firstMatch.frame
        for (key, _) in cards {
            let frame = card(app, key).frame
            XCTAssertTrue(card(app, key).isHittable, "\(key) on screen")
            XCTAssertLessThanOrEqual(frame.maxY, screen.maxY, "\(key) above the bottom edge")
            XCTAssertGreaterThanOrEqual(frame.height, 56, "\(key) touch target")
        }
        for key in groupNames.keys {
            XCTAssertGreaterThanOrEqual(basket(app, key).frame.height, 150, "basket \(key)")
        }
        shot(app, "sk079-01-start")

        // SK-054: a card's VoiceOver label is its name only, never its basket.
        let pulseLabel = card(app, "tray_pulse").label
        XCTAssertTrue(pulseLabel.contains("Heart beating"), pulseLabel)
        for name in groupNames.values { XCTAssertFalse(pulseLabel.contains(name.en) || pulseLabel.contains(name.vi), pulseLabel) }

        // Wrong once, from the big view.
        card(app, "tray_pulse").tap()
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "a tap opens the big view")
        let mini = app.buttons["lesson.play.zoom.sort.tray_think"].firstMatch
        XCTAssertTrue(mini.waitForExistence(timeout: 3))
        XCTAssertGreaterThanOrEqual(mini.frame.height, 56, "small basket touch target")
        XCTAssertTrue(mini.label.hasPrefix("Put in Think and remember"), mini.label)
        shot(app, "sk079-02-zoom")
        mini.tap()
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
        sleep(1)
        XCTAssertTrue(card(app, "tray_pulse").exists, "a wrong card stays on the shelf")
        XCTAssertFalse(basket(app, "tray_think").label.contains("Heart beating"), basket(app, "tray_think").label)
        XCTAssertTrue(says(bubble(app), pulseFeedback), "the feedback is printed: \(bubble(app))")
        XCTAssertEqual(app.buttons["lesson.play.listen"].label, "Listen to the hint", "the speaker offers the hint")
        XCTAssertEqual(refusals(app), 1)
        XCTAssertNil(lit(app), "one wrong: nothing lit")
        shot(app, "sk079-03-wrong-feedback")

        // Wrong twice (a drag onto Move): Without thinking lights.
        card(app, "tray_pulse").press(forDuration: 0.6, thenDragTo: basket(app, "tray_move"))
        sleep(1)
        XCTAssertTrue(card(app, "tray_pulse").isHittable, "Reduce Motion: home at once")
        XCTAssertEqual(refusals(app), 2)
        XCTAssertEqual(lit(app), "tray_auto", "max_tries 2: the right basket lit")
        shot(app, "sk079-04-second-wrong-lit")

        // Right: in, and locked in.
        card(app, "tray_pulse").press(forDuration: 0.6, thenDragTo: basket(app, "tray_auto"))
        XCTAssertTrue(card(app, "tray_pulse").waitForNonExistence(timeout: 0.5), "Reduce Motion: in at once")
        XCTAssertTrue(basket(app, "tray_auto").label.contains("Heart beating"), basket(app, "tray_auto").label)
        XCTAssertEqual(app.buttons["lesson.play.listen"].label, "Listen again")
        usleep(PlayDrag.settle)
        let disc = basket(app, "tray_auto").coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.04))
        disc.press(forDuration: 0.6, thenDragTo: card(app, "tray_book").coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)))
        sleep(1)
        XCTAssertFalse(card(app, "tray_pulse").exists, "a card in a basket cannot be taken out")
        XCTAssertTrue(basket(app, "tray_auto").label.contains("Heart beating"))

        // Every other card, from the big view.
        for (key, group) in cards where key != "tray_pulse" {
            card(app, key).tap()
            let target = app.buttons["lesson.play.zoom.sort.\(group)"].firstMatch
            XCTAssertTrue(target.waitForExistence(timeout: 3), "small basket \(group) for \(key)")
            target.tap()
            XCTAssertTrue(card(app, key).waitForNonExistence(timeout: 3), "\(key) in its basket")
            usleep(PlayDrag.settle)
        }
        let arrow = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(arrow.waitForExistence(timeout: 5), "every card in: the arrow; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(says(bubble(app), done), "the praise: \(bubble(app))")
        XCTAssertTrue(element(app, "lesson.play.xp").exists)
        let removes = app.buttons.matching(NSPredicate(format: "label CONTAINS[c] 'remove' OR label CONTAINS[c] 'bỏ ra'"))
        XCTAssertEqual(removes.count, 0, "no way to take a card out")
        shot(app, "sk079-05-done")

        arrow.tap()
        A2Lesson.waitQuiz(app)
        A2Lesson.tap(app, "lesson.choice.q1_brain", timeout: 10)
        A2Lesson.waitResult(app, "q1")
        A2Lesson.next(app)
        A2Lesson.tap(app, "lesson.tf.true", timeout: 10)
        A2Lesson.waitResult(app, "q2")
        A2Lesson.next(app)
        A2Lesson.throughRecap(app)
        // The fixture has 2 quiz questions, not 6: the lesson is not "completed" (`scoreLesson`),
        // so no `xp_lesson_complete`. 2 × xp_per_correct + xp_game_complete once = 30.
        let xp = element(app, "lesson.reward.xp").label
        print("SK-079 fixture reward: xp '\(xp)', expected +30")
        XCTAssertTrue(xp.hasPrefix("+30"), "2 × xp_per_correct + xp_game_complete once: '\(xp)'")
        shot(app, "sk079-06-reward")
    }

    /// With motion on: a right drag flies in; a wrong drag slides home and shows the mark.
    func testDragWithMotion() throws {
        let app = launch(reduceMotion: false)
        card(app, "tray_bike").press(forDuration: 0.6, thenDragTo: basket(app, "tray_think"))
        sleep(1)
        XCTAssertTrue(card(app, "tray_bike").exists, "a wrong drop slides home")
        XCTAssertEqual(refusals(app), 1)
        shot(app, "sk079-07-motion-wrong")
        card(app, "tray_bike").press(forDuration: 0.6, thenDragTo: basket(app, "tray_move"))
        XCTAssertTrue(card(app, "tray_bike").waitForNonExistence(timeout: 3), "a right drop flies in")
        sleep(1)
        shot(app, "sk079-08-motion-right")
    }

    /// One language (English, Tiếng Việt): the screen opens with the same layout (shots: one
    /// name per basket, cards in that language).
    func testOneLanguageShots() throws {
        for (mode, name) in [("en_first", "english"), ("vi_first", "tieng-viet")] {
            let app = launch(reduceMotion: true, profile: mode)
            XCTAssertTrue(element(app, "lesson.play.dragmode.immediate").exists, "\(mode): fits one screen")
            if mode == "vi_first" { XCTAssertTrue(says(bubble(app), start), "VI bubble: \(bubble(app))") }
            shot(app, "sk079-09-\(name)")
            app.terminate()
        }
    }

    // MARK: - Helpers

    private func launch(reduceMotion: Bool, profile: String = "YES") -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", profile, "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        app.launch()
        A2Lesson.learn(app)
        XCTAssertTrue(basket(app, "tray_think").waitForExistence(timeout: 5), "the baskets; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    private func basket(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.sort.basket.\(key)"].firstMatch
    }

    private func card(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.shelf.\(key)"].firstMatch
    }

    private func bubble(_ app: XCUIApplication) -> String {
        element(app, "lesson.play.message").label
    }

    private func says(_ text: String, _ words: Words) -> Bool {
        text.contains(words.en) || text.contains(words.vi)
    }

    private func lit(_ app: XCUIApplication) -> String? {
        let marker = element(app, "lesson.play.sort.lit")
        return marker.exists ? marker.value as? String : nil
    }

    private func refusals(_ app: XCUIApplication) -> Int {
        let marker = element(app, "lesson.play.sort.refused")
        return marker.exists ? Int(marker.value as? String ?? "") ?? -1 : 0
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
