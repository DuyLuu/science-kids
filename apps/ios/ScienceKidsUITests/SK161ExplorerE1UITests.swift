import XCTest

/// SK-161 lô E1 (ios-dev 10/12) on the built pack the app embeds (`content/.build/pack`): Explorer
/// #1 *Naming and grouping animals* (`naming-and-grouping-animals`, slug `goi-ten-va-nhom-dong-vat`,
/// 8 lessons), #2 *Living things and where they live* (`living-things-and-where-they-live`,
/// `sinh-vat-song-o-dau`, 7) and #3 *Introduction to food chains* (`introduction-to-food-chains`,
/// `chuoi-thuc-an`, 4) reviewed to the K1–K16 rubric at the Explorer threshold.
///
/// - `testE1PackRebuiltForSK161`: no app; a few marks of the new content in the pack (gn/01
///   "Animals in the yard" and `chick`, no `farm_animal`; gn/02 q5 `q5_rabbit`; gn/06 words
///   herbivore and carnivore only, no "omnivore" in any English line, q5 "An egret eats plants and
///   meat."; gn/07 "Crabs", no `arthropod`; sv/01 q3, q5 `stone`; sv/02 q5 "A vine moves faster
///   than a snail." false; sv/07 q6 right answer
///   `q6_butterfly`; ct/01 q1 `q1_dog`, q3 `q3_hen`; ct/03 q1 buffalo, hen, rice; ct/04 q3 "A bird
///   eats rice, like a mouse." true, q5 rice → mouse → owl). Fails with "(pack not rebuilt after
///   SK-161?)" when the pack is the one before, instead of a strange failure in a lesson.
/// - `testAnimalsLesson6BasketsToReward`: gn/06 *What animals eat* (the one lesson rebuilt:
///   `omnivore` left the words, Học, q5 and q6) from Khởi động to Thưởng, all right on the first
///   try: Học page by page, the baskets one at a time, the quiz, Tổng kết read against the pack
///   (one card per key point with its words, exactly the words of `word_list`, the objective, no
///   myth card), Thưởng. Shots `sk161-a6-*`.
/// - `testEveryE1LessonOpensItsPlay`: the 19 lessons opened right at Chơi (`-SKOpenAtPlay`): a
///   basket open (one at a time) or the Explorer board with its first card. Shots
///   `sk161-play-gn1…8`, `-sv1…7`, `-ct1…4`.
///
/// Other UI tests on these lessons read keys, words and answers from the pack and needed no
/// change: `SK084ExplorerHintUITests` (gn/01), `SK071RealLessonUITests`, `SK071OneBasketUITests`
/// (gn/01, gn/02, gn/05), `SK054ChoiceVoiceOverUITests` (gn/01 w1), `BasketFlyUITests` (sv/03),
/// `SK047FlowUITests.testExplorerRecapWithAndWithoutMythCard` (gn/08, gn/06),
/// `SK116ArrangeLabelsUITests.testEveryExplorerBoard` with `SK116_TOPICS` (gn/02, 04, 05, 07,
/// ct/03). Muted (`SKApp.make()`), Reduce Motion. Run once on iPhone 16.
@MainActor
final class SK161ExplorerE1UITests: XCTestCase {
    static let animalsKey = "naming-and-grouping-animals"
    static let habitatsKey = "living-things-and-where-they-live"
    static let foodChainsKey = "introduction-to-food-chains"
    /// (syllabus key, lesson count, shot tag) of the three topics, in syllabus order.
    static let topics: [(String, Int, String)] = [(animalsKey, 8, "gn"), (habitatsKey, 7, "sv"), (foodChainsKey, 4, "ct")]

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    // MARK: The pack

    func testE1PackRebuiltForSK161() throws {
        continueAfterFailure = true
        let rebuilt = "(pack not rebuilt after SK-161?)"
        for (key, count, _) in Self.topics {
            XCTAssertEqual(pack.lessons(ofTopic: key).map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
        }

        // gn/01: the yard group renamed; `farm_animal` left the words for `chick`.
        let pets = try lesson(Self.animalsKey, 1)
        let petGroups = groupLabels(pets)
        XCTAssertTrue(petGroups.contains("Animals in the yard"), "gn/01 Học: 'Animals in the yard' \(rebuilt), got \(petGroups)")
        XCTAssertFalse(petGroups.contains("Farm animals"), "gn/01 Học: 'Farm animals' left \(rebuilt), got \(petGroups)")
        XCTAssertTrue(vocabKeys(pets).contains("chick"), "gn/01 words: `chick` \(rebuilt), got \(vocabKeys(pets))")
        XCTAssertFalse(vocabKeys(pets).contains("farm_animal"), "gn/01 words: `farm_animal` left \(rebuilt), got \(vocabKeys(pets))")

        // gn/02 q5 (version 2): "fur" is the rabbit now, not the bat.
        let mammals = try lesson(Self.animalsKey, 2)
        let furQ = try XCTUnwrap(mammals.item("q5"), "gn/02: q5")
        XCTAssertEqual(furQ.rightKeys, ["q5_rabbit"], "gn/02 q5: right answer `q5_rabbit` \(rebuilt)")
        XCTAssertFalse(furQ.optionKeys.contains("q5_bat"), "gn/02 q5: `q5_bat` left \(rebuilt), got \(furQ.optionKeys)")

        // gn/06 (rebuilt): two words, no "omnivore" anywhere the child hears or reads in English.
        let food = try lesson(Self.animalsKey, 6)
        XCTAssertEqual(food.words, ["herbivore", "carnivore"], "gn/06 word_list \(rebuilt)")
        XCTAssertFalse(vocabKeys(food).contains("omnivore"), "gn/06 words: `omnivore` left \(rebuilt), got \(vocabKeys(food))")
        let omnivore = englishLines(food.raw).filter { $0.localizedCaseInsensitiveContains("omnivore") }
        XCTAssertEqual(omnivore, [], "gn/06: no English line says omnivore \(rebuilt)")
        XCTAssertTrue(groupLabels(food).contains("Eat both"), "gn/06 Học: the group 'Eat both' stays, got \(groupLabels(food))")
        let egret = try XCTUnwrap(food.item("q5"), "gn/06: q5")
        XCTAssertEqual(egret.format, "true_false", "gn/06 q5 is true_false")
        XCTAssertEqual(egret.prompt, "An egret eats plants and meat.", "gn/06 q5 \(rebuilt)")
        XCTAssertFalse(egret.isTrue, "gn/06 q5 is false")

        // gn/07: "Crabs and shrimps" is "Crabs"; `arthropod` left the words.
        let insects = try lesson(Self.animalsKey, 7)
        let insectGroups = groupLabels(insects)
        XCTAssertTrue(insectGroups.contains("Crabs"), "gn/07 Học: 'Crabs' \(rebuilt), got \(insectGroups)")
        XCTAssertFalse(insectGroups.contains("Crabs and shrimps"), "gn/07 Học: 'Crabs and shrimps' left \(rebuilt)")
        XCTAssertFalse(vocabKeys(insects).contains("arthropod"), "gn/07 words: `arthropod` left \(rebuilt), got \(vocabKeys(insects))")
        let arthropod = englishLines(insects.raw).filter { $0.localizedCaseInsensitiveContains("arthropod") }
        XCTAssertEqual(arthropod, [], "gn/07: no English line says arthropod \(rebuilt)")

        // sv/01 q3, q5 (version 2): the ball became a stone.
        let living = try lesson(Self.habitatsKey, 1)
        for (key, stone, ball) in [("q3", "q3_stone", "q3_ball"), ("q5", "q5_stone", "q5_ball")] {
            let item = try XCTUnwrap(living.item(key), "sv/01: \(key)")
            XCTAssertTrue(item.optionKeys.contains(stone), "sv/01 \(key): `\(stone)` \(rebuilt), got \(item.optionKeys)")
            XCTAssertFalse(item.optionKeys.contains(ball), "sv/01 \(key): `\(ball)` left \(rebuilt)")
        }

        // sv/02 q5 (version 2, N1 after tester vòng 3): "a vine", not "a plant"; false.
        let moving = try lesson(Self.habitatsKey, 2)
        let vine = try XCTUnwrap(moving.item("q5"), "sv/02: q5")
        XCTAssertEqual(vine.format, "true_false", "sv/02 q5 is true_false")
        XCTAssertEqual(vine.prompt, "A vine moves faster than a snail.", "sv/02 q5 \(rebuilt)")
        XCTAssertFalse(vine.isTrue, "sv/02 q5 is false")

        // sv/07 q6 (version 2, T vòng 3): the butterfly likes the sun, not the lizard.
        let protect = try lesson(Self.habitatsKey, 7)
        let sun = try XCTUnwrap(protect.item("q6"), "sv/07: q6")
        XCTAssertEqual(sun.rightKeys, ["q6_butterfly"], "sv/07 q6: right answer `q6_butterfly` \(rebuilt)")
        XCTAssertFalse(sun.optionKeys.contains("q6_lizard"), "sv/07 q6: `q6_lizard` left \(rebuilt), got \(sun.optionKeys)")

        // ct/01 q1, q3 (version 2): the dog and the zebra, the hen the right answer of q3.
        let hunting = try lesson(Self.foodChainsKey, 1)
        let graze = try XCTUnwrap(hunting.item("q1"), "ct/01: q1")
        XCTAssertTrue(graze.optionKeys.contains("q1_dog"), "ct/01 q1: `q1_dog` \(rebuilt), got \(graze.optionKeys)")
        XCTAssertFalse(graze.optionKeys.contains("q1_goldfish"), "ct/01 q1: `q1_goldfish` left \(rebuilt)")
        let fed = try XCTUnwrap(hunting.item("q3"), "ct/01: q3")
        XCTAssertEqual(fed.rightKeys, ["q3_hen"], "ct/01 q3: right answer `q3_hen` \(rebuilt), got \(fed.optionKeys)")

        // ct/03 q1 (version 2): buffalo, hen, rice.
        let roles = try lesson(Self.foodChainsKey, 3)
        let start = try XCTUnwrap(roles.item("q1"), "ct/03: q1")
        XCTAssertEqual(Set(start.optionKeys), ["q1_buffalo", "q1_hen", "q1_rice"], "ct/03 q1 options \(rebuilt)")
        XCTAssertEqual(start.rightKeys, ["q1_rice"], "ct/03 q1: right answer rice")

        // ct/04 q3 (version 2): "a bird", true; q5 (version 2): rice → mouse → owl.
        let compare = try lesson(Self.foodChainsKey, 4)
        let bird = try XCTUnwrap(compare.item("q3"), "ct/04: q3")
        XCTAssertEqual(bird.format, "true_false", "ct/04 q3 is true_false")
        XCTAssertEqual(bird.prompt, "A bird eats rice, like a mouse.", "ct/04 q3 \(rebuilt)")
        XCTAssertTrue(bird.isTrue, "ct/04 q3 is true")
        let chain = try XCTUnwrap(compare.item("q5"), "ct/04: q5")
        XCTAssertEqual(chain.format, "order_sequence", "ct/04 q5 is order_sequence")
        XCTAssertEqual(chain.answerOrder, ["q5_rice", "q5_mouse", "q5_owl"], "ct/04 q5 order \(rebuilt)")
    }

    // MARK: One lesson to Thưởng

    func testAnimalsLesson6BasketsToReward() throws {
        let lesson = try lesson(Self.animalsKey, 6)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "gn/06 plays baskets")
        XCTAssertFalse(lesson.sortCards.isEmpty, "gn/06: cards in the baskets")
        XCTAssertEqual(lesson.words, ["herbivore", "carnivore"], "gn/06 word_list (pack not rebuilt after SK-161?)")
        let app = PackPlay.launch(openLesson: lesson.id)
        defer { app.terminate() }

        // Khởi động: every question right, then the arrow.
        for item in lesson.warmup {
            answerRight(item, in: app)
            next(app)
        }

        // Học: the picture book, page by page, to Chơi.
        XCTAssertTrue(A2Lesson.element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học; \(A2Lesson.screenNow(app))")
        PackPlay.shot(self, "sk161-a6-00-learn1")
        A2Lesson.learn(app)

        // Chơi: one basket at a time, every card in, the arrow.
        let groups = Set(lesson.sortCards.map(\.group))
        XCTAssertTrue(waitAnyBasket(app, groups), "a basket of \(groups.sorted()); \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk161-a6-01-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)

        // Quiz: every question right on the first try.
        waitQuiz(app, lesson.slug)
        for (index, item) in lesson.quiz.enumerated() {
            answerRight(item, in: app)
            if item.key == "q5" || item.key == "q6" { PackPlay.shot(self, "sk161-a6-02-quiz-q\(index + 1)") }
            next(app)
        }

        // Tổng kết page 1: one card per key point, its words the pack's (Song ngữ: English).
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(A2Lesson.screenNow(app))")
        for (index, keyPoint) in lesson.keyPoints.enumerated() {
            let card = A2Lesson.element(app, "lesson.recap.key_point.\(index + 1)")
            XCTAssertTrue(card.exists, "gn/06: no key point card \(index + 1)")
            XCTAssertTrue(card.label.contains(keyPoint), "gn/06 key point \(index + 1): '\(card.label)' is not '\(keyPoint)'")
        }
        XCTAssertFalse(A2Lesson.element(app, "lesson.recap.key_point.\(lesson.keyPoints.count + 1)").exists, "one card too many")
        PackPlay.shot(self, "sk161-a6-03-recap1")

        // Page 2: exactly the words of `word_list` (no omnivore), the objective, no myth card.
        A2Lesson.tap(app, "lesson.recap.next")
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.objective").waitForExistence(timeout: 5), "Tổng kết page 2; \(A2Lesson.screenNow(app))")
        let shown = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.recap.word.'"))
            .allElementsBoundByIndex.map(\.identifier)
        XCTAssertEqual(Set(shown), Set(lesson.words.map { "lesson.recap.word.\($0)" }), "gn/06: the words on Tổng kết")
        XCTAssertFalse(shown.contains("lesson.recap.word.omnivore"), "gn/06: omnivore left the words")
        XCTAssertTrue(A2Lesson.element(app, "lesson.recap.objective").label.contains(lesson.objective),
                      "gn/06 objective: '\(A2Lesson.element(app, "lesson.recap.objective").label)'")
        XCTAssertFalse(A2Lesson.element(app, "lesson.recap.myth").exists, "gn/06 (q6 single choice): no myth card")
        PackPlay.shot(self, "sk161-a6-04-recap2")

        // Thưởng.
        A2Lesson.tap(app, "lesson.recap.to_reward")
        XCTAssertTrue(A2Lesson.element(app, "lesson.reward.title").waitForExistence(timeout: 15), "Thưởng; \(A2Lesson.screenNow(app))")
        PackPlay.shot(self, "sk161-a6-05-reward")
    }

    // MARK: Every Chơi

    func testEveryE1LessonOpensItsPlay() throws {
        continueAfterFailure = true
        var seen = 0
        for (key, count, tag) in Self.topics {
            let lessons = pack.lessons(ofTopic: key)
            XCTAssertEqual(lessons.map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
            for (number, lesson) in lessons {
                let name = "\(key)/\(number) \(lesson.slug)"
                if XCTContext.runActivity(named: name, block: { _ in openPlay(lesson, name: name, shot: "sk161-play-\(tag)\(number)") }) {
                    seen += 1
                }
            }
        }
        XCTAssertEqual(seen, 19, "19 lessons opened at Chơi")
    }

    // MARK: Helpers

    /// One lesson opened right at Chơi: a basket open (Explorer: one at a time) or the Explorer
    /// board (one place at a time, no check button) with its first card. False when neither shows.
    private func openPlay(_ lesson: Pack.Lesson, name: String, shot: String) -> Bool {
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
        PackPlay.shot(self, shot)
        return true
    }

    /// One of the baskets `groups` shows (one basket at a time opens the first of the content's).
    private func waitAnyBasket(_ app: XCUIApplication, _ groups: Set<String>, timeout: TimeInterval = 20) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        repeat {
            if groups.contains(where: { app.buttons["lesson.sort.basket.\($0)"].exists }) { return true }
            usleep(250_000)
        } while Date() < deadline
        return false
    }

    /// One Explorer question right on the first try (the content's answer; the screen shuffles).
    private func answerRight(_ item: Pack.Item, in app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        switch item.format {
        case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 20, file: file, line: line)
        case "order_sequence":
            for key in item.answerOrder { A2Lesson.tap(app, "lesson.order.card.\(key)", timeout: 20, file: file, line: line) }
        default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys.first ?? "")", timeout: 20, file: file, line: line)
        }
    }

    /// The Explorer arrow once the question is done (after the right answer's name is said).
    private func next(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        A2Lesson.tap(app, "lesson.explorer.next", timeout: 15, file: file, line: line)
    }

    /// The Explorer quiz has no printed prompt: an answer button shows and the Khởi động tag is gone.
    private func waitQuiz(_ app: XCUIApplication, _ slug: String, file: StaticString = #filePath, line: UInt = #line) {
        let answer = app.buttons.matching(NSPredicate(format:
            "identifier BEGINSWITH 'lesson.choice.' OR identifier BEGINSWITH 'lesson.tf.' OR identifier BEGINSWITH 'lesson.order.card.'")).firstMatch
        XCTAssertTrue(answer.waitForExistence(timeout: 10) && !A2Lesson.element(app, "lesson.warmup.tag").exists,
                      "\(slug): the quiz did not open; \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    private func play(_ lesson: Pack.Lesson) -> [String: Any] { lesson.raw["play"] as? [String: Any] ?? [:] }

    /// The EN labels of the Học groups (`explore_groups`).
    private func groupLabels(_ lesson: Pack.Lesson) -> [String] {
        let explore = lesson.learn.first { $0["type"] as? String == "explore_groups" }
        return (explore?["groups"] as? [[String: Any]] ?? []).compactMap { ($0["label"] as? [String: Any])?["en"] as? String }
    }

    private func vocabKeys(_ lesson: Pack.Lesson) -> [String] {
        (lesson.raw["vocab"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
    }

    /// Every English line of a lesson (`{"en": …}` anywhere in it).
    private func englishLines(_ value: Any) -> [String] {
        if let object = value as? [String: Any] {
            let own = (object["en"] as? String).map { [$0] } ?? []
            return own + object.values.flatMap { englishLines($0) }
        }
        if let array = value as? [Any] { return array.flatMap { englishLines($0) } }
        return []
    }

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }
}
