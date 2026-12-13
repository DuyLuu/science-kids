import XCTest

/// SK-071 criterion "Chơi trọn ít nhất 1 bài mỗi chủ đề trên iPhone 16" and SK-079 criterion
/// "Bước B" on the built pack the app embeds (`content/.build/pack`, 29/11 `63dac8bca3f4`):
///
/// - Explorer: one lesson of each of the 10 syllabus topics (lesson 2 when it has baskets, else
///   the first lesson that has them), Khởi động → Học → every card into its basket, one basket at a
///   time as the manifest's `explorer.play_mode` says (no `-SKPlayMode`) → the arrow → the quiz;
///   the attempt counts Chơi as played (`lesson.play.completed`, debug probe).
/// - Discoverer: `nao-bo-va-giac-quan/01` (`nao-dieu-khien-co-the`), every basket at once, played
///   to Thưởng all right on the first try: XP = quiz × `xp_per_correct` + `xp_lesson_complete` +
///   `xp_game_complete` once (values from the manifest's rules, which the app uses).
/// - The Discoverer baskets' own hint lines (`lesson.play.hint.first.sort_discoverer`, then
///   `….again.sort_discoverer` after three big views closed without a card sorted), words from the
///   string catalog.
///
/// Lessons, cards and baskets are read from the pack, never copied here. Pictures missing from the
/// pack (29/11: 186 basket pictures, 13 card pictures, the "Dùng lại hình" brief) are not a
/// failure: the shots show how the screen draws them. Shots go to the test's attachments and, when
/// `SK_PACK_SHOT_DIR` is set (`TEST_RUNNER_SK_PACK_SHOT_DIR`), to that folder.
@MainActor
final class SK071PackPlayThroughUITests: XCTestCase {
    private var pack: Pack!

    override func setUp() async throws {
        pack = try Pack.load()
    }

    /// The Explorer lesson played for each topic: number 2 when it has baskets, else the first
    /// lesson with baskets (nil: the topic has none).
    private func explorerLessons() throws -> [(topic: String, number: Int, lesson: Pack.Lesson?)] {
        try pack.syllabusTopics("explorer").map { topic in
            let lessons = pack.lessons(ofTopic: topic.key)
            let pick = lessons.first { $0.number == 2 && !$0.lesson.sortCards.isEmpty }
                ?? lessons.first { !$0.lesson.sortCards.isEmpty }
            return (topic.key, pick?.number ?? 0, pick?.lesson)
        }
    }

    // MARK: - Explorer, one lesson per topic

    func testOneExplorerLessonPerTopicPlaysThrough() throws {
        continueAfterFailure = true
        let picks = try explorerLessons()
        XCTAssertEqual(picks.count, 10, "10 Explorer topics in the syllabus")
        print("SK-071 pack play-through, Explorer: " + picks.map { "\($0.topic)/\(String(format: "%02d", $0.number)) \($0.lesson?.slug ?? "<no baskets>")" }.joined(separator: " · "))
        var played: [String] = []
        for (index, pick) in picks.enumerated() {
            guard let lesson = pick.lesson else {
                XCTFail("\(pick.topic): no lesson with baskets in the pack")
                continue
            }
            let ok = XCTContext.runActivity(named: "\(pick.topic)/\(pick.number) \(lesson.slug)") { _ in
                playExplorer(lesson, shotName: String(format: "pack-e%02d-%@", index + 1, lesson.slug))
            }
            if ok { played.append("\(pick.topic)/\(String(format: "%02d", pick.number)) \(lesson.slug)") }
        }
        print("SK-071 pack play-through, Explorer played to the quiz (\(played.count)/\(picks.count)): \(played.joined(separator: " · "))")
        XCTAssertEqual(played.count, picks.count, "every topic played through")
    }

    /// One Explorer lesson: Khởi động right, Học, the baskets one at a time, the arrow, the quiz.
    /// Returns whether it reached the quiz with Chơi counted.
    private func playExplorer(_ lesson: Pack.Lesson, shotName: String) -> Bool {
        let app = launch(openLesson: lesson.id, hint: false)
        defer { app.terminate() }
        let failuresBefore = testRun?.failureCount ?? 0
        warmup(lesson, in: app, discoverer: false)
        A2Lesson.learn(app)
        let first = lesson.sortCards[0].group
        guard element(app, "lesson.sort.basket.\(first)").waitForExistence(timeout: 10) else {
            XCTFail("\(lesson.slug): the baskets did not open; \(A2Lesson.screenNow(app))")
            return false
        }
        usleep(PlayDrag.settle)
        XCTAssertTrue(element(app, "lesson.play.sort.stage").exists,
                      "\(lesson.slug): one basket at a time from the manifest's play_mode (stage probe)")
        XCTAssertEqual(completed(app), "false", "\(lesson.slug): Chơi not counted before it is played")
        shot("\(shotName)-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        let answer = app.buttons.matching(NSPredicate(format:
            "identifier BEGINSWITH 'lesson.choice.' OR identifier BEGINSWITH 'lesson.tf.' OR identifier BEGINSWITH 'lesson.order.card.'")).firstMatch
        XCTAssertTrue(answer.waitForExistence(timeout: 10) && !element(app, "lesson.warmup.tag").exists,
                      "\(lesson.slug): the quiz did not open; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(completed(app), "true", "\(lesson.slug): playCompleted after the arrow")
        shot("\(shotName)-quiz")
        return (testRun?.failureCount ?? 0) == failuresBefore
    }

    // MARK: - Discoverer, real baskets

    /// `nao-bo-va-giac-quan/01` to Thưởng: the XP chip, every card in, the quiz all right, the XP
    /// with `xp_game_complete` once.
    func testDiscovererRealBasketsToReward() throws {
        continueAfterFailure = false
        let lesson = try pack.lesson("nao-dieu-khien-co-the")
        XCTAssertEqual(try pack.number(of: lesson), 1, "nao-bo-va-giac-quan/01")
        XCTAssertFalse(lesson.sortCards.isEmpty, "the lesson has baskets: rebuild the pack")
        let rules = try Self.discovererRules()
        let app = launch(openLesson: lesson.id, hint: false)
        warmup(lesson, in: app, discoverer: true)
        A2Lesson.learn(app)
        let groups = Set(lesson.sortCards.map(\.group))
        for group in groups {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "every basket open at once (Discoverer): \(group); \(A2Lesson.screenNow(app))")
        }
        XCTAssertFalse(element(app, "lesson.play.sort.stage").exists, "Discoverer is not one basket at a time")
        let chip = element(app, "lesson.play.xp")
        XCTAssertTrue(chip.exists, "the XP chip")
        XCTAssertTrue(chip.label.contains("\(rules.gameComplete) XP"), "chip: \(chip.label)")
        XCTAssertEqual(completed(app), "false")
        usleep(PlayDrag.settle)
        shot("pack-d01-nao-dieu-khien-co-the-baskets")

        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        A2Lesson.waitQuiz(app)
        XCTAssertEqual(completed(app), "true", "playCompleted after the arrow")
        for item in lesson.quiz {
            answerRight(item, in: app)
            A2Lesson.next(app)
        }
        A2Lesson.throughRecap(app)
        let expected = lesson.quiz.count * rules.perCorrect + rules.lessonComplete + rules.gameComplete
        let xp = element(app, "lesson.reward.xp").label
        print("SK-079 nao-dieu-khien-co-the reward: xp '\(xp)', expected +\(expected) (\(lesson.quiz.count) × \(rules.perCorrect) + \(rules.lessonComplete) + game \(rules.gameComplete) once)")
        XCTAssertTrue(xp.hasPrefix("+\(expected)"), "XP with xp_game_complete once: '\(xp)', expected +\(expected)")
        XCTAssertFalse(xp.hasPrefix("+\(expected + rules.gameComplete)"), "xp_game_complete counted twice: '\(xp)'")
        shot("pack-d02-nao-dieu-khien-co-the-reward")
    }

    // MARK: - SK-091, the voice hangs

    /// SK-091: every clip start hangs 10 s (`-SKHangAudio YES`, silent). `nao-bo-va-giac-quan/01`
    /// with Học's listen gate on (no `-SKLearnGateOff`): each page's arrow opens on its own soon
    /// after the page shows (the hung voice is skipped), taps keep working, and the lesson reaches
    /// Thưởng. The probe says the audio is stuck and nothing was heard.
    func testDiscovererLessonToRewardWithHangingAudio() throws {
        continueAfterFailure = false
        let lesson = try pack.lesson("nao-dieu-khien-co-the")
        let app = launch(openLesson: lesson.id, hint: false, gateOff: false, extra: ["-SKHangAudio", "YES", "-SKAudioProbe", "YES"])
        warmup(lesson, in: app, discoverer: true)

        XCTAssertTrue(element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))")
        var pages = 0
        var slowest: TimeInterval = 0
        while !element(app, "lesson.play.message").exists, pages < 12 {
            let arrow = app.buttons["lesson.explorer.next"].firstMatch
            XCTAssertTrue(arrow.waitForExistence(timeout: 5), "Học's arrow; \(A2Lesson.screenNow(app))")
            // Held, the arrow's value reads "listening"; open, it is empty.
            let shown = Date()
            while !((arrow.value as? String) ?? "").isEmpty, Date().timeIntervalSince(shown) < 5 {
                usleep(50_000)
            }
            let waited = Date().timeIntervalSince(shown)
            slowest = max(slowest, waited)
            XCTAssertTrue(((arrow.value as? String) ?? "").isEmpty, "page \(pages + 1): the arrow is still held after \(waited) s")
            if pages == 0 { shot("sk091-hang-learn-open") }
            arrow.tap()
            pages += 1
            _ = element(app, "lesson.play.message").waitForExistence(timeout: 1)
        }
        print("SK-091 hanging audio: Học \(pages) page(s), slowest arrow \(String(format: "%.2f", slowest)) s after the page showed (UI polling included)")
        XCTAssertTrue(element(app, "lesson.play.message").waitForExistence(timeout: 5), "Chơi; \(A2Lesson.screenNow(app))")
        XCTAssertLessThan(slowest, 2.5, "an arrow waited for the hung voice")

        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        A2Lesson.waitQuiz(app)
        for item in lesson.quiz {
            answerRight(item, in: app)
            A2Lesson.next(app)
        }
        A2Lesson.throughRecap(app)
        XCTAssertTrue(element(app, "lesson.reward.title").exists, "Thưởng")
        shot("sk091-hang-reward")

        let probe = element(app, "debug.audio")
        XCTAssertTrue(probe.waitForExistence(timeout: 5), "audio probe")
        let value = probe.value as? String ?? ""
        // `stuck` drops back to false once the hung start answers (10 s), long before Thưởng,
        // so check what stays: every clip was skipped, none sounded.
        XCTAssertFalse(value.contains("\"failed\":[]"), "the hung clips were skipped: \(value.suffix(400))")
        XCTAssertTrue(value.contains("\"heard\":[]"), "nothing sounded: \(value.suffix(400))")
        app.terminate()
    }

    /// The Discoverer baskets say their own hint: the first time Chơi opens, `first.sort_discoverer`
    /// (never the Explorer one-basket line); after three big views closed with no card sorted,
    /// `again.sort_discoverer`.
    func testDiscovererBasketsHintLines() throws {
        try discovererHintLines(mode: "bilingual", shots: ("pack-d03-hint-first", "pack-d04-hint-again"))
    }

    /// SK-079 (designer 29/11 §2.5, PM 29/11 trưa): the two hint lines print whole in English and
    /// in Tiếng Việt too (one language, up to five lines in the 118 row).
    func testDiscovererBasketsHintLinesOneLanguage() throws {
        try discovererHintLines(mode: "en_first", shots: ("pack-d03-hint-first-en", "pack-d04-hint-again-en"))
        try discovererHintLines(mode: "vi_first", shots: ("pack-d03-hint-first-vi", "pack-d04-hint-again-vi"))
    }

    /// `mode`: the test profile's language (`-SKTestProfile`). In "Cả hai" the hint prints its EN
    /// sentence only (the voice still reads EN then VI); every mode prints the whole sentence at
    /// its full size (probe `lesson.play.hint.first`: `whole`, no second line).
    private func discovererHintLines(mode: String, shots: (first: String, again: String)) throws {
        continueAfterFailure = false
        let lesson = try pack.lesson("nao-dieu-khien-co-the")
        let catalog = try StringCatalog.load()
        let first = catalog.value(of: "lesson.play.hint.first.sort_discoverer")
        let again = catalog.value(of: "lesson.play.hint.again.sort_discoverer")
        let explorerFirst = catalog.value(of: "lesson.play.hint.first.sort")
        XCTAssertFalse(first.en.isEmpty || first.vi.isEmpty || again.en.isEmpty || again.vi.isEmpty, "both keys in the catalog")
        let app = launch(openLesson: lesson.id, hint: true, mode: mode)
        warmup(lesson, in: app, discoverer: true)
        XCTAssertTrue(element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))")
        var turns = 0
        while !element(app, "lesson.play.hint").exists, !element(app, "lesson.play.message").exists, turns < 12 {
            A2Lesson.tap(app, "lesson.explorer.next")
            turns += 1
            _ = element(app, "lesson.play.hint").waitForExistence(timeout: 1)
        }
        let printed = { (line: (en: String, vi: String)) in mode == "vi_first" ? line.vi : line.en }
        let bubble = element(app, "lesson.play.hint")
        XCTAssertTrue(bubble.waitForExistence(timeout: 5), "the first-time hint; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(bubble.label, printed(first), "first.sort_discoverer, one language (\(mode))")
        XCTAssertFalse(bubble.label.contains(explorerFirst.en) || bubble.label.contains(explorerFirst.vi), "not the Explorer line: \(bubble.label)")
        assertWholeOneLine(app, mode: mode)
        shot(shots.first)

        // Three big views closed, no card sorted: the reminder.
        let card = lesson.sortCards[0].key
        for _ in 0..<3 {
            app.buttons["lesson.shelf.\(card)"].firstMatch.tap()
            XCTAssertTrue(element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "\(card) opens big")
            app.buttons["lesson.play.zoom.close"].firstMatch.tap()
            XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
            usleep(PlayDrag.settle)
        }
        let reminder = element(app, "lesson.play.hint")
        XCTAssertTrue(reminder.waitForExistence(timeout: 3), "the reminder after three big views; \(A2Lesson.screenNow(app))")
        XCTAssertEqual(reminder.label, printed(again), "again.sort_discoverer, one language (\(mode))")
        assertWholeOneLine(app, mode: mode)
        shot(shots.again)
        app.terminate()
    }

    /// The hint bubble's probe: the whole sentence at full size, no second-language line.
    private func assertWholeOneLine(_ app: XCUIApplication, mode: String) {
        let probe = element(app, "lesson.play.hint.first")
        XCTAssertTrue(probe.waitForExistence(timeout: 3), "the bubble's line probe (-SKPlayProbe)")
        let value = probe.value as? String ?? ""
        XCTAssertTrue(value.hasPrefix("whole"), "the hint prints whole (\(mode)): \(value)")
        XCTAssertTrue(value.contains("second=false"), "no second-language line on a hint (\(mode)): \(value)")
    }

    // MARK: - Flow

    /// English interface, Song ngữ test profile, fresh, no server, Reduce Motion; `hint` keeps the
    /// first-time Chơi hint (no `-SKNoPlayHint`).
    /// `gateOff: false` keeps Học's listen gate (SK-070); `extra` goes last (SK-091: `-SKHangAudio YES`).
    private func launch(openLesson: String, hint: Bool, mode: String = "YES", gateOff: Bool = true, extra: [String] = []) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", mode, "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", openLesson]
            + (hint ? [] : PlayDrag.noHint) + (gateOff ? LearnGate.off : []) + PlayDrag.probe + extra
        app.launch()
        return app
    }

    /// Khởi động, every question right on the first try.
    private func warmup(_ lesson: Pack.Lesson, in app: XCUIApplication, discoverer: Bool) {
        for item in lesson.warmup {
            switch item.format {
            case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 20)
            case "single_choice": A2Lesson.tap(app, "lesson.choice.\(item.rightKeys[0])", timeout: 20)
            default:
                answerRight(item, in: app)
            }
            A2Lesson.tap(app, discoverer ? "lesson.result.next" : "lesson.explorer.next", timeout: 10)
        }
    }

    /// One Discoverer question right on the first try (the content's order; the screen shuffles).
    private func answerRight(_ item: Pack.Item, in app: XCUIApplication) {
        switch item.format {
        case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 10)
        case "fill_blank_bank": for key in item.rightKeys { A2Lesson.tap(app, "lesson.bank.\(key)", timeout: 10) }
        case "order_sequence": for key in item.answerOrder { A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: 10) }
        case "picture_bar_chart": A2Lesson.tap(app, "lesson.bar.\(item.rightKeys[0])", timeout: 10)
        case "multi_choice":
            for key in item.rightKeys { A2Lesson.tap(app, "lesson.choice.\(key)", timeout: 10) }
            A2Lesson.tap(app, "lesson.check")
        default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys[0])", timeout: 10)
        }
        A2Lesson.waitResult(app, item.key)
    }

    /// The manifest's Discoverer XP rules (the app reads the pack's rules, not `content/rules.json`).
    private static func discovererRules(file: String = #filePath) throws -> (perCorrect: Int, lessonComplete: Int, gameComplete: Int) {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        let manifest = "content/.build/pack/catalog/v1/manifest.json"
        while dir.path != "/", !FileManager.default.fileExists(atPath: dir.appendingPathComponent(manifest).path) {
            dir.deleteLastPathComponent()
        }
        let data = try Data(contentsOf: dir.appendingPathComponent(manifest))
        let root = try XCTUnwrap(try JSONSerialization.jsonObject(with: data) as? [String: Any])
        let discoverer = try XCTUnwrap((root["rules"] as? [String: Any])?["discoverer"] as? [String: Any], "no discoverer rules in the manifest")
        return (try XCTUnwrap(discoverer["xp_per_correct"] as? Int), try XCTUnwrap(discoverer["xp_lesson_complete"] as? Int),
                try XCTUnwrap(discoverer["xp_game_complete"] as? Int))
    }

    // MARK: - Screen

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    /// `lesson.play.completed` (debug probe): "true" once the attempt counts Chơi as played.
    private func completed(_ app: XCUIApplication) -> String {
        let probe = element(app, "lesson.play.completed")
        return probe.exists ? probe.value as? String ?? "?" : "no probe"
    }

    private func shot(_ name: String) {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_PACK_SHOT_DIR"], !dir.isEmpty else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
