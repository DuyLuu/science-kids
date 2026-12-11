import XCTest

/// SK-102 criterion "iPhone 16" on the built pack the app embeds (`content/.build/pack`, lượt 6
/// `3d5e5f925b61`): Scientist #1 *The Solar System and gravity* (`earth-sun-and-moon`).
///
/// - `testTopicOnTheMapEightLessonsInOrder`: Home → Scientist → the topic on the map (not "Coming
///   soon") → the topic screen lists lessons 1–8, each row "Lesson n: <syllabus title n>", none
///   "soon".
/// - `testLesson2WithExperimentToReward`: lesson 2 *Gravity keeps us on the ground* (experiment
///   "the falling race") from Khởi động to Thưởng: Đọc, Chơi `arrange_board` axis, the whole
///   experiment, the quiz, the open question, Tổng kết.
/// - `testLesson3NoExperimentToReward`: lesson 3 *Gravity keeps the planets in orbit* (no
///   experiment, quiz q4 `order_sequence`) to Thưởng.
/// - `testLesson8CapstoneToReward`: lesson 8 *Is there life on Mars?* (capstone, `row` of 6) to
///   Thưởng.
/// - `testLesson4Paragraph5WithVIFits`: lesson 4 paragraph 5 with VI on fits above the bottom row
///   with no scroll (the VI subtitle's last line and the card end above the arrow row).
///
/// SK-133 (pack `090476bfe185`, 08/12): the topic rewritten to the K1–K16 rubric (SK-125 lô 2).
/// `testLesson2WithExperimentToReward` above plays the rewritten lesson 2 (Chơi card `arrange_apple`
/// in place of the pebble, Đọc reworded); lesson 4 is played to Thưởng by `SK101ScientistUITests`.
///
/// - `testLesson5ToReward`: lesson 5 *The Moon and the tides* (q3, q4, q5 with new choices,
///   `version` 2; q5's "Only the Moon makes tides" picture redrawn) to Thưởng.
/// - `testEveryParagraphWithVIFits`: SK-129 on the device for this topic: every paragraph of the
///   8 lessons with the VI subtitle on, one `SK102 fit` line each, then a summary tightest first
///   (`sk133-fit-summary`); fails for a paragraph that needs a scroll at the default text size.
///   `TEST_RUNNER_SK_FIT_TOPIC` / `TEST_RUNNER_SK_FIT_LESSONS` narrow it as for SK-103.
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Muted
/// (`SKApp.make()`, SK-113), English interface, Song ngữ test profile, Reduce Motion. Shots go to
/// the attachments and, when `SK_SHOT_DIR` is set, to that folder. Run once on iPhone 16.
@MainActor
final class SK102ScientistTopic1UITests: XCTestCase {
    static let topicKey = "earth-sun-and-moon"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testTopicOnTheMapEightLessonsInOrder() throws {
        let titles = try SyllabusTitles.lessons(ofTopic: Self.topicKey)
        XCTAssertEqual(titles.count, 8, "8 lessons in syllabus.json")
        XCTAssertEqual(pack.lessons(ofTopic: Self.topicKey).map(\.number), Array(1...8), "all 8 lessons in the pack")
        let app = PackPlay.launch()
        PackPlay.openTopic(app, group: "scientist", key: Self.topicKey, test: self)
        PackPlay.shot(self, "sk102-01-topic")
        PackPlay.expectLessonRows(app, titles: titles, test: self, shotName: "sk102-02-topic-last")
    }

    func testLesson2WithExperimentToReward() throws {
        let lesson = try lesson(2)
        XCTAssertTrue(lesson.hasExperiment, "lesson 2 has the home experiment")
        play(lesson, shotPrefix: "sk102-l2")
    }

    func testLesson3NoExperimentToReward() throws {
        let lesson = try lesson(3)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "lesson 3 has an order_sequence question")
        play(lesson, shotPrefix: "sk102-l3")
    }

    func testLesson8CapstoneToReward() throws {
        let lesson = try lesson(8)
        XCTAssertFalse(lesson.hasExperiment)
        play(lesson, shotPrefix: "sk102-l8")
    }

    /// SK-102 nợ SK-101: lesson 4 paragraph 5 with VI on needs no scroll on iPhone 16.
    func testLesson4Paragraph5WithVIFits() throws {
        let lesson = try lesson(4)
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        XCTAssertTrue(element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10), "Đọc; \(A2Lesson.screenNow(app))")
        A2Lesson.toggle(app, "lesson.scientist.vi")
        XCTAssertTrue(element(app, "lesson.read.vi").waitForExistence(timeout: 3), "VI subtitle on")
        let last = lesson.paragraphCount
        XCTAssertEqual(last, 5)
        var turns = 0
        while !element(app, "lesson.read.paragraph.\(last)").exists, turns < 10 {
            A2Lesson.tap(app, "lesson.read.next")
            turns += 1
            _ = element(app, "lesson.read.paragraph.\(last)").waitForExistence(timeout: 1)
        }
        let card = element(app, "lesson.read.paragraph.\(last)")
        XCTAssertTrue(card.exists, "paragraph \(last); \(A2Lesson.screenNow(app))")
        usleep(800_000) // the picture refits (150 → 104) once the page is measured
        let vi = element(app, "lesson.read.vi")
        let next = app.buttons["lesson.read.next"].firstMatch
        XCTAssertTrue(vi.exists && next.exists)
        let window = app.windows.firstMatch.frame
        let gap = next.frame.minY - vi.frame.maxY
        let line = "SK102 fit (window \(Int(window.width))×\(Int(window.height)) pt) lesson 4 paragraph \(last) + VI: card \(Int(card.frame.minY))–\(Int(card.frame.maxY)), "
            + "subtitle bottom \(Int(vi.frame.maxY)), bottom row top \(Int(next.frame.minY)), gap \(Int(gap)) pt"
        print(line)
        let attachment = XCTAttachment(string: line)
        attachment.name = "sk102-40-fit"
        attachment.lifetime = .keepAlways
        add(attachment)
        PackPlay.shot(self, "sk102-40-l4-p5-vi")
        // No scroll: nothing swiped, the card starts on screen and the subtitle ends above the
        // bottom row.
        XCTAssertGreaterThanOrEqual(card.frame.minY, window.minY, "the card starts on screen: \(line)")
        XCTAssertGreaterThanOrEqual(gap, 0, "the VI subtitle ends above the bottom row: \(line)")
        XCTAssertLessThanOrEqual(card.frame.maxY, next.frame.minY + 0.5, "the card ends above the bottom row: \(line)")
        XCTAssertTrue(vi.isHittable, "the subtitle is on screen")
    }

    // MARK: - SK-133

    func testLesson5ToReward() throws {
        let lesson = try lesson(5)
        XCTAssertFalse(lesson.hasExperiment)
        XCTAssertEqual(lesson.playLayout, "stack", "lesson 5 plays a stack board")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "multi_choice" }, "lesson 5 has a multi_choice question")
        play(lesson, shotPrefix: "sk133-l5")
    }

    func testEveryParagraphWithVIFits() throws {
        PackPlay.expectEveryParagraphFits(pack, defaultTopic: Self.topicKey, test: self, shotPrefix: "sk133-fit")
    }

    // MARK: - One lesson, Khởi động to Thưởng

    private func play(_ lesson: Pack.Lesson, shotPrefix: String) {
        PackPlay.scientistToReward(lesson, test: self, shotPrefix: shotPrefix)
    }

    private func lesson(_ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: Self.topicKey).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(Self.topicKey) is not in content/.build/pack")
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        A2Lesson.element(app, identifier)
    }
}

// MARK: - Shared by SK-102 and SK-095

/// Playing a lesson of the embedded pack: launch, Khởi động, `arrange_board`, a question right,
/// the topic on the map and its rows.
@MainActor
enum PackPlay {
    /// English interface, Song ngữ test profile, fresh, no server, Reduce Motion, muted.
    static func launch(openLesson: String? = nil) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES"]
            + (openLesson.map { ["-SKOpenLesson", $0] } ?? [])
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        return app
    }

    /// Khởi động, every question right on the first try, then the arrow.
    static func warmup(_ lesson: Pack.Lesson, in app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        for item in lesson.warmup {
            answerRight(item, in: app, timeout: 20, file: file, line: line)
            A2Lesson.next(app, file: file, line: line)
        }
    }

    /// One question right on the first try (the content's answer; the screen shuffles).
    static func answerRight(_ item: Pack.Item, in app: XCUIApplication, timeout: TimeInterval = 10,
                            file: StaticString = #filePath, line: UInt = #line) {
        switch item.format {
        case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: timeout, file: file, line: line)
        case "fill_blank_bank":
            for key in item.rightKeys { A2Lesson.tap(app, "lesson.bank.\(key)", timeout: timeout, file: file, line: line) }
        case "order_sequence":
            for key in item.answerOrder { A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: timeout, file: file, line: line) }
        case "picture_bar_chart": A2Lesson.tap(app, "lesson.bar.\(item.rightKeys[0])", timeout: timeout, file: file, line: line)
        case "arrange_board":
            for (card, slot) in item.arrangePlaces { put(app, card: card, slot: slot, file: file, line: line) }
            A2Lesson.tap(app, "lesson.arrange.check", file: file, line: line)
        case "multi_choice":
            for key in item.rightKeys { A2Lesson.tap(app, "lesson.choice.\(key)", timeout: timeout, file: file, line: line) }
            A2Lesson.tap(app, "lesson.check", file: file, line: line)
        default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys.first ?? "")", timeout: timeout, file: file, line: line)
        }
        A2Lesson.waitResult(app, "\(item.key) (\(item.format))", file: file, line: line)
    }

    /// Chơi `arrange_board` (Discoverer and Scientist: tap a card, then its place; one check):
    /// every free place right, checked, then the arrow.
    static func arrangeBoard(_ lesson: Pack.Lesson, in app: XCUIApplication, test: XCTestCase, shot name: String,
                             file: StaticString = #filePath, line: UInt = #line) {
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.waitForExistence(timeout: 10), "Chơi arrange_board; \(A2Lesson.screenNow(app))", file: file, line: line)
        let places = lesson.arrangePlaces
        XCTAssertFalse(places.isEmpty, "\(lesson.slug): no free place on the board", file: file, line: line)
        for (card, slot) in places { put(app, card: card, slot: slot, file: file, line: line) }
        shot(test, name)
        XCTAssertTrue(check.isEnabled, "every place filled; \(A2Lesson.screenNow(app))", file: file, line: line)
        check.tap()
        A2Lesson.tap(app, "lesson.play.done", timeout: 10, file: file, line: line)
    }

    /// A card, then its place (a place hidden under the bank or the check is scrolled up by `tap`).
    /// SK-116: a card off screen in the strip of 5–6 cards is scrolled to first.
    static func put(_ app: XCUIApplication, card: String, slot: String, file: StaticString = #filePath, line: UInt = #line) {
        showCard(app, card, file: file, line: line)
        A2Lesson.tap(app, "lesson.arrange.card.\(card)", file: file, line: line)
        usleep(300_000)
        A2Lesson.tap(app, "lesson.arrange.slot.\(slot)", timeout: 3, file: file, line: line)
        usleep(300_000)
    }

    /// SK-116 S6: the Discoverer bank of 5–6 cards is a strip that scrolls sideways; a card off
    /// screen is dragged into view (no-op for the grid bank and for a card on screen).
    ///
    /// Tester 05/12 lỗi 1: `isHittable` throws ("Activation point invalid") on a card the strip
    /// has not scrolled to, so only frames are read: the card is in view when its frame lies
    /// inside the window. The drag runs on the strip's part inside the window (a coordinate
    /// press-and-drag, not `swipeLeft` on an element that may sit past the edge). Out of drags →
    /// `XCTFail` with the frames (tester góp ý 4).
    static func showCard(_ app: XCUIApplication, _ key: String, file: StaticString = #filePath, line: UInt = #line) {
        let card = app.buttons["lesson.arrange.card.\(key)"].firstMatch
        let strip = A2Lesson.element(app, "lesson.arrange.bank")
        guard card.waitForExistence(timeout: 5), strip.exists else { return }
        let window = app.windows.firstMatch.frame
        let view = window.insetBy(dx: 2, dy: 2)
        func inView(_ frame: CGRect) -> Bool { !frame.isEmpty && view.contains(frame) }
        let origin = app.coordinate(withNormalizedOffset: .zero)
        let most = 8
        var drags = 0
        while !inView(card.frame) {
            guard drags < most else {
                XCTFail("card \(key) not in view after \(most) drags: card \(card.frame), strip \(strip.frame), window \(window); "
                        + A2Lesson.screenNow(app), file: file, line: line)
                return
            }
            drags += 1
            let band = strip.frame.intersection(view)
            // The strip below the screen (or under the check): scroll the page up first.
            if band.isNull || band.height < 40 || strip.frame.maxY > view.maxY {
                app.swipeUp(velocity: .slow)
                continue
            }
            let frame = card.frame
            let y = band.midY
            let left = band.minX + band.width * 0.2
            let right = band.minX + band.width * 0.8
            // A card past the right edge (or with no frame yet): drag right → left; else left → right.
            let toLeft = frame.isEmpty || frame.midX > view.midX
            let start = origin.withOffset(CGVector(dx: toLeft ? right : left, dy: y))
            let end = origin.withOffset(CGVector(dx: toLeft ? left : right, dy: y))
            start.press(forDuration: 0.05, thenDragTo: end, withVelocity: .slow, thenHoldForDuration: 0.1)
        }
    }

    /// Home → the age group's chip → the topic's stop on the map (scrolled to; never "Coming
    /// soon") → the topic screen.
    static func openTopic(_ app: XCUIApplication, group: String, key: String, test: XCTestCase,
                          file: StaticString = #filePath, line: UInt = #line) {
        let chip = app.buttons["home.group.\(group)"].firstMatch
        XCTAssertTrue(chip.waitForExistence(timeout: 20), "Home; \(A2Lesson.screenNow(app))", file: file, line: line)
        chip.tap()
        let stop = app.buttons["home.topic.\(key)"].firstMatch
        var swipes = 0
        while !(stop.exists && stop.isHittable), swipes < 24 {
            swipes < 10 ? app.swipeDown(velocity: .slow) : app.swipeUp(velocity: .slow)
            swipes += 1
        }
        XCTAssertTrue(stop.exists && stop.isHittable, "the stop \(key) on the \(group) map; \(A2Lesson.screenNow(app))", file: file, line: line)
        let soon = StringCatalogValue.en("home.journey.soon")
        XCTAssertFalse(stop.label.contains(soon) || stop.label.contains("Sắp có"), "\(key) is not \"Coming soon\": \(stop.label)", file: file, line: line)
        shot(test, "map-\(key)")
        stop.tap()
        XCTAssertTrue(app.staticTexts["topic.title"].waitForExistence(timeout: 5), "the topic opens; \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    /// The topic screen lists lesson 1…n in order: row `topic.lesson.<n>` reads "Lesson n:
    /// <title n>" (Song ngữ shows the Vietnamese title), no row "soon".
    static func expectLessonRows(_ app: XCUIApplication, titles: [Int: String], test: XCTestCase, shotName: String,
                                 file: StaticString = #filePath, line: UInt = #line) {
        var lastY = -CGFloat.infinity
        var lastSwipes = 0
        for number in titles.keys.sorted() {
            let row = app.buttons["topic.lesson.\(number)"].firstMatch
            var swipes = 0
            while !(row.exists && row.isHittable), swipes < 6 {
                app.swipeUp(velocity: .slow)
                swipes += 1
            }
            XCTAssertTrue(row.exists, "lesson \(number) row (written); \(A2Lesson.screenNow(app))", file: file, line: line)
            XCTAssertFalse(app.buttons["topic.lesson.soon.\(number)"].exists, "lesson \(number) is not \"soon\"", file: file, line: line)
            let title = titles[number] ?? ""
            XCTAssertTrue(row.label.hasPrefix("Lesson \(number): ") && row.label.contains(title),
                          "row \(number) is \"\(title)\": \(row.label)", file: file, line: line)
            // Without a scroll in between, a later lesson sits below the one before.
            if swipes == 0, lastSwipes == 0 {
                XCTAssertGreaterThan(row.frame.minY, lastY, "lesson \(number) below lesson \(number - 1)", file: file, line: line)
            }
            lastY = row.frame.minY
            lastSwipes = swipes
        }
        let soonRows = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'topic.lesson.soon.'"))
        XCTAssertEqual(soonRows.count, 0, "no lesson \"soon\"", file: file, line: line)
        shot(test, shotName)
    }

    /// A Scientist lesson from Khởi động to Thưởng (SK-102, SK-103): Đọc with the VI subtitle,
    /// Chơi `arrange_board`, the whole experiment when there is one, the quiz right, Câu hỏi mở,
    /// Tổng kết. SK-136: `checkRecap` reads Tổng kết against the pack on the way
    /// (`recapToRewardCheckingPack`). SK-167: `quizShots` names quiz questions (by key) shot before
    /// they are answered, `<shotPrefix>-04-quiz-<key>`, once their first choice is on screen.
    static func scientistToReward(_ lesson: Pack.Lesson, test: XCTestCase, shotPrefix: String, checkRecap: Bool = false,
                                  quizShots: Set<String> = []) {
        func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement { A2Lesson.element(app, identifier) }
        let app = launch(openLesson: lesson.id)
        warmup(lesson, in: app)

        // Đọc: every paragraph (Dừng lại nghĩ: one pick, not scored), then Từ vựng.
        XCTAssertTrue(element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10), "Đọc did not open; \(A2Lesson.screenNow(app))")
        let steps = lesson.hasExperiment ? 5 : 4
        XCTAssertEqual(element(app, "lesson.steps").label, "Step 2 of \(steps): Read")
        XCTAssertEqual(element(app, "lesson.read.indicator").label, "Paragraph 1 of \(lesson.paragraphCount)")
        A2Lesson.toggle(app, "lesson.scientist.vi")
        XCTAssertTrue(element(app, "lesson.read.vi").waitForExistence(timeout: 3), "VI subtitle on")
        shot(test, "\(shotPrefix)-01-read-vi")
        var turns = 0
        while !element(app, "lesson.read.words").exists, turns < 14 {
            turns += 1
            if element(app, "lesson.read.stop").exists, let key = lesson.thinkKeys.first {
                A2Lesson.tap(app, "lesson.read.think.\(key)")
            }
            A2Lesson.tap(app, "lesson.read.next")
            _ = element(app, "lesson.read.words").waitForExistence(timeout: 1)
        }
        XCTAssertTrue(element(app, "lesson.read.words").exists, "Từ vựng after the last paragraph; \(A2Lesson.screenNow(app))")
        A2Lesson.tap(app, "lesson.read.next")

        // Chơi `arrange_board`: every free place, checked once.
        arrangeBoard(lesson, in: app, test: test, shot: "\(shotPrefix)-02-play")

        // Thí nghiệm, when the lesson has one: the whole way to Giải thích.
        if lesson.hasExperiment {
            XCTAssertTrue(element(app, "lesson.experiment.title").waitForExistence(timeout: 10), "Thí nghiệm; \(A2Lesson.screenNow(app))")
            XCTAssertEqual(element(app, "lesson.steps").label, "Step 4 of 5: Experiment")
            for key in lesson.materialKeys {
                XCTAssertTrue(element(app, "lesson.experiment.material.\(key)").exists, "material \(key)")
            }
            shot(test, "\(shotPrefix)-03-experiment")
            A2Lesson.toggle(app, "lesson.experiment.adult")
            A2Lesson.tap(app, "lesson.experiment.next")
            A2Lesson.tap(app, "lesson.experiment.predict.\(lesson.predictKeys[0])")
            A2Lesson.tap(app, "lesson.experiment.next")
            for step in 1...max(lesson.stepCount, 1) {
                XCTAssertTrue(element(app, "lesson.experiment.step.\(step)").waitForExistence(timeout: 5), "step \(step); \(A2Lesson.screenNow(app))")
                A2Lesson.tap(app, "lesson.experiment.next")
            }
            A2Lesson.tap(app, "lesson.experiment.observe.\(lesson.observeKeys[0])")
            XCTAssertTrue(element(app, "lesson.experiment.explain").waitForExistence(timeout: 3), "Giải thích")
            A2Lesson.tap(app, "lesson.experiment.next")
        } else {
            XCTAssertFalse(element(app, "lesson.experiment.title").exists, "no experiment in this lesson")
        }

        // Quiz, every question right on the first try.
        A2Lesson.waitQuiz(app)
        for (index, item) in lesson.quiz.enumerated() {
            if quizShots.contains(item.key) {
                let first = item.optionKeys.first.map { A2Lesson.answerID(item.format, $0) } ?? "lesson.prompt"
                XCTAssertTrue(element(app, first).waitForExistence(timeout: 10), "\(item.key) on screen; \(A2Lesson.screenNow(app))")
                usleep(800_000) // the choice pictures load
                shot(test, "\(shotPrefix)-04-quiz-\(item.key)")
            }
            answerRight(item, in: app)
            if item.format == "order_sequence" { shot(test, "\(shotPrefix)-04-quiz-order-q\(index + 1)") }
            A2Lesson.next(app)
        }

        // Câu hỏi mở: the model answer, one idea ticked.
        XCTAssertTrue(element(app, "lesson.open.prompt").waitForExistence(timeout: 10), "Câu hỏi mở; \(A2Lesson.screenNow(app))")
        A2Lesson.tap(app, "lesson.open.reveal")
        XCTAssertTrue(element(app, "lesson.open.sample").waitForExistence(timeout: 3), "the model answer")
        if let key = lesson.pointKeys.first { A2Lesson.toggle(app, "lesson.open.point.\(key)") }
        shot(test, "\(shotPrefix)-05-open")
        A2Lesson.tap(app, "lesson.open.next")

        // Tổng kết, Thưởng.
        if checkRecap {
            recapToRewardCheckingPack(lesson, in: app, test: test,
                                      shots: ("\(shotPrefix)-06-recap1", "\(shotPrefix)-07-recap2", "\(shotPrefix)-08-reward"))
            app.terminate()
            return
        }
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
        let recapNext = app.buttons["lesson.recap.next"].firstMatch
        if recapNext.waitForExistence(timeout: 2) { recapNext.tap() }
        A2Lesson.tap(app, "lesson.recap.to_reward")
        XCTAssertTrue(element(app, "lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open; \(A2Lesson.screenNow(app))")
        shot(test, "\(shotPrefix)-06-reward")
        app.terminate()
    }

    /// SK-134 (`SK117DiscovererPlayUITests`), shared since SK-136 with Scientist: Tổng kết (open
    /// on page 1) read against the pack, then Thưởng. Page 1: one card per key point, its words
    /// the key point's English (the test profile is Song ngữ), no card more. Page 2: every new
    /// word of `word_list` and no other (a word the rewrite left must not show), the objective.
    static func recapToRewardCheckingPack(_ lesson: Pack.Lesson, in app: XCUIApplication, test: XCTestCase,
                                          shots: (page1: String, page2: String, reward: String),
                                          file: StaticString = #filePath, line: UInt = #line) {
        func element(_ identifier: String) -> XCUIElement { A2Lesson.element(app, identifier) }
        // Page 1: one card per key point, its words those of the pack.
        XCTAssertTrue(element("lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))", file: file, line: line)
        for (index, keyPoint) in lesson.keyPoints.enumerated() {
            let card = element("lesson.recap.key_point.\(index + 1)")
            XCTAssertTrue(card.exists, "\(lesson.slug): no key point card \(index + 1)", file: file, line: line)
            XCTAssertEqual(card.label, keyPoint, "\(lesson.slug): key point \(index + 1)", file: file, line: line)
        }
        XCTAssertFalse(element("lesson.recap.key_point.\(lesson.keyPoints.count + 1)").exists, "one card too many", file: file, line: line)
        shot(test, shots.page1)

        // Page 2: the new words of the pack (no word left by the rewrite), the objective.
        A2Lesson.tap(app, "lesson.recap.next", file: file, line: line)
        XCTAssertTrue(element("lesson.recap.objective").waitForExistence(timeout: 5), "Tổng kết page 2; \(A2Lesson.screenNow(app))", file: file, line: line)
        for word in lesson.words {
            XCTAssertTrue(element("lesson.recap.word.\(word)").exists, "\(lesson.slug): no word \(word) on Tổng kết", file: file, line: line)
        }
        let shown = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.recap.word.'"))
            .allElementsBoundByIndex.map(\.identifier)
        XCTAssertEqual(Set(shown), Set(lesson.words.map { "lesson.recap.word.\($0)" }), "\(lesson.slug): the words on Tổng kết", file: file, line: line)
        XCTAssertEqual(element("lesson.recap.objective").label, lesson.objective, "\(lesson.slug): objective", file: file, line: line)
        shot(test, shots.page2)
        A2Lesson.tap(app, "lesson.recap.to_reward", file: file, line: line)
        XCTAssertTrue(element("lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open; \(A2Lesson.screenNow(app))", file: file, line: line)
        shot(test, shots.reward)
    }

    /// One paragraph of Đọc measured with the VI subtitle on (`readFit`).
    struct ReadFit {
        let paragraph: Int
        /// Bottom row top − VI subtitle bottom (pt); ≥ 0: the subtitle ends above the bottom row.
        let gap: CGFloat
        /// No scroll: the card starts on screen, the subtitle and the card end above the bottom row.
        let fits: Bool
        /// The `SK102 fit` line (also printed and attached).
        let line: String
    }

    /// SK-130 (SK-129 ceiling, EN + VI ≤ 363 pt of text on iPhone 16): Đọc of `lesson` with the
    /// VI subtitle on, each paragraph of `paragraphs` (every one when nil) measured once the
    /// picture has refitted, as `SK102ScientistTopic1UITests.testLesson4Paragraph5WithVIFits`
    /// does for one paragraph. Prints and attaches one `SK102 fit` line per paragraph (with its
    /// EN and VI character counts); a screenshot only when the gap is under 12 pt. Records no
    /// failure for a paragraph that does not fit: the caller asserts on `fits`.
    static func readFit(_ lesson: Pack.Lesson, name: String, paragraphs wanted: Set<Int>? = nil, test: XCTestCase,
                        shotPrefix: String, file: StaticString = #filePath, line: UInt = #line) -> [ReadFit] {
        func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement { A2Lesson.element(app, identifier) }
        let app = launch(openLesson: lesson.id)
        defer { app.terminate() }
        warmup(lesson, in: app, file: file, line: line)
        guard element(app, "lesson.read.paragraph.1").waitForExistence(timeout: 10) else {
            XCTFail("\(name): Đọc did not open; \(A2Lesson.screenNow(app))", file: file, line: line)
            return []
        }
        A2Lesson.toggle(app, "lesson.scientist.vi", file: file, line: line)
        guard element(app, "lesson.read.vi").waitForExistence(timeout: 3) else {
            XCTFail("\(name): VI subtitle not on", file: file, line: line)
            return []
        }
        let texts = lesson.paragraphTexts
        var fits: [ReadFit] = []
        let last = min(wanted?.max() ?? lesson.paragraphCount, lesson.paragraphCount)
        for number in 1...max(last, 1) {
            // The arrow turns the page; a Dừng lại nghĩ page between two paragraphs is passed.
            let card = element(app, "lesson.read.paragraph.\(number)")
            var turns = 0
            while !card.exists, turns < 3 {
                A2Lesson.tap(app, "lesson.read.next", file: file, line: line)
                turns += 1
                _ = card.waitForExistence(timeout: 2)
            }
            guard card.exists else {
                XCTFail("\(name): paragraph \(number) did not open; \(A2Lesson.screenNow(app))", file: file, line: line)
                break
            }
            if let wanted, !wanted.contains(number) { continue }
            usleep(800_000) // the picture refits (150 → 104) once the page is measured
            let vi = element(app, "lesson.read.vi")
            let next = app.buttons["lesson.read.next"].firstMatch
            guard vi.exists, next.exists else {
                XCTFail("\(name): paragraph \(number) has no VI subtitle or arrow", file: file, line: line)
                continue
            }
            let window = app.windows.firstMatch.frame
            let gap = next.frame.minY - vi.frame.maxY
            let fit = card.frame.minY >= window.minY && gap >= 0 && card.frame.maxY <= next.frame.minY + 0.5
            let chars = texts.indices.contains(number - 1) ? "EN \(texts[number - 1].en.count) / VI \(texts[number - 1].vi.count) chars" : "no text"
            let text = "SK102 fit (window \(Int(window.width))×\(Int(window.height)) pt) \(name) paragraph \(number) (\(chars)) + VI: "
                + "card \(Int(card.frame.minY))–\(Int(card.frame.maxY)), subtitle bottom \(Int(vi.frame.maxY)), "
                + "bottom row top \(Int(next.frame.minY)), gap \(String(format: "%.1f", gap)) pt\(fit ? "" : ", DOES NOT FIT")"
            print(text)
            let attachment = XCTAttachment(string: text)
            attachment.name = "\(shotPrefix)-p\(number)-fit"
            attachment.lifetime = .keepAlways
            test.add(attachment)
            if gap < 12 || !fit { shot(test, "\(shotPrefix)-p\(number)-vi") }
            fits.append(ReadFit(paragraph: number, gap: gap, fits: fit, line: text))
        }
        return fits
    }

    /// SK-130, SK-133: `readFit` on every paragraph of every lesson of a Scientist topic, then a
    /// summary tightest first (attached as `<shotPrefix>-summary`); one failure per paragraph that
    /// needs a scroll at the default text size. The runner's environment may narrow it
    /// (`TEST_RUNNER_` prefix on xcodebuild's command line): `SK_FIT_TOPIC=<syllabus key>` (default
    /// `defaultTopic`), `SK_FIT_LESSONS=1,3` (default every lesson).
    static func expectEveryParagraphFits(_ pack: Pack, defaultTopic: String, test: XCTestCase, shotPrefix: String,
                                         file: StaticString = #filePath, line: UInt = #line) {
        test.continueAfterFailure = true
        let environment = ProcessInfo.processInfo.environment
        let topic = environment["SK_FIT_TOPIC"].flatMap { $0.isEmpty ? nil : $0 } ?? defaultTopic
        let only = Set((environment["SK_FIT_LESSONS"] ?? "").split(separator: ",").compactMap { Int($0.trimmingCharacters(in: .whitespaces)) })
        let lessons = pack.lessons(ofTopic: topic).filter { only.isEmpty || only.contains($0.number) }
        XCTAssertFalse(lessons.isEmpty, "no lesson of \(topic) \(only.sorted()) in content/.build/pack", file: file, line: line)
        var measured: [ReadFit] = []
        for (number, lesson) in lessons where lesson.paragraphCount > 0 {
            measured += readFit(lesson, name: "\(topic) lesson \(number)", test: test, shotPrefix: "\(shotPrefix)-l\(number)",
                                file: file, line: line)
        }
        XCTAssertFalse(measured.isEmpty, "no paragraph measured", file: file, line: line)
        let summary = "SK102 fit summary, \(measured.count) paragraphs, tightest first:\n"
            + measured.sorted { $0.gap < $1.gap }.map(\.line).joined(separator: "\n")
        print(summary)
        let attachment = XCTAttachment(string: summary)
        attachment.name = "\(shotPrefix)-summary"
        attachment.lifetime = .keepAlways
        test.add(attachment)
        for fit in measured where !fit.fits {
            XCTFail("needs a scroll at the default text size: \(fit.line)", file: file, line: line)
        }
    }

    static func shot(_ test: XCTestCase, _ name: String) {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        test.add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}

/// The English value of a key of the app's string catalog (`StringCatalog`), "" when missing.
enum StringCatalogValue {
    static func en(_ key: String) -> String {
        (try? StringCatalog.load())?.value(of: key).en ?? ""
    }
}

/// Lesson titles of a syllabus topic (`content/syllabus.json`), Vietnamese (Song ngữ shows it),
/// by number.
enum SyllabusTitles {
    static func lessons(ofTopic key: String, file: String = #filePath) throws -> [Int: String] {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/", !FileManager.default.fileExists(atPath: dir.appendingPathComponent("content/syllabus.json").path) {
            dir.deleteLastPathComponent()
        }
        let data = try Data(contentsOf: dir.appendingPathComponent("content/syllabus.json"))
        let root = try XCTUnwrap(try JSONSerialization.jsonObject(with: data) as? [String: Any])
        for group in root["groups"] as? [[String: Any]] ?? [] {
            for topic in group["topics"] as? [[String: Any]] ?? [] where topic["key"] as? String == key {
                var titles: [Int: String] = [:]
                for entry in topic["lessons"] as? [[String: Any]] ?? [] {
                    let title = entry["title"] as? [String: Any]
                    titles[entry["number"] as? Int ?? 0] = (title?["vi"] as? String) ?? (title?["en"] as? String) ?? ""
                }
                return titles
            }
        }
        throw XCTSkip("no topic \(key) in syllabus.json")
    }
}

// MARK: - Pack readers for Scientist and arrange_board

extension Pack.Item {
    /// An `arrange_board` question: (card, place) of every free place.
    var arrangePlaces: [(String, String)] { Pack.arrangePlaces(of: raw) }
}

extension Pack.Lesson {
    private var playBlock: [String: Any] { raw["play"] as? [String: Any] ?? [:] }
    /// Chơi `arrange_board`: (card, place) of every place the child fills (`fixed` left out).
    var arrangePlaces: [(String, String)] {
        playBlock["type"] as? String == "arrange_board" ? Pack.arrangePlaces(of: playBlock) : []
    }
    private var readBlock: [String: Any] {
        learn.first { $0["type"] as? String == "read_passage" } ?? [:]
    }
    var paragraphCount: Int { (readBlock["paragraphs"] as? [Any])?.count ?? 0 }
    /// SK-130: the EN and VI text of each paragraph of Đọc, in order.
    var paragraphTexts: [(en: String, vi: String)] {
        (readBlock["paragraphs"] as? [[String: Any]] ?? []).map { paragraph in
            let text = paragraph["text"] as? [String: Any]
            return (text?["en"] as? String ?? "", text?["vi"] as? String ?? "")
        }
    }
    var thinkKeys: [String] {
        ((readBlock["stop_and_think"] as? [String: Any])?["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
    }
    private var experiment: [String: Any]? {
        guard let value = raw["experiment"] as? [String: Any] else { return nil }
        return value
    }
    var hasExperiment: Bool { experiment != nil }
    var materialKeys: [String] { (experiment?["materials"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String } }
    /// SK-104: the icon id (`material_id`) of every material, in order.
    var materialIds: [String] { (experiment?["materials"] as? [[String: Any]] ?? []).compactMap { $0["material_id"] as? String } }
    /// SK-104: the `layout` of an `arrange_board` Chơi (`row`, `axis`, `stack`, `cycle`), nil otherwise.
    var playLayout: String? { playBlock["type"] as? String == "arrange_board" ? playBlock["layout"] as? String : nil }
    var predictKeys: [String] {
        ((experiment?["predict"] as? [String: Any])?["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
    }
    var observeKeys: [String] {
        ((experiment?["observe"] as? [String: Any])?["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
    }
    var stepCount: Int { (experiment?["steps"] as? [Any])?.count ?? 0 }
    var pointKeys: [String] {
        ((raw["open_response"] as? [String: Any])?["points"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
    }
}

extension Pack {
    static func arrangePlaces(of board: [String: Any]) -> [(String, String)] {
        let fixed = Set(board["fixed"] as? [String] ?? [])
        return (board["slots"] as? [[String: Any]] ?? []).compactMap { slot in
            guard let key = slot["key"] as? String, let answer = slot["answer"] as? String, !fixed.contains(key) else { return nil }
            return (answer, key)
        }
    }
}
