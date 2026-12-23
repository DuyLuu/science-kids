import XCTest

/// SK-213: a double tap costs one try, on the iOS test lesson
/// `TestContent/discoverer/fixture-discoverer-multi` (played with `-SKContentFolder`: no audio).
///
/// Khởi động has three `multi_choice` of four words, two right (the lesson opens on them, so the
/// test walks nothing first); quiz question 1 is a one-blank `fill_blank_bank`.
/// - w1: one right + one wrong, two taps on Kiểm tra: one try, the slip, the right pick kept; the
///   button opens again by itself (the wrong card left the picks) and the second try counts.
/// - w2: one of the two right cards, two taps: one try, and the button stays locked (the same
///   card would be wrong again) until the child picks another.
/// - w3: both right + one wrong: the picks left are the answer; checking again without touching
///   a card is taken.
/// - q1: two taps on a wrong word: one try.
///
/// Muted (`SKApp.make()`, SK-113). Screens are attached and written to `SK_SHOT_DIR` when set.
/// Run once on iPhone 16.
@MainActor
final class SK213DoubleCheckUITests: XCTestCase {
    static let lessonID = "00000000-0000-4000-8000-000000213001"
    /// Longer than the 0.8 s the button waits after a wrong try (`MultiCheck.recheck`).
    private let pastTheWait: UInt32 = 1_500_000

    override func setUp() {
        continueAfterFailure = false
    }

    func testDoubleTapCostsOneTry() throws {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID,
                               "-SKReduceMotion", "YES"]
            + LearnGate.off
        app.launch()
        let check = app.buttons["lesson.check"].firstMatch

        // w1: one right, one wrong.
        XCTAssertTrue(app.buttons["lesson.choice.w1_wells"].waitForExistence(timeout: 20), "w1; \(A2Lesson.screenNow(app))")
        XCTAssertFalse(check.isEnabled, "w1: nothing picked")
        pick(app, "w1_wells", "w1_cars")
        check.doubleTap()
        assertOneTry(app, "w1")
        XCTAssertTrue(app.buttons["lesson.choice.w1_wells"].isSelected, "w1: the right pick stays")
        XCTAssertFalse(app.buttons["lesson.choice.w1_cars"].isEnabled, "w1: the wrong card is out")
        XCTAssertTrue(check.isEnabled, "w1: the picks changed (the wrong card went), so the button is open again")
        PackPlay.shot(self, "sk213-w1-after-double-tap")
        pick(app, "w1_fields")
        check.tap()
        assertRight(app, "w1", "Yes! Wells and fields hold the water.")

        // w2: a card is missing.
        pick(app, "w2_fish")
        check.doubleTap()
        assertOneTry(app, "w2")
        XCTAssertFalse(check.isEnabled, "w2: the same card again would be wrong")
        PackPlay.shot(self, "sk213-w2-locked")
        pick(app, "w2_duck")
        XCTAssertTrue(check.isEnabled, "w2: another choice opens the button")
        check.tap()
        assertRight(app, "w2", "Yes! Fish and ducks swim.")

        // w3: every right card and one wrong.
        pick(app, "w3_sun", "w3_candle", "w3_stone")
        check.tap()
        assertOneTry(app, "w3")
        XCTAssertTrue(check.isEnabled, "w3: what is left can be checked without touching a card")
        check.tap()
        assertRight(app, "w3", "Yes! The Sun and a candle give light.")

        // q1: a word that answers on the tap.
        A2Lesson.learnToQuiz(app)
        let toys = app.buttons["lesson.bank.q1_toys"].firstMatch
        XCTAssertTrue(toys.waitForExistence(timeout: 10), "q1; \(A2Lesson.screenNow(app))")
        toys.doubleTap()
        assertOneTry(app, "q1")
        A2Lesson.tap(app, "lesson.bank.q1_air")
        assertRight(app, "q1", "We need air to breathe.")
    }

    /// SK-215: the lesson closed after a wrong try, the app quit, the lesson opened again: the right
    /// cards of that try are still chosen, one try is left, and the button follows the rule above.
    /// - w1: a wrong card had gone, so the button is open; the missing card added, right.
    /// - w2: a card is missing, so the button waits; another wrong card is the last try.
    /// - w3: what is left is the answer: checked without touching a card.
    func testReopenedQuestionKeepsTheRightPicks() throws {
        var app = launchFixture(reset: true)
        XCTAssertTrue(app.buttons["lesson.choice.w1_wells"].waitForExistence(timeout: 20), "w1; \(A2Lesson.screenNow(app))")
        pick(app, "w1_wells", "w1_cars")
        app.buttons["lesson.check"].firstMatch.tap()
        assertOneTry(app, "w1")

        app = reopen(app, "w1_wells")
        XCTAssertFalse(app.buttons["lesson.choice.w1_cars"].isEnabled, "w1: the wrong card is out")
        XCTAssertTrue(app.buttons["lesson.choice.w1_wells"].isSelected, "w1: the right pick is still chosen")
        XCTAssertFalse(app.buttons["lesson.choice.w1_fields"].isSelected, "w1: the missing card is not given away")
        XCTAssertTrue(app.buttons["lesson.check"].firstMatch.isEnabled, "w1: the picks are not those checked")
        PackPlay.shot(self, "sk215-w1-reopened")
        pick(app, "w1_fields")
        app.buttons["lesson.check"].firstMatch.tap()
        assertRight(app, "w1", "Yes! Wells and fields hold the water.")

        pick(app, "w2_fish")
        app.buttons["lesson.check"].firstMatch.tap()
        assertOneTry(app, "w2")
        app = reopen(app, "w2_fish")
        XCTAssertTrue(app.buttons["lesson.choice.w2_fish"].isSelected, "w2: the right pick is still chosen")
        XCTAssertFalse(app.buttons["lesson.check"].firstMatch.isEnabled, "w2: the same card again would be wrong")
        PackPlay.shot(self, "sk215-w2-reopened")
        pick(app, "w2_ant")
        XCTAssertTrue(app.buttons["lesson.check"].firstMatch.isEnabled, "w2: another choice opens the button")
        app.buttons["lesson.check"].firstMatch.tap()
        A2Lesson.waitResult(app, "w2: that was the last try")
        A2Lesson.next(app)

        pick(app, "w3_sun", "w3_candle", "w3_stone")
        app.buttons["lesson.check"].firstMatch.tap()
        assertOneTry(app, "w3")
        app = reopen(app, "w3_sun")
        XCTAssertTrue(app.buttons["lesson.choice.w3_sun"].isSelected && app.buttons["lesson.choice.w3_candle"].isSelected, "w3: both right picks")
        app.buttons["lesson.check"].firstMatch.tap()
        assertRight(app, "w3", "Yes! The Sun and a candle give light.")
    }

    /// Tester SK-215: the other shapes of a reopened question.
    /// - w1: the try had no right card: nothing chosen, the button waits, the cards in place.
    /// - w2: the next question starts with nothing chosen; out of tries, then opened again.
    /// - w3: after a reopened (w2) question the next one carries no pick over.
    func testReopenedQuestionOtherShapes() throws {
        var app = launchFixture(reset: true)
        XCTAssertTrue(app.buttons["lesson.choice.w1_wells"].waitForExistence(timeout: 20), "w1; \(A2Lesson.screenNow(app))")
        let w1 = ["w1_wells", "w1_fields", "w1_cars", "w1_books"]
        func places(_ app: XCUIApplication) -> [CGPoint] { w1.map { app.buttons["lesson.choice.\($0)"].frame.origin } }
        let before = places(app)
        pick(app, "w1_cars", "w1_books")
        app.buttons["lesson.check"].firstMatch.tap()
        assertOneTry(app, "w1")

        app = reopen(app, "w1_wells")
        sleep(1)
        assertNothingChosen(app, w1, "w1 reopened")
        XCTAssertEqual(places(app), before, "w1: the cards stay in place")
        PackPlay.shot(self, "sk215t-w1-none-right")
        pick(app, "w1_wells", "w1_fields")
        app.buttons["lesson.check"].firstMatch.tap()
        assertRight(app, "w1", "Yes! Wells and fields hold the water.")

        let w2 = ["w2_fish", "w2_duck", "w2_hen", "w2_ant"]
        XCTAssertTrue(app.buttons["lesson.choice.w2_fish"].waitForExistence(timeout: 10), "w2")
        assertNothingChosen(app, w2, "w2 first shown")
        pick(app, "w2_fish", "w2_hen")
        app.buttons["lesson.check"].firstMatch.tap()
        assertOneTry(app, "w2")
        app = reopen(app, "w2_fish")
        pick(app, "w2_ant")
        app.buttons["lesson.check"].firstMatch.tap()
        A2Lesson.waitResult(app, "w2: out of tries")
        sleep(1)
        PackPlay.shot(self, "sk215t-w2-done-live")
        app = reopen(app, "w2_fish")
        A2Lesson.waitResult(app, "w2: still done after reopening")
        XCTAssertFalse(app.buttons["lesson.check"].exists, "w2: no third try")
        for key in w2 {
            XCTAssertFalse(app.buttons["lesson.choice.\(key)"].isEnabled, "\(key): done")
            XCTAssertFalse(app.buttons["lesson.choice.\(key)"].isSelected, "\(key): as right after the try")
        }
        sleep(1)
        PackPlay.shot(self, "sk215t-w2-done-reopened")
        A2Lesson.next(app)

        XCTAssertTrue(app.buttons["lesson.choice.w3_sun"].waitForExistence(timeout: 10), "w3")
        assertNothingChosen(app, ["w3_sun", "w3_candle", "w3_mirror", "w3_stone"], "w3")
    }

    private func assertNothingChosen(_ app: XCUIApplication, _ keys: [String], _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        for key in keys {
            XCTAssertFalse(app.buttons["lesson.choice.\(key)"].isSelected, "\(what): \(key)", file: file, line: line)
        }
        XCTAssertFalse(app.buttons["lesson.check"].firstMatch.isEnabled, "\(what): check waits", file: file, line: line)
    }

    private func launchFixture(reset: Bool) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + (reset ? ["-SKResetProfile", "YES"] : []) + LearnGate.off
        app.launch()
        return app
    }

    /// Closes the lesson with its button, quits the app and opens the lesson again; `key` is a card
    /// of the question the child left.
    private func reopen(_ app: XCUIApplication, _ key: String) -> XCUIApplication {
        A2Lesson.tap(app, "lesson.back")
        XCTAssertTrue(app.buttons["lesson.choice.\(key)"].waitForNonExistence(timeout: 5), "the lesson did not close; \(A2Lesson.screenNow(app))")
        app.terminate()
        let again = launchFixture(reset: false)
        XCTAssertTrue(again.buttons["lesson.choice.\(key)"].waitForExistence(timeout: 20), "the same question; \(A2Lesson.screenNow(again))")
        return again
    }

    /// Tester SK-213: every right card picked, then two taps 200, 300 and 400 ms apart on Kiểm
    /// tra. The result sheet's arrow takes the check's place, so the second tap must not turn the
    /// page. Motion is on (the sheet rises). Both touches go in one event record: `tap()` waits
    /// for the app to be idle, so it cannot hold a gap.
    func testSecondTapDoesNotSkipTheResultSheet() throws {
        continueAfterFailure = true
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + LearnGate.off
        app.launch()
        let check = app.buttons["lesson.check"].firstMatch
        let rounds: [(name: String, keys: [String], gap: TimeInterval, explanation: String)] = [
            ("w1", ["w1_wells", "w1_fields"], 0.2, "Yes! Wells and fields hold the water."),
            ("w2", ["w2_fish", "w2_duck"], 0.3, "Yes! Fish and ducks swim."),
            ("w3", ["w3_sun", "w3_candle"], 0.4, "Yes! The Sun and a candle give light."),
        ]
        for round in rounds {
            XCTAssertTrue(app.buttons["lesson.choice.\(round.keys[0])"].waitForExistence(timeout: 20), "\(round.name); \(A2Lesson.screenNow(app))")
            // The control: two touches of the same synthesizer on two cards pick both, so the
            // second touch of a record does arrive.
            let cards = round.keys.map { app.buttons["lesson.choice.\($0)"].firstMatch }
            let middles = cards.map { CGPoint(x: $0.frame.midX, y: $0.frame.midY) }
            try tapTwice(at: middles[0], then: middles[1], gap: round.gap)
            for (card, key) in zip(cards, round.keys) {
                XCTAssertTrue(card.wait(for: \.isSelected, toEqual: true, timeout: 3), "\(key): a synthesized touch was lost")
            }
            let frame = check.frame
            let point = CGPoint(x: frame.midX, y: frame.midY)
            try tapTwice(at: point, then: point, gap: round.gap)
            usleep(pastTheWait)
            let arrow = app.buttons["lesson.result.next"].firstMatch
            let explanation = A2Lesson.element(app, "lesson.result.explanation")
            let stayed = arrow.exists && explanation.exists && explanation.label.contains(round.explanation)
            XCTAssertTrue(stayed, "\(round.name), \(round.gap) s: the result sheet was skipped; \(A2Lesson.screenNow(app))")
            PackPlay.shot(self, "sk213-\(round.name)-two-taps")
            if stayed {
                print("SK-213 \(round.name): gap \(round.gap) s, tap \(point), arrow \(arrow.frame)")
                XCTAssertTrue(arrow.frame.contains(point), "\(round.name): the second tap was on the arrow \(arrow.frame), \(point)")
                A2Lesson.next(app)
            }
        }
    }

    /// Two touches, `gap` seconds apart, through XCTest's event synthesizer.
    private func tapTwice(at first: CGPoint, then second: CGPoint, gap: TimeInterval) throws {
        let pathClass: AnyClass = try XCTUnwrap(NSClassFromString("XCPointerEventPath"))
        let recordClass: AnyClass = try XCTUnwrap(NSClassFromString("XCSynthesizedEventRecord"))
        typealias InitPath = @convention(c) (AnyObject, Selector, CGPoint, TimeInterval) -> Unmanaged<AnyObject>
        typealias Lift = @convention(c) (AnyObject, Selector, TimeInterval) -> Void
        typealias InitRecord = @convention(c) (AnyObject, Selector, NSString, Int) -> Unmanaged<AnyObject>
        typealias Add = @convention(c) (AnyObject, Selector, AnyObject) -> Void
        typealias Synthesize = @convention(c) (AnyObject, Selector, UnsafeMutableRawPointer?) -> ObjCBool
        func method<T>(_ cls: AnyClass, _ name: String, _ type: T.Type) -> (T, Selector) {
            let selector = NSSelectorFromString(name)
            return (unsafeBitCast(class_getMethodImplementation(cls, selector), to: type), selector)
        }
        func alloc(_ cls: AnyClass) throws -> AnyObject {
            try XCTUnwrap((cls as AnyObject).perform(NSSelectorFromString("alloc"))).takeUnretainedValue()
        }
        let (initRecord, initRecordSel) = method(recordClass, "initWithName:interfaceOrientation:", InitRecord.self)
        let record = initRecord(try alloc(recordClass), initRecordSel, "two taps", 1).takeRetainedValue()
        let (initPath, initPathSel) = method(pathClass, "initForTouchAtPoint:offset:", InitPath.self)
        let (lift, liftSel) = method(pathClass, "liftUpAtOffset:", Lift.self)
        let (add, addSel) = method(recordClass, "addPointerEventPath:", Add.self)
        for (point, start) in [(first, 0), (second, gap)] {
            let path = initPath(try alloc(pathClass), initPathSel, point, start).takeRetainedValue()
            lift(path, liftSel, start + 0.05)
            add(record, addSel, path)
        }
        let (synthesize, synthesizeSel) = method(recordClass, "synthesizeWithError:", Synthesize.self)
        XCTAssertTrue(synthesize(record, synthesizeSel, nil).boolValue, "the two taps were not sent")
    }

    private func pick(_ app: XCUIApplication, _ keys: String...) {
        for key in keys {
            A2Lesson.tap(app, "lesson.choice.\(key)", timeout: 10)
            XCTAssertTrue(app.buttons["lesson.choice.\(key)"].isSelected, "\(key) picked")
        }
    }

    /// The slip of a wrong try with a try left, and no result sheet once a second try would show.
    private func assertOneTry(_ app: XCUIApplication, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        let slip = A2Lesson.element(app, "lesson.hint")
        let shown = slip.waitForExistence(timeout: 5)
        usleep(pastTheWait)
        XCTAssertFalse(app.buttons["lesson.result.next"].exists, "\(what): two taps took both tries; \(A2Lesson.screenNow(app))", file: file, line: line)
        XCTAssertTrue(shown && slip.exists, "\(what): the slip after one wrong try; \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    private func assertRight(_ app: XCUIApplication, _ what: String, _ explanation: String, file: StaticString = #filePath, line: UInt = #line) {
        A2Lesson.waitResult(app, what, file: file, line: line)
        let shown = A2Lesson.element(app, "lesson.result.explanation").label
        XCTAssertTrue(shown.contains(explanation), "\(what): the second try is right; '\(shown)'", file: file, line: line)
        A2Lesson.next(app, file: file, line: line)
    }
}
