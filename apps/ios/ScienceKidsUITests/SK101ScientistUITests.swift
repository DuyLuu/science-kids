import XCTest

/// SK-101: a Scientist lesson with Đọc, Thí nghiệm tại nhà and Câu hỏi mở, on the iOS test lesson
/// `TestContent/scientist/fixture-scientist-blocks` (the schema fixture
/// `packages/content-schema/fixtures/variants/scientist-blocks.json` as a Scientist topic, played
/// with `-SKContentFolder`: no audio, stand-in pictures) until the sample lesson (SK-102) is in
/// the pack.
///
/// - `testReadThenLaterThenOpenQuestion`: Đọc (a bold word's slip, VI on, Dừng lại nghĩ not
///   scored, Từ vựng), Thí nghiệm put off with "Làm sau" (straight to the quiz), Quiz, Câu hỏi
///   mở (model answer, one idea ticked), Tổng kết (the open question's line), Thưởng.
/// - `testExperimentAllTheWay`: the experiment from the grown-up box to Giải thích, then the quiz;
///   the open question goes on with no idea ticked.
/// - `testSampleLessonFromTheMap` (lượt 2): the real sample lesson of the embedded pack
///   (`content/.build/pack`, Scientist #1 *earth-sun-and-moon* lesson 4 *Why do we have
///   seasons?*), opened from the Scientist map, played to Thưởng: 5 paragraphs with Dừng lại nghĩ
///   after 3 and "Did you know?" on 4, Từ vựng, Chơi `arrange_board`, the whole experiment, the
///   quiz, the open question, Tổng kết.
///
/// Muted (`SKApp.make()`, SK-113). The interface is English (`-AppleLanguages (en)`); screens are
/// attached and written to `SK_SHOT_DIR` when set. Run once on iPhone 16, once on an iPad.
@MainActor
final class SK101ScientistUITests: XCTestCase {
    static let lessonID = "00000000-0000-4000-8000-000000010101"
    /// SK-101 sample lesson (`content/scientist/he-mat-troi-va-trong-luc/04-vi-sao-co-mua.md`).
    static let sampleID = "1ab2572a-882b-4887-aaf0-35ad26c852c4"
    static let sampleTopicKey = "earth-sun-and-moon"

    override func setUp() {
        continueAfterFailure = false
    }

    func testReadThenLaterThenOpenQuestion() throws {
        let lesson = try Self.lesson()
        let app = launch()
        warmup(lesson, in: app)

        // Đọc · paragraph 1: the folder card, the indicator, a bold word opens its slip.
        XCTAssertTrue(element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10), "Đọc did not open; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(element(app, "lesson.steps").label, "Step 2 of 4: Read", "Khởi động · Đọc · Thí nghiệm · Quiz")
        XCTAssertEqual(element(app, "lesson.read.indicator").label, "Paragraph 1 of 3")
        shot(app, "sk101-01-read-p1")
        let word = app.links[lesson.firstTermText].firstMatch
        XCTAssertTrue(word.waitForExistence(timeout: 3), "the bold word is a link (Links rotor); \(app.links.allElementsBoundByIndex.map(\.label))")
        word.tap()
        XCTAssertTrue(element(app, "lesson.read.slip").waitForExistence(timeout: 3), "the word's slip")
        XCTAssertEqual(element(app, "lesson.read.slip.word").label, lesson.firstTermWord)
        shot(app, "sk101-02-read-word")
        app.buttons["lesson.read.slip.close"].tap()
        XCTAssertTrue(element(app, "lesson.read.slip").waitForNonExistence(timeout: 3))
        A2Lesson.toggle(app, "lesson.scientist.vi")
        XCTAssertTrue(element(app, "lesson.read.vi").waitForExistence(timeout: 2), "VI subtitle on")
        shot(app, "sk101-03-read-vi")

        // Dừng lại nghĩ: its own page, a pick is "Chosen", never right or wrong; read on.
        A2Lesson.tap(app, "lesson.read.next")
        XCTAssertTrue(element(app, "lesson.read.stop").waitForExistence(timeout: 5), "Dừng lại nghĩ after paragraph 1")
        XCTAssertEqual(element(app, "lesson.read.indicator").label, "Stop and think, after paragraph 1")
        A2Lesson.tap(app, "lesson.read.think.\(lesson.thinkKeys[0])")
        XCTAssertEqual(app.buttons["lesson.read.think.\(lesson.thinkKeys[0])"].value as? String, "Chosen")
        XCTAssertFalse(element(app, "lesson.result.next").exists, "not scored")
        shot(app, "sk101-04-read-stop")
        A2Lesson.tap(app, "lesson.read.next")
        XCTAssertTrue(element(app, "lesson.read.paragraph.2").waitForExistence(timeout: 5))
        A2Lesson.tap(app, "lesson.read.next")
        XCTAssertTrue(element(app, "lesson.read.paragraph.3").waitForExistence(timeout: 5))
        A2Lesson.tap(app, "lesson.read.next")
        XCTAssertTrue(element(app, "lesson.read.words").waitForExistence(timeout: 5), "Từ vựng last")
        shot(app, "sk101-05-read-words")
        A2Lesson.tap(app, "lesson.read.next")

        // Thí nghiệm: the grown-up box first; "Later" goes straight to the quiz.
        XCTAssertTrue(element(app, "lesson.experiment.title").waitForExistence(timeout: 5), "Thí nghiệm did not open; \(A2Lesson.screenNow(app))")
        XCTAssertFalse(app.buttons["lesson.experiment.next"].isEnabled, "grey until the grown-up box is ticked")
        shot(app, "sk101-06-experiment-prepare")
        A2Lesson.toggle(app, "lesson.experiment.adult")
        XCTAssertEqual(app.switches["lesson.experiment.adult"].value as? String, "Ticked")
        XCTAssertTrue(app.buttons["lesson.experiment.next"].isEnabled)
        A2Lesson.tap(app, "lesson.experiment.later")
        A2Lesson.waitQuiz(app)

        quiz(lesson, in: app)
        openQuestion(lesson, tick: 1, in: app)
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
        recapSecondPage(app)
        XCTAssertTrue(element(app, "lesson.recap.open_response").waitForExistence(timeout: 5), "the open question's line")
        XCTAssertTrue(element(app, "lesson.recap.open_response").label.contains("1 of \(lesson.pointKeys.count)"),
                      element(app, "lesson.recap.open_response").label)
        shot(app, "sk101-10-recap")
        A2Lesson.tap(app, "lesson.recap.to_reward")
        XCTAssertTrue(element(app, "lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open")
        shot(app, "sk101-11-reward")
    }

    func testExperimentAllTheWay() throws {
        let lesson = try Self.lesson()
        let app = launch()
        warmup(lesson, in: app)
        XCTAssertTrue(element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10))
        var pages = 0
        while !element(app, "lesson.experiment.title").exists, pages < 8 {
            A2Lesson.tap(app, "lesson.read.next")
            pages += 1
            _ = element(app, "lesson.experiment.title").waitForExistence(timeout: 1)
        }
        XCTAssertTrue(element(app, "lesson.experiment.title").exists, "Đọc → Thí nghiệm; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(element(app, "lesson.steps").label, "Step 3 of 4: Experiment")
        shot(app, "sk101-19-experiment-prepare")

        A2Lesson.toggle(app, "lesson.experiment.adult")
        A2Lesson.tap(app, "lesson.experiment.next")
        XCTAssertTrue(element(app, "lesson.experiment.predict.question").waitForExistence(timeout: 5), "Dự đoán")
        XCTAssertFalse(app.buttons["lesson.experiment.next"].isEnabled, "a guess first")
        A2Lesson.tap(app, "lesson.experiment.predict.\(lesson.predictKeys[0])")
        shot(app, "sk101-20-experiment-predict")
        A2Lesson.tap(app, "lesson.experiment.next")
        for step in 1...lesson.stepCount {
            XCTAssertTrue(element(app, "lesson.experiment.step.\(step)").waitForExistence(timeout: 5), "step \(step)")
            if step == 2 { shot(app, "sk101-21-experiment-step2") }
            A2Lesson.tap(app, "lesson.experiment.next")
        }
        XCTAssertTrue(element(app, "lesson.experiment.observe.question").waitForExistence(timeout: 5), "Quan sát")
        XCTAssertFalse(app.buttons["lesson.experiment.later"].exists, "no Later once done (D5)")
        XCTAssertTrue(element(app, "lesson.experiment.your_guess").exists, "the guess beside it, not compared")
        A2Lesson.tap(app, "lesson.experiment.observe.\(lesson.observeKeys[0])")
        XCTAssertTrue(element(app, "lesson.experiment.explain").waitForExistence(timeout: 3), "Giải thích after a pick")
        shot(app, "sk101-22-experiment-explain")
        A2Lesson.tap(app, "lesson.experiment.next")
        A2Lesson.waitQuiz(app)

        quiz(lesson, in: app)
        openQuestion(lesson, tick: 0, in: app)
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
        recapSecondPage(app)
        XCTAssertTrue(element(app, "lesson.recap.open_response").label.contains("0 of \(lesson.pointKeys.count)"),
                      element(app, "lesson.recap.open_response").label)
        A2Lesson.tap(app, "lesson.recap.to_reward")
        XCTAssertTrue(element(app, "lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open")
    }

    func testSampleLessonFromTheMap() throws {
        let lesson = try Self.sampleLesson()
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES"]
            + PlayDrag.noHint + LearnGate.off
        app.launch()

        // Home → Scientist → topic 1 on the map → lesson 4.
        let chip = app.buttons["home.group.scientist"]
        XCTAssertTrue(chip.waitForExistence(timeout: 20), "Home; \(A2Lesson.screenNow(app))")
        chip.tap()
        let stop = app.buttons["home.topic.\(Self.sampleTopicKey)"].firstMatch
        var swipes = 0
        while !(stop.exists && stop.isHittable), swipes < 12 {
            swipes < 6 ? app.swipeDown(velocity: .slow) : app.swipeUp(velocity: .slow)
            swipes += 1
        }
        stop.tap()
        XCTAssertTrue(app.staticTexts["topic.title"].waitForExistence(timeout: 5), "Scientist #1 opens")
        shot(app, "sk101-30-topic")
        XCTAssertTrue(app.buttons["topic.lesson.4"].firstMatch.waitForExistence(timeout: 5),
                      "lesson 4 is written (syllabus lesson_id); \(A2Lesson.screenNow(app))")
        XCTAssertFalse(app.buttons["topic.lesson.soon.4"].exists)
        A2Lesson.tap(app, "topic.lesson.4")

        warmup(lesson, in: app)

        // Đọc: 5 paragraphs, Dừng lại nghĩ after paragraph 3, "Did you know?" on paragraph 4.
        XCTAssertTrue(element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10), "Đọc did not open; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(element(app, "lesson.steps").label, "Step 2 of 5: Read", "Khởi động · Đọc · Chơi · Thí nghiệm · Quiz")
        XCTAssertEqual(element(app, "lesson.read.indicator").label, "Paragraph 1 of \(lesson.paragraphCount)")
        A2Lesson.toggle(app, "lesson.scientist.vi")
        XCTAssertTrue(element(app, "lesson.read.vi").waitForExistence(timeout: 2), "VI subtitle on")
        shot(app, "sk101-31-sample-p1-vi")
        var guardCount = 0
        while !element(app, "lesson.read.words").exists, guardCount < 12 {
            guardCount += 1
            if element(app, "lesson.read.stop").exists {
                XCTAssertEqual(element(app, "lesson.read.indicator").label, "Stop and think, after paragraph \(lesson.stopAfter)")
                A2Lesson.tap(app, "lesson.read.think.\(lesson.thinkKeys[0])")
                shot(app, "sk101-32-sample-stop")
            }
            if let index = lesson.factParagraph, element(app, "lesson.read.paragraph.\(index)").exists {
                let tag = app.buttons["lesson.read.fact_tag"].firstMatch
                if tag.exists {
                    // iPhone: the tag on the tab row opens the slip; iPad: the note under the paragraph.
                    tag.tap()
                    XCTAssertTrue(element(app, "lesson.read.fact_slip").waitForExistence(timeout: 3), "the fact slip")
                    shot(app, "sk101-33-sample-fact")
                    A2Lesson.tap(app, "lesson.read.fact_close")
                    XCTAssertTrue(element(app, "lesson.read.fact_slip").waitForNonExistence(timeout: 3))
                } else {
                    XCTAssertTrue(element(app, "lesson.learn.fact").exists, "iPad: the fact note")
                }
            }
            if element(app, "lesson.read.paragraph.\(lesson.paragraphCount)").exists {
                shot(app, "sk101-34-sample-p5-vi")
                fitReport(app)
            }
            A2Lesson.tap(app, "lesson.read.next")
            _ = element(app, "lesson.read.words").waitForExistence(timeout: 1)
        }
        XCTAssertTrue(element(app, "lesson.read.words").exists, "Từ vựng after the last paragraph; \(A2Lesson.screenNow(app))")
        A2Lesson.tap(app, "lesson.read.next")

        // Chơi: the board, every card in its place, checked once.
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.waitForExistence(timeout: 10), "Chơi arrange_board; \(A2Lesson.screenNow(app))")
        for (card, slot) in lesson.arrangeAnswers {
            let target = app.buttons["lesson.arrange.card.\(card)"].firstMatch
            XCTAssertTrue(target.waitForExistence(timeout: 5), "card \(card); \(A2Lesson.screenNow(app))")
            PackPlay.showCard(app, card)
            A2Lesson.tap(app, "lesson.arrange.card.\(card)")
            usleep(300_000)
            // An empty place is a button (the tester's tree of vòng 2); scrolled up when the bank
            // or the check button covers it.
            A2Lesson.tap(app, "lesson.arrange.slot.\(slot)", timeout: 3)
            usleep(300_000)
        }
        shot(app, "sk101-35-sample-play")
        XCTAssertTrue(check.isEnabled, "every place filled; \(A2Lesson.screenNow(app))")
        A2Lesson.tap(app, "lesson.arrange.check")
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)

        // Thí nghiệm: the materials with their icons, the whole way to Giải thích.
        XCTAssertTrue(element(app, "lesson.experiment.title").waitForExistence(timeout: 10), "Thí nghiệm; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(element(app, "lesson.steps").label, "Step 4 of 5: Experiment")
        for key in lesson.materialKeys {
            XCTAssertTrue(element(app, "lesson.experiment.material.\(key)").exists, "material \(key)")
        }
        shot(app, "sk101-36-sample-prepare")
        A2Lesson.toggle(app, "lesson.experiment.adult")
        A2Lesson.tap(app, "lesson.experiment.next")
        A2Lesson.tap(app, "lesson.experiment.predict.\(lesson.predictKeys[0])")
        A2Lesson.tap(app, "lesson.experiment.next")
        for step in 1...lesson.stepCount {
            XCTAssertTrue(element(app, "lesson.experiment.step.\(step)").waitForExistence(timeout: 5), "step \(step)")
            A2Lesson.tap(app, "lesson.experiment.next")
        }
        A2Lesson.tap(app, "lesson.experiment.observe.\(lesson.observeKeys[0])")
        XCTAssertTrue(element(app, "lesson.experiment.explain").waitForExistence(timeout: 3), "Giải thích")
        shot(app, "sk101-37-sample-explain")
        A2Lesson.tap(app, "lesson.experiment.next")
        A2Lesson.waitQuiz(app)

        quiz(lesson, in: app)
        openQuestion(lesson, tick: 2, in: app)
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
        shot(app, "sk101-38-sample-recap")
        recapSecondPage(app)
        XCTAssertTrue(element(app, "lesson.recap.open_response").label.contains("2 of \(lesson.pointKeys.count)"),
                      element(app, "lesson.recap.open_response").label)
        A2Lesson.tap(app, "lesson.recap.to_reward")
        XCTAssertTrue(element(app, "lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open")
        shot(app, "sk101-39-sample-reward")
    }

    /// The last paragraph with VI on (SK-101 vòng 3, D3): at the default text size the EN words and
    /// the VI subtitle fit the card above the bottom row, the picture giving way down to 104.
    /// Logged and attached (not failed): the gap between the subtitle's last line and the top of
    /// the bottom row (negative: points missing), for content-editor if it does not fit at 104.
    private func fitReport(_ app: XCUIApplication) {
        let vi = element(app, "lesson.read.vi")
        let next = app.buttons["lesson.read.next"].firstMatch
        guard vi.exists, next.exists else { return }
        let gap = next.frame.minY - vi.frame.maxY
        let line = "SK101 fit (window \(Int(app.windows.firstMatch.frame.width)) pt) last paragraph + VI: subtitle bottom \(Int(vi.frame.maxY)), "
            + "bottom row top \(Int(next.frame.minY)), gap \(Int(gap)) pt"
        print(line)
        let attachment = XCTAttachment(string: line)
        attachment.name = "sk101-34-fit"
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    /// Tổng kết's second page: the arrow on the phone and iPad portrait; iPad landscape shows both
    /// pages as a book.
    private func recapSecondPage(_ app: XCUIApplication) {
        let next = app.buttons["lesson.recap.next"].firstMatch
        if next.waitForExistence(timeout: 2) { next.tap() }
    }

    // MARK: Steps

    private func warmup(_ lesson: Lesson, in app: XCUIApplication) {
        for item in lesson.warmup {
            answerRight(item, in: app)
            A2Lesson.next(app)
        }
    }

    private func quiz(_ lesson: Lesson, in app: XCUIApplication) {
        for (index, item) in lesson.quiz.enumerated() {
            answerRight(item, in: app)
            if index == 0 { shot(app, "sk101-07-quiz-q1") }
            A2Lesson.next(app)
        }
    }

    /// Câu hỏi mở: the counter, the model answer, `tick` ideas, then on to Tổng kết.
    private func openQuestion(_ lesson: Lesson, tick: Int, in app: XCUIApplication) {
        XCTAssertTrue(element(app, "lesson.open.prompt").waitForExistence(timeout: 10), "Câu hỏi mở after the 6; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(element(app, "lesson.progress").label, "Open question, after \(lesson.quiz.count) quiz questions")
        XCTAssertEqual(app.textFields.count + app.textViews.count, 0, "no text box (D6)")
        XCTAssertFalse(app.buttons["lesson.open.next"].exists, "the model answer first")
        shot(app, "sk101-08-open-think")
        A2Lesson.tap(app, "lesson.open.reveal")
        XCTAssertTrue(element(app, "lesson.open.sample").waitForExistence(timeout: 3), "the model answer")
        XCTAssertTrue(element(app, "lesson.open.xp").exists, "the +XP chip")
        shot(app, "sk101-08b-open-sample")
        for key in lesson.pointKeys.prefix(tick) {
            A2Lesson.toggle(app, "lesson.open.point.\(key)")
            XCTAssertEqual(app.switches["lesson.open.point.\(key)"].value as? String, "Ticked")
        }
        shot(app, "sk101-09-open-answer-\(tick)")
        A2Lesson.tap(app, "lesson.open.next")
    }

    private func answerRight(_ item: Item, in app: XCUIApplication) {
        switch item.format {
        case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 10)
        case "fill_blank_bank": for key in item.rightKeys { A2Lesson.tap(app, "lesson.bank.\(key)", timeout: 10) }
        case "multi_choice":
            for key in item.rightKeys { A2Lesson.tap(app, "lesson.choice.\(key)", timeout: 10) }
            A2Lesson.tap(app, "lesson.check")
        default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys[0])", timeout: 10)
        }
    }

    // MARK: Launch, fixture

    private func launch() -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + PlayDrag.noHint + LearnGate.off
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        A2Lesson.element(app, identifier)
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

    struct Item {
        let raw: [String: Any]
        var format: String { raw["format"] as? String ?? "" }
        var isTrue: Bool { raw["answer"] as? Bool ?? false }
        var rightKeys: [String] {
            if format == "fill_blank_bank" { return raw["answers"] as? [String] ?? [] }
            return (raw["options"] as? [[String: Any]] ?? []).filter { $0["correct"] as? Bool == true }.compactMap { $0["key"] as? String }
        }
    }

    /// The test lesson, read from the repo (answers and keys are never written in the test).
    struct Lesson {
        let raw: [String: Any]
        var warmup: [Item] { (raw["warmup"] as? [[String: Any]] ?? []).map(Item.init) }
        var quiz: [Item] { (raw["quiz"] as? [[String: Any]] ?? []).map(Item.init) }
        private var read: [String: Any] {
            (raw["learn"] as? [[String: Any]] ?? []).first { $0["type"] as? String == "read_passage" } ?? [:]
        }
        private var firstParagraph: [String: Any] { (read["paragraphs"] as? [[String: Any]])?.first ?? [:] }
        private var firstTerm: [String: Any] { (firstParagraph["terms"] as? [[String: Any]])?.first ?? [:] }
        /// The first bold word as printed (UTF-16 range of `text.en`).
        var firstTermText: String {
            let text = ((firstParagraph["text"] as? [String: Any])?["en"] as? String ?? "") as NSString
            return text.substring(with: NSRange(location: firstTerm["start"] as? Int ?? 0, length: firstTerm["length"] as? Int ?? 0))
        }
        /// Its vocabulary word (`term.en`), as the slip shows it.
        var firstTermWord: String {
            let key = firstTerm["term_key"] as? String ?? ""
            let vocab = (raw["vocab"] as? [[String: Any]] ?? []).first { $0["key"] as? String == key }
            return (vocab?["term"] as? [String: Any])?["en"] as? String ?? ""
        }
        var thinkKeys: [String] {
            ((read["stop_and_think"] as? [String: Any])?["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        }
        private var experiment: [String: Any] { raw["experiment"] as? [String: Any] ?? [:] }
        var predictKeys: [String] {
            ((experiment["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        }
        var observeKeys: [String] {
            ((experiment["observe"] as? [String: Any])?["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        }
        var stepCount: Int { (experiment["steps"] as? [Any])?.count ?? 0 }
        private var paragraphs: [[String: Any]] { read["paragraphs"] as? [[String: Any]] ?? [] }
        var paragraphCount: Int { paragraphs.count }
        var stopAfter: Int { (read["stop_and_think"] as? [String: Any])?["after_paragraph"] as? Int ?? 0 }
        /// The paragraph (from 1) with "Did you know?".
        var factParagraph: Int? { paragraphs.firstIndex { $0["fact"] != nil && !($0["fact"] is NSNull) }.map { $0 + 1 } }
        var materialKeys: [String] { (experiment["materials"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String } }
        /// Chơi `arrange_board`: (card, place) of every place the child fills. Places in
        /// `play.fixed` are set already (their card is not in the bank, the place is no button).
        var arrangeAnswers: [(String, String)] {
            let play = raw["play"] as? [String: Any] ?? [:]
            let fixed = Set(play["fixed"] as? [String] ?? [])
            return (play["slots"] as? [[String: Any]] ?? []).compactMap { slot in
                guard let key = slot["key"] as? String, let answer = slot["answer"] as? String, !fixed.contains(key) else { return nil }
                return (answer, key)
            }
        }
        var pointKeys: [String] {
            ((raw["open_response"] as? [String: Any])?["points"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        }
    }

    /// The sample lesson in the built pack (`content/.build/pack/topics/*/*/pack.json`), found
    /// above this file.
    static func sampleLesson(file: String = #filePath) throws -> Lesson {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        var topics: URL?
        while dir.path != "/", topics == nil {
            let candidate = dir.appendingPathComponent("content/.build/pack/topics")
            if FileManager.default.fileExists(atPath: candidate.path) { topics = candidate }
            dir.deleteLastPathComponent()
        }
        let root = try XCTUnwrap(topics, "content/.build/pack is not built")
        let enumerator = try XCTUnwrap(FileManager.default.enumerator(at: root, includingPropertiesForKeys: nil))
        for case let url as URL in enumerator where url.lastPathComponent == "pack.json" {
            let pack = try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any] ?? [:]
            if let lesson = (pack["lessons"] as? [[String: Any]] ?? []).first(where: { ($0["id"] as? String)?.lowercased() == sampleID }) {
                return Lesson(raw: lesson)
            }
        }
        throw XCTSkip("the sample lesson \(sampleID) is not in content/.build/pack: build the pack (SK-101)")
    }

    static func lesson(file: String = #filePath) throws -> Lesson {
        let url = URL(fileURLWithPath: SK071SortUITests.contentFolder(file: file))
            .appendingPathComponent("scientist/fixture-scientist-blocks/01-fixture-scientist-blocks-lesson.json")
        let object = try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any] ?? [:]
        return Lesson(raw: object)
    }
}
