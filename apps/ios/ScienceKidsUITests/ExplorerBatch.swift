import XCTest

/// Shared by the Explorer review batches (SK-161 lô E1, SK-162 lô E2): reading a lesson of the
/// built pack, opening it right at Chơi, playing it from Khởi động to Thưởng with every answer
/// right on the first try, and checking Tổng kết against the pack.
@MainActor
enum ExplorerBatch {
    // MARK: Pack readers

    static func play(_ lesson: Pack.Lesson) -> [String: Any] { lesson.raw["play"] as? [String: Any] ?? [:] }

    /// The EN labels of the Học groups (`explore_groups`).
    static func groupLabels(_ lesson: Pack.Lesson) -> [String] {
        let explore = lesson.learn.first { $0["type"] as? String == "explore_groups" }
        return (explore?["groups"] as? [[String: Any]] ?? []).compactMap { ($0["label"] as? [String: Any])?["en"] as? String }
    }

    static func vocabKeys(_ lesson: Pack.Lesson) -> [String] {
        (lesson.raw["vocab"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
    }

    /// Every English line of a lesson (`{"en": …}` anywhere in it), leaving out the values of the
    /// keys in `skipping` (e.g. `examples`, which the app no longer reads aloud).
    static func englishLines(_ value: Any, skipping: Set<String> = []) -> [String] {
        if let object = value as? [String: Any] {
            let own = (object["en"] as? String).map { [$0] } ?? []
            return own + object.filter { !skipping.contains($0.key) }.values.flatMap { englishLines($0, skipping: skipping) }
        }
        if let array = value as? [Any] { return array.flatMap { englishLines($0, skipping: skipping) } }
        return []
    }

    /// The app's rule (`LessonRecap.myth`): the last quiz question with a `misconception_id`, when
    /// it is a `true_false` whose answer is false (Explorer), gives the myth card. Nil: no card.
    static func mythItem(_ lesson: Pack.Lesson) -> Pack.Item? {
        guard let item = lesson.quiz.last(where: { $0.raw["misconception_id"] != nil }),
              item.format == "true_false", !item.isTrue else { return nil }
        return item
    }

    // MARK: Chơi

    /// One lesson opened right at Chơi: a basket open (Explorer: one at a time) or the Explorer
    /// board (one place at a time, no check button) with its first card. False when neither shows.
    static func openPlay(_ lesson: Pack.Lesson, name: String, shot: String, test: XCTestCase) -> Bool {
        let type = play(lesson)["type"] as? String
        XCTAssertTrue(type == "sort_into_groups" || type == "arrange_board", "\(name): play is \(type ?? "none")")
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        defer { app.terminate() }
        if type == "arrange_board" {
            let first = lesson.arrangeCards.first ?? ""
            XCTAssertFalse(first.isEmpty, "\(name): no card on the board")
            guard app.buttons["lesson.arrange.card.\(first)"].firstMatch.waitForExistence(timeout: 20) else {
                XCTFail("\(name): no board card \(first); \(A2Lesson.screenNow(app))"); return false
            }
            XCTAssertFalse(app.buttons["lesson.arrange.check"].firstMatch.exists, "\(name): Explorer has no check button")
        } else {
            let groups = Set(lesson.sortCards.map(\.group))
            XCTAssertFalse(groups.isEmpty, "\(name): no card in the baskets")
            guard waitAnyBasket(app, groups) else {
                XCTFail("\(name): no basket of \(groups.sorted()); \(A2Lesson.screenNow(app))"); return false
            }
            XCTAssertTrue(A2Lesson.element(app, "lesson.play.sort.stage").exists, "\(name): one basket at a time (stage probe)")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(test, shot)
        if type == "sort_into_groups" {
            let cut = bubbleCut(app, name: name)
            XCTAssertTrue(cut.isEmpty, cut.joined(separator: "; "))
        }
        return true
    }

    /// SK-164: the one-basket bubble prints its lines whole (probe `lesson.play.message.first` /
    /// `.second`, `-SKPlayProbe YES`: each line as drawn against its whole height at full size;
    /// `whole`, not shrunk, not cut "…"), and so does every other line the screen can show
    /// (`lesson.play.message.longest`: every basket's name, card names, `feedback`, `group_done`,
    /// `messages.done`, the hints, measured hidden; the row at least the longest; `moves=0`: the
    /// row did not change height once shown). Empty when whole; else one problem per probe.
    static func bubbleCut(_ app: XCUIApplication, name: String) -> [String] {
        let first = A2Lesson.element(app, "lesson.play.message.first")
        guard first.waitForExistence(timeout: 5) else { return ["\(name): no bubble probe (is -SKPlayProbe on?)"] }
        var problems: [String] = []
        let longest = A2Lesson.element(app, "lesson.play.message.longest")
        let longestValue = longest.exists ? (longest.value as? String ?? "") : "none"
        if !longestValue.hasPrefix("whole") { problems.append("\(name): bubble longest line \(longestValue)") }
        if !longestValue.contains(";moves=0;") { problems.append("\(name): message row moved once shown \(longestValue)") }
        if let lines = Self.probeNumber(longestValue, "lines"), let measured = Self.probeNumber(longestValue, "measured"),
           measured < lines {
            problems.append("\(name): \(measured) bubble lines measured for \(lines) lines \(longestValue)")
        }
        let firstValue = first.value as? String ?? ""
        if !firstValue.hasPrefix("whole") { problems.append("\(name): bubble first line \(firstValue)") }
        if firstValue.contains("second=true") {
            let second = A2Lesson.element(app, "lesson.play.message.second")
            if !second.waitForExistence(timeout: 2) {
                problems.append("\(name): no bubble second-line probe")
            } else if let value = second.value as? String, !value.hasPrefix("whole") {
                problems.append("\(name): bubble second line \(value)")
            }
        }
        return problems
    }

    /// SK-165: the Explorer `arrange_board` bubble (`PlayBubbleRow`, probes `lesson.play.message.first`
    /// / `.second`, `-SKPlayProbe YES`, value `whole|cut;fit85=whole|cut;second=…;shown=…;needs=…`)
    /// prints the line now shown whole: `fit85=whole`, what the child sees once the line shrinks to
    /// 0.85 (the SK-116 criterion; the 1.0 result is only printed). The board's row has no
    /// `.longest` probe: only the line on screen is measured. Empty when whole.
    static func arrangeBubbleCut(_ app: XCUIApplication, name: String) -> [String] {
        let first = A2Lesson.element(app, "lesson.play.message.first")
        guard first.waitForExistence(timeout: 5) else { return ["\(name): no bubble probe (is -SKPlayProbe on?)"] }
        var problems: [String] = []
        let firstValue = first.value as? String ?? ""
        var secondValue = "none"
        if !firstValue.contains("fit85=whole") { problems.append("\(name): bubble EN \(firstValue)") }
        if firstValue.contains("second=true") {
            let second = A2Lesson.element(app, "lesson.play.message.second")
            if !second.waitForExistence(timeout: 2) {
                problems.append("\(name): no bubble VI probe")
            } else {
                secondValue = second.value as? String ?? ""
                if !secondValue.contains("fit85=whole") { problems.append("\(name): bubble VI \(secondValue)") }
            }
        }
        print("SK165 arrange bubble \(name): first \(firstValue) · second \(secondValue)")
        return problems
    }

    /// The number after `name=` in a probe value (`…;name=12;…`).
    static func probeNumber(_ value: String, _ name: String) -> Int? {
        value.split(separator: ";").first { $0.hasPrefix("\(name)=") }.flatMap { Int($0.dropFirst(name.count + 1)) }
    }

    /// One of the baskets `groups` shows (one basket at a time opens the first of the content's).
    static func waitAnyBasket(_ app: XCUIApplication, _ groups: Set<String>, timeout: TimeInterval = 20) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        repeat {
            if groups.contains(where: { app.buttons["lesson.sort.basket.\($0)"].exists }) { return true }
            usleep(250_000)
        } while Date() < deadline
        return false
    }

    // MARK: Questions

    /// One Explorer question right on the first try (the content's answer; the screen shuffles).
    static func answerRight(_ item: Pack.Item, in app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        switch item.format {
        case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 20, file: file, line: line)
        case "order_sequence":
            for key in item.answerOrder { A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: 20, file: file, line: line) }
        default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys.first ?? "")", timeout: 20, file: file, line: line)
        }
    }

    /// The Explorer arrow once the question is done (after the right answer's name is said).
    static func next(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        A2Lesson.tap(app, "lesson.explorer.next", timeout: 15, file: file, line: line)
    }

    /// The Explorer quiz has no printed prompt: an answer button shows and the Khởi động tag is gone.
    static func waitQuiz(_ app: XCUIApplication, _ slug: String, file: StaticString = #filePath, line: UInt = #line) {
        let answer = app.buttons.matching(NSPredicate(format:
            "identifier BEGINSWITH 'lesson.choice.' OR identifier BEGINSWITH 'lesson.tf.' OR identifier BEGINSWITH 'lesson.order.card.'")).firstMatch
        XCTAssertTrue(answer.waitForExistence(timeout: 10) && !A2Lesson.element(app, "lesson.warmup.tag").exists,
                      "\(slug): the quiz did not open; \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    // MARK: A whole lesson

    /// An Explorer lesson from Khởi động to Thưởng, all right on the first try: Học page by page,
    /// Chơi (the baskets one at a time, or, SK-165, the `arrange_board` one place at a time with
    /// its bubble checked at the start and once done), the quiz, Tổng kết read against the pack
    /// (one card per key point with its words; page 2 exactly the words of `word_list`, the
    /// objective, the myth card when the app's rule gives one, with its claim), Thưởng. Shots
    /// `<shots>-00…05` (`-01-baskets` or `-01-board`, `-01-board-done`).
    static func playToReward(_ lesson: Pack.Lesson, test: XCTestCase, shots: String, name: String,
                             file: StaticString = #filePath, line: UInt = #line) {
        let type = play(lesson)["type"] as? String
        XCTAssertTrue(type == "sort_into_groups" || type == "arrange_board", "\(name): play is \(type ?? "none")", file: file, line: line)
        if type == "arrange_board" {
            XCTAssertFalse(lesson.arrangeCards.isEmpty, "\(name): cards on the board", file: file, line: line)
        } else {
            XCTAssertFalse(lesson.sortCards.isEmpty, "\(name): cards in the baskets", file: file, line: line)
        }
        let app = PackPlay.launch(openLesson: lesson.id)
        defer { app.terminate() }

        // Khởi động: every question right, then the arrow.
        for item in lesson.warmup {
            answerRight(item, in: app, file: file, line: line)
            next(app, file: file, line: line)
        }

        // Học: the picture book, page by page, to Chơi.
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 10), "\(name) Học; \(A2Lesson.screenNow(app))",
                      file: file, line: line)
        PackPlay.shot(test, "\(shots)-00-learn1")
        A2Lesson.learn(app, file: file, line: line)

        if type == "arrange_board" {
            // Chơi: the board, one place at a time, every card right on the first tap, the arrow.
            let first = lesson.arrangeCards.first ?? ""
            XCTAssertTrue(app.buttons["lesson.arrange.card.\(first)"].firstMatch.waitForExistence(timeout: 20),
                          "\(name): the board's card \(first); \(A2Lesson.screenNow(app))", file: file, line: line)
            XCTAssertFalse(app.buttons["lesson.arrange.check"].firstMatch.exists, "\(name): Explorer has no check button", file: file, line: line)
            usleep(PlayDrag.settle)
            PackPlay.shot(test, "\(shots)-01-board")
            let start = arrangeBubbleCut(app, name: "\(name) start")
            XCTAssertTrue(start.isEmpty, start.joined(separator: "; "), file: file, line: line)
            PlayDrag.arrangeAll(app, lesson.arrangeCards, slug: lesson.slug, tapDone: false, file: file, line: line)
            usleep(PlayDrag.settle)
            PackPlay.shot(test, "\(shots)-01-board-done")
            let done = arrangeBubbleCut(app, name: "\(name) done")
            XCTAssertTrue(done.isEmpty, done.joined(separator: "; "), file: file, line: line)
            A2Lesson.tap(app, "lesson.play.done", file: file, line: line)
        } else {
            // Chơi: one basket at a time, every card in, the arrow.
            let groups = Set(lesson.sortCards.map(\.group))
            XCTAssertTrue(waitAnyBasket(app, groups), "\(name): a basket of \(groups.sorted()); \(A2Lesson.screenNow(app))", file: file, line: line)
            usleep(PlayDrag.settle)
            PackPlay.shot(test, "\(shots)-01-baskets")
            PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug, file: file, line: line)
        }

        // Quiz: every question right on the first try.
        waitQuiz(app, lesson.slug, file: file, line: line)
        for (index, item) in lesson.quiz.enumerated() {
            answerRight(item, in: app, file: file, line: line)
            if index >= lesson.quiz.count - 2 { PackPlay.shot(test, "\(shots)-02-quiz-q\(index + 1)") }
            next(app, file: file, line: line)
        }

        // Tổng kết page 1: one card per key point, its words the pack's (Song ngữ: English).
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "\(name) Tổng kết; \(A2Lesson.screenNow(app))",
                      file: file, line: line)
        for (index, keyPoint) in lesson.keyPoints.enumerated() {
            let card = A2Lesson.element(app, "lesson.recap.key_point.\(index + 1)")
            XCTAssertTrue(card.exists, "\(name): no key point card \(index + 1)", file: file, line: line)
            XCTAssertTrue(card.label.contains(keyPoint), "\(name) key point \(index + 1): '\(card.label)' is not '\(keyPoint)'", file: file, line: line)
        }
        XCTAssertFalse(A2Lesson.element(app, "lesson.recap.key_point.\(lesson.keyPoints.count + 1)").exists, "\(name): one card too many",
                       file: file, line: line)
        PackPlay.shot(test, "\(shots)-03-recap1")

        // Page 2: exactly the words of `word_list`, the objective, the myth card by the app's rule.
        A2Lesson.tap(app, "lesson.recap.next", file: file, line: line)
        let objective = A2Lesson.element(app, "lesson.recap.objective")
        XCTAssertTrue(objective.waitForExistence(timeout: 5), "\(name) Tổng kết page 2; \(A2Lesson.screenNow(app))", file: file, line: line)
        let shown = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.recap.word.'"))
            .allElementsBoundByIndex.map(\.identifier)
        XCTAssertEqual(Set(shown), Set(lesson.words.map { "lesson.recap.word.\($0)" }), "\(name): the words on Tổng kết", file: file, line: line)
        XCTAssertTrue(objective.label.contains(lesson.objective), "\(name) objective: '\(objective.label)'", file: file, line: line)
        let myth = A2Lesson.element(app, "lesson.recap.myth")
        if let claim = mythItem(lesson) {
            let shownClaim = A2Lesson.element(app, "lesson.recap.claim")
            if myth.exists && shownClaim.exists {
                XCTAssertTrue(shownClaim.label.contains(claim.prompt), "\(name) myth claim: '\(shownClaim.label)' is not '\(claim.prompt)'",
                              file: file, line: line)
            } else {
                XCTFail("\(name): the myth card of \(claim.key) (claim '\(claim.prompt)')", file: file, line: line)
            }
        } else {
            XCTAssertFalse(myth.exists, "\(name): no myth card", file: file, line: line)
        }
        PackPlay.shot(test, "\(shots)-04-recap2")

        // Thưởng.
        A2Lesson.tap(app, "lesson.recap.to_reward", file: file, line: line)
        XCTAssertTrue(A2Lesson.element(app, "lesson.reward.title").waitForExistence(timeout: 15), "\(name) Thưởng; \(A2Lesson.screenNow(app))",
                      file: file, line: line)
        PackPlay.shot(test, "\(shots)-05-reward")
    }
}
