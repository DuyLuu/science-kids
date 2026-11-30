import XCTest

/// SK-084, criteria "App (một lượt trên iPhone 16)": the hint ladder of an Explorer question on
/// the real lesson `goi-ten-va-nhom-dong-vat/01` (`con-vat-nuoi-trong-nha`) of the embedded pack,
/// its first two questions (Khởi động: a `single_choice`, then a `true_false`). Keys, words and
/// right answers are read from the pack, never copied here.
///
/// What a UI test cannot see is read from debug probes: `-SKPlayProbe YES` (`lesson.explorer.hint`:
/// `off` · `soft` · `strong`; `lesson.explorer.hint.idle`: `said` once the idle hint played) and
/// `-SKAudioProbe YES` (`debug.audio`: every clip started, `language:text`). The bounce itself and
/// the still hand of Reduce Motion are in the screenshots (`sk084-*`).
@MainActor
final class SK084ExplorerHintUITests: XCTestCase {
    private var lesson: Pack.Lesson!

    override func setUp() async throws {
        continueAfterFailure = false
        lesson = try Pack.load().lesson("con-vat-nuoi-trong-nha")
    }

    private struct Words { let en: String }

    /// The EN words of an app line that has a voice (`content/ui-voice/strings.json`).
    private static func uiVoice(_ key: String, file: String = #filePath) throws -> Words {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/", !FileManager.default.fileExists(atPath: dir.appendingPathComponent("content/ui-voice/strings.json").path) {
            dir.deleteLastPathComponent()
        }
        let url = dir.appendingPathComponent("content/ui-voice/strings.json")
        let json = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
        let line = try XCTUnwrap((json["strings"] as? [String: Any])?[key] as? [String: Any], key)
        return Words(en: try XCTUnwrap(line["en"] as? String))
    }

    /// Câu 1 (`single_choice`): no touch 8 s → the question and the hint again, cards still;
    /// wrong once → feedback + hint, then the soft bounce; wrong twice → the strong hint, the right
    /// answer's name and `explanation_wrong`; another card → its name only, still here; the right
    /// card → the next question. Câu 2 (`true_false`): wrong once → straight to the strong hint;
    /// the right side → on.
    func testSingleChoiceAndTrueFalseLadder() throws {
        let choice = try XCTUnwrap(lesson.warmup.first { $0.format == "single_choice" })
        let truth = try XCTUnwrap(lesson.warmup.first { $0.format == "true_false" })
        XCTAssertEqual(lesson.warmup.first?.key, choice.key, "câu 1 is the single choice")
        let right = try XCTUnwrap(choice.rightKeys.first)
        let wrong = choice.optionKeys.filter { $0 != right }
        XCTAssertGreaterThanOrEqual(wrong.count, 2)

        let app = launch(reduceMotion: false)
        let rightCard = app.buttons["lesson.choice.\(right)"].firstMatch
        XCTAssertTrue(rightCard.waitForExistence(timeout: 20), "câu 1 opens; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(hint(app), "off")
        XCTAssertEqual(idle(app), "no")

        // Bậc 0: the question plays, then 8 s of silence → the question again and the hint.
        let hintWords = words(choice, "hint")
        XCTAssertFalse(heard(app, hintWords), "the hint is not said before the child waits")
        XCTAssertTrue(wait(timeout: 30) { self.idle(app) == "said" }, "no idle hint after 8 s without a touch")
        waitHeard(app, hintWords, "the idle hint says the hint")
        XCTAssertTrue(bubble(app).contains(hintWords.en), "the bubble shows the hint: \(bubble(app))")
        XCTAssertEqual(hint(app), "off", "bậc 0 is words only: the cards do not move")
        shot(app, "sk084-01-idle")

        // Bậc 1: wrong once → feedback + hint, then the right card bounces softly.
        let firstWrong = wrong[0]
        app.buttons["lesson.choice.\(firstWrong)"].firstMatch.tap()
        if let feedback = optionWords(choice, firstWrong, "feedback") { waitHeard(app, feedback, "the feedback of the wrong card") }
        XCTAssertTrue(wait(timeout: 25) { self.hint(app) == "soft" }, "bậc 1 after the words of the first wrong try; hint=\(hint(app))")
        shot(app, "sk084-02-soft")

        // Bậc 2: wrong twice → the strong hint, the right card's name, then explanation_wrong.
        let before = probe(app).count
        app.buttons["lesson.choice.\(wrong[1])"].firstMatch.tap()
        XCTAssertTrue(wait(timeout: 10) { self.hint(app) == "strong" }, "bậc 2 once out of tries; hint=\(hint(app))")
        let rightName = try XCTUnwrap(optionWords(choice, right, "label"))
        XCTAssertTrue(wait(timeout: 15) { self.probe(app).dropFirst(before).contains("en:\(rightName.en)") },
                      "the right answer's name is said: \(probe(app).suffix(6))")
        waitHeard(app, words(choice, "explanation_wrong"), "explanation_wrong after the name")
        XCTAssertTrue(app.buttons["lesson.explorer.next"].exists, "the arrow stays for grown-ups")
        shot(app, "sk084-03-strong")

        // Another card: its name only, the question stays.
        let otherName = try XCTUnwrap(optionWords(choice, firstWrong, "label"))
        let beforeOther = probe(app).count
        app.buttons["lesson.choice.\(firstWrong)"].firstMatch.tap()
        XCTAssertTrue(wait(timeout: 8) { self.probe(app).dropFirst(beforeOther).contains("en:\(otherName.en)") }, "another card says its name")
        XCTAssertTrue(rightCard.exists && hint(app) == "strong", "still on câu 1 with the strong hint")

        // The right card: on to câu 2, no try counted (Khởi động is never scored).
        rightCard.tap()
        let wrongSide = app.buttons["lesson.tf.\(!truth.isTrue)"].firstMatch
        XCTAssertTrue(wrongSide.waitForExistence(timeout: 10), "the right card goes on to câu 2; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(hint(app), "off", "a new question starts without a hint")
        // E4b 30/11: the lesson's first true / false says how to answer (thumbs up / down) after
        // the question, with the `ui-voice` clip (words from content/ui-voice/strings.json).
        waitHeard(app, try Self.uiVoice("lesson.explorer.tf_intro"), "the true / false note")
        shot(app, "sk084-05-tf-open")

        // True / false: wrong once is out of tries → straight to bậc 2, never bậc 1.
        wrongSide.tap()
        var sawSoft = false
        let strong = wait(timeout: 10) {
            let level = self.hint(app)
            if level == "soft" { sawSoft = true }
            return level == "strong"
        }
        XCTAssertTrue(strong, "true / false wrong once → bậc 2; hint=\(hint(app))")
        XCTAssertFalse(sawSoft, "no bậc 1 for true / false")
        waitHeard(app, words(truth, "explanation_wrong"), "explanation_wrong of the true / false")
        sleep(1)
        assertAboveTheBar(app, "lesson.tf.\(truth.isTrue)", other: "lesson.tf.\(!truth.isTrue)", slack: 9)
        shot(app, "sk084-04-tf-strong")
        app.buttons["lesson.tf.\(truth.isTrue)"].firstMatch.tap()
        XCTAssertTrue(app.buttons["lesson.tf.\(truth.isTrue)"].waitForNonExistence(timeout: 10), "the right side goes on; \(A2Lesson.screenNow(app))")
    }

    /// Reduce Motion: no scale; bậc 1 changes the paper, bậc 2 the paper, the lower layer and the
    /// still hand (screenshots `sk084-1x`). The ladder is the same.
    func testReduceMotionStillHints() throws {
        let choice = try XCTUnwrap(lesson.warmup.first { $0.format == "single_choice" })
        let truth = try XCTUnwrap(lesson.warmup.first { $0.format == "true_false" })
        let right = try XCTUnwrap(choice.rightKeys.first)
        let wrong = choice.optionKeys.filter { $0 != right }
        let app = launch(reduceMotion: true)
        let rightCard = app.buttons["lesson.choice.\(right)"].firstMatch
        XCTAssertTrue(rightCard.waitForExistence(timeout: 20), "câu 1 opens; \(A2Lesson.screenNow(app))")
        app.buttons["lesson.choice.\(wrong[0])"].firstMatch.tap()
        XCTAssertTrue(wait(timeout: 25) { self.hint(app) == "soft" }, "bậc 1; hint=\(hint(app))")
        shot(app, "sk084-11-rm-soft")
        app.buttons["lesson.choice.\(wrong[1])"].firstMatch.tap()
        XCTAssertTrue(wait(timeout: 10) { self.hint(app) == "strong" }, "bậc 2; hint=\(hint(app))")
        sleep(1)
        shot(app, "sk084-12-rm-strong")
        rightCard.tap()
        let wrongSide = app.buttons["lesson.tf.\(!truth.isTrue)"].firstMatch
        XCTAssertTrue(wrongSide.waitForExistence(timeout: 10))
        wrongSide.tap()
        XCTAssertTrue(wait(timeout: 10) { self.hint(app) == "strong" })
        sleep(1)
        assertAboveTheBar(app, "lesson.tf.\(truth.isTrue)", other: "lesson.tf.\(!truth.isTrue)", slack: 0)
        shot(app, "sk084-13-rm-tf-strong")
    }

    // MARK: - Helpers

    /// SK-084 designer 29/11 §4: the right cell whole above the arrow bar, its bottom 28 above
    /// the bar's top (the button's top − the bar's padding 8). `slack`: the bounce's scale with
    /// motion on (the cell × 1.10 reaches 8.4 lower for a moment).
    ///
    /// E4b 30/11: the right cell's XCUI frame also holds the hidden scroll anchor 28 under it
    /// (`RightAnswerMark`, `barGap`), so it is 30 taller than the cell (198 for 168). The cell's
    /// bottom is its own top (lifted 6 at bậc 2) plus the height of the other cell
    /// (`other`), which has no anchor and the same height.
    private func assertAboveTheBar(_ app: XCUIApplication, _ identifier: String, other: String, slack: CGFloat,
                                   file: StaticString = #filePath, line: UInt = #line) {
        let cell = app.buttons[identifier].firstMatch
        let sibling = app.buttons[other].firstMatch
        let next = app.buttons["lesson.explorer.next"].firstMatch
        XCTAssertTrue(cell.exists && sibling.exists && next.waitForExistence(timeout: 5), "\(identifier), \(other) and the arrow", file: file, line: line)
        let barTop = next.frame.minY - 8
        let bottom = cell.frame.minY + sibling.frame.height
        XCTAssertLessThanOrEqual(bottom + 28, barTop + 1 + slack,
                                 "\(identifier) \(cell.frame) (cell height \(sibling.frame.height)) is under the bar (top \(barTop))", file: file, line: line)
    }

    private func launch(reduceMotion: Bool) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKAudioProbe", "YES",
                               "-SKOpenLesson", lesson.id]
            + LearnGate.off + PlayDrag.probe + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    private func hint(_ app: XCUIApplication) -> String {
        element(app, "lesson.explorer.hint").value as? String ?? "?"
    }

    private func idle(_ app: XCUIApplication) -> String {
        element(app, "lesson.explorer.hint.idle").value as? String ?? "?"
    }

    private func bubble(_ app: XCUIApplication) -> String {
        element(app, "lesson.explorer.bubble").label
    }

    private func words(_ item: Pack.Item, _ field: String) -> Words {
        Words(en: (item.raw[field] as? [String: Any])?["en"] as? String ?? "<none>")
    }

    private func optionWords(_ item: Pack.Item, _ key: String, _ field: String) -> Words? {
        let option = (item.raw["options"] as? [[String: Any]] ?? []).first { $0["key"] as? String == key }
        guard let en = (option?[field] as? [String: Any])?["en"] as? String else { return nil }
        return Words(en: en)
    }

    private struct Probe: Decodable {
        struct Stats: Decodable { let heard: [String] }
        let stats: Stats
    }

    /// Every clip started so far, `language:text`.
    private func probe(_ app: XCUIApplication) -> [String] {
        let value = element(app, "debug.audio").value as? String ?? ""
        return (try? JSONDecoder().decode(Probe.self, from: Data(value.utf8)))?.stats.heard ?? []
    }

    private func heard(_ app: XCUIApplication, _ words: Words) -> Bool {
        probe(app).contains("en:\(words.en)")
    }

    private func wait(timeout: TimeInterval, until condition: () -> Bool) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        repeat {
            if condition() { return true }
            usleep(250_000)
        } while Date() < deadline
        return false
    }

    private func waitHeard(_ app: XCUIApplication, _ words: Words, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        let ok = wait(timeout: 15) { self.heard(app, words) }
        XCTAssertTrue(ok, "\(what): \(words.en); heard \(probe(app).suffix(6))", file: file, line: line)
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
