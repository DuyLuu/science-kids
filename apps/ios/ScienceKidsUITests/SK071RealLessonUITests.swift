import XCTest

/// SK-071 bước 1 on the real lesson `goi-ten-va-nhom-dong-vat/01` (`con-vat-nuoi-trong-nha`) of
/// the built pack (`content/.build/pack`, the pack the app embeds): baskets Walks · Flies · Swims,
/// cards dog, cat, parakeet, goldfish. Keys, words and right baskets are read from the pack, never
/// copied here. Criteria "Chơi trên iPhone 16", "Sai không vào giỏ", "Kéo" (SK-074 đợt 4 bước 7),
/// plus SK-078 (lessons without Chơi: `thoi-tiet-va-cac-mua/05` and `song-ho-va-vong-tuan-hoan-nuoc/01`
/// go Học → Quiz), the shots of two more basket lessons of the topic (picked from the pack:
/// SK-164), and the round-3 checks (topic #9 lesson 3 title, `thoi-tiet-va-cac-mua/02`).
///
/// SK-071 step 2: these are step 1's screen (every basket at once, the big view's small baskets),
/// pinned with `-SKPlayMode all_at_once` whatever the pack's rules say; one basket at a time is
/// `SK071OneBasketUITests`.
///
/// What a UI test cannot see is read from debug probes: `-SKAudioProbe YES` (`debug.audio`: every
/// clip started, `language:text`) for what the mascot says; `-SKPlayProbe YES`
/// (`lesson.play.sort.lit`: the lit basket; `lesson.play.sort.refused`: how many folded-corner
/// marks so far) for the lit basket and the SK-044 wrong mark.
@MainActor
final class SK071RealLessonUITests: XCTestCase {
    private var pack: Pack!
    private var lesson: Pack.Lesson!
    private var sort: Sort!

    /// The `sort_into_groups` block of a pack lesson.
    struct Sort {
        struct Words { let en: String; let vi: String }
        let groups: [(key: String, label: Words)]
        let items: [(key: String, group: String, label: Words, feedback: Words)]
        let start: Words
        let done: Words

        init(_ lesson: Pack.Lesson) throws {
            let play = try XCTUnwrap(lesson.raw["play"] as? [String: Any], "\(lesson.slug) has no play")
            XCTAssertEqual(play["type"] as? String, "sort_into_groups", "\(lesson.slug) is not baskets yet: rebuild the pack")
            func words(_ any: Any?) -> Words {
                let object = any as? [String: Any]
                return Words(en: object?["en"] as? String ?? "<none>", vi: object?["vi"] as? String ?? "<none>")
            }
            groups = (play["groups"] as? [[String: Any]] ?? []).map { ($0["key"] as? String ?? "", words($0["label"])) }
            items = (play["items"] as? [[String: Any]] ?? []).map {
                ($0["key"] as? String ?? "", $0["group"] as? String ?? "", words($0["label"]), words($0["feedback"]))
            }
            let messages = play["messages"] as? [String: Any]
            start = words(messages?["start"])
            done = words(messages?["done"])
        }

        func item(_ englishName: String) throws -> (key: String, group: String, label: Words, feedback: Words) {
            try XCTUnwrap(items.first { $0.label.en.lowercased() == englishName.lowercased() }, "no card \(englishName)")
        }

        func group(_ englishName: String) throws -> (key: String, label: Words) {
            try XCTUnwrap(groups.first { $0.label.en.lowercased() == englishName.lowercased() }, "no basket \(englishName)")
        }
    }

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
        lesson = try pack.lesson("con-vat-nuoi-trong-nha")
        sort = try Sort(lesson)
    }

    // MARK: - Criteria

    /// "Chơi trên iPhone 16": parakeet into Swims → back on the shelf, the mascot reads its
    /// feedback, the wrong mark; again → Flies lit; another card never wrong lifted → dark; the
    /// parakeet again → lit; an empty basket tapped → "Tap a picture first." heard; every card in
    /// → the praise and the arrow to the quiz.
    func testPlayOnRealLesson() throws {
        let parakeet = try sort.item("Parakeet"), cat = try sort.item("Cat"), dog = try sort.item("Dog"), fish = try sort.item("Goldfish")
        let swim = try sort.group("Swims"), fly = try sort.group("Flies")
        XCTAssertEqual(parakeet.group, fly.key)
        let app = try openPlay(reduceMotion: true)
        XCTAssertTrue(says(bubble(app), sort.start), "start: \(bubble(app))")
        XCTAssertFalse(element(app, "lesson.play.sort.lit").exists, "no basket lit at the start")
        shot(app, "sk071r-01-lesson1-start")

        // Wrong once (big view, small basket Swims).
        openZoom(app, parakeet.key)
        shot(app, "sk071r-02-lesson1-zoom")
        tapMini(app, swim.key)
        XCTAssertEqual(refusals(app), 1, "the wrong mark (SK-044) showed once")
        XCTAssertTrue(card(app, parakeet.key).exists, "a wrong card bounces back to the shelf")
        XCTAssertFalse(basket(app, swim.key).label.contains(parakeet.label.en), "never in the wrong basket: \(basket(app, swim.key).label)")
        XCTAssertTrue(says(bubble(app), parakeet.feedback), "the bubble prints the feedback: \(bubble(app))")
        waitHeard(app, parakeet.feedback, "the mascot reads the parakeet's feedback")
        XCTAssertFalse(element(app, "lesson.play.sort.lit").exists, "one wrong: nothing lit yet")
        shot(app, "sk071r-03-lesson1-wrong")

        // Wrong twice: Flies lit.
        openZoom(app, parakeet.key)
        tapMini(app, swim.key)
        XCTAssertEqual(refusals(app), 2)
        XCTAssertEqual(lit(app), fly.key, "second wrong: Flies lit")
        shot(app, "sk071r-04-lesson1-hint2-lit")

        // Another card, never wrong, lifted (opened big, closed): dark.
        openZoom(app, cat.key)
        closeZoom(app)
        XCTAssertNil(lit(app), "a card not hinted lifted: no basket lit")
        // The parakeet again: lit again.
        openZoom(app, parakeet.key)
        closeZoom(app)
        XCTAssertEqual(lit(app), fly.key, "the parakeet lifted again: Flies lit again")

        // An empty basket tapped with no card in hand: the reminder, printed and heard.
        let pickFirst = Sort.Words(en: "Tap a picture first.", vi: "Em chạm một hình trước nhé.")
        basket(app, swim.key).tap()
        XCTAssertTrue(says(bubble(app), pickFirst), "pick_first printed: \(bubble(app))")
        waitHeard(app, pickFirst, "the reminder is heard (ui-voice clip)")

        // Every card in its basket.
        for item in [parakeet, cat, dog, fish] {
            openZoom(app, item.key)
            tapMini(app, item.group)
            XCTAssertTrue(card(app, item.key).waitForNonExistence(timeout: 3), "\(item.label.en) is in its basket")
        }
        let arrow = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(arrow.waitForExistence(timeout: 5), "every card in: the arrow; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(says(bubble(app), sort.done), "the praise: \(bubble(app))")
        waitHeard(app, sort.done, "the praise is heard")
        shot(app, "sk071r-05-lesson1-done")
        arrow.tap()
        waitExplorerQuiz(app)
        shot(app, "sk071r-06-lesson1-quiz")
    }

    /// "Sai không vào giỏ": the cat tapped into Flies, then dragged onto Flies, never shows in
    /// it and comes back to the same shelf place; sorted into Walks, a tap on it in the basket
    /// only says names, and a drag from the basket takes nothing out; no "full" or "take it off"
    /// words and no remove button anywhere.
    func testWrongNeverGoesIn() throws {
        let cat = try sort.item("Cat"), fly = try sort.group("Flies"), walk = try sort.group("Walks")
        XCTAssertEqual(cat.group, walk.key)
        let app = try openPlay(reduceMotion: true)
        let home = card(app, cat.key).frame

        openZoom(app, cat.key)
        tapMini(app, fly.key, watchBasket: fly.key, forbidden: cat.label)
        XCTAssertTrue(card(app, cat.key).exists, "the cat stays on the shelf")
        XCTAssertEqual(card(app, cat.key).frame, home, "back in its own place")
        XCTAssertEqual(refusals(app), 1)

        card(app, cat.key).press(forDuration: 0.6, thenDragTo: basket(app, fly.key))
        neverIn(app, fly.key, cat.label, for: 1.5)
        usleep(PlayDrag.settle)
        XCTAssertTrue(card(app, cat.key).exists, "a wrong drop goes home")
        XCTAssertEqual(card(app, cat.key).frame, home, "back in its own place after the drag")
        XCTAssertEqual(refusals(app), 2, "a wrong drop shows the mark too")
        shot(app, "sk071r-07-lesson1-cat-refused")

        card(app, cat.key).press(forDuration: 0.6, thenDragTo: basket(app, walk.key))
        XCTAssertTrue(card(app, cat.key).waitForNonExistence(timeout: 3), "the cat goes into Walks")
        XCTAssertTrue(basket(app, walk.key).label.contains(cat.label.en), basket(app, walk.key).label)
        usleep(PlayDrag.settle)

        // A tap on the cat's disc in the basket mouth: names only, the cat stays.
        let walkBasket = basket(app, walk.key)
        let disc = walkBasket.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.08))
        let before = probe(app).sounded.count
        disc.tap()
        let heardNames = waitProbe(app, "the basket says its name and the cat's") { probe in
            probe.sounded.dropFirst(before).contains { $0.hasPrefix("play.sort.basket.\(walk.key)") }
        }
        XCTAssertTrue(heardNames, "names heard: \(probe(app).sounded.suffix(3))")
        XCTAssertFalse(says(bubble(app), Sort.Words(en: "Tap a picture first.", vi: "Em chạm một hình trước nhé.")),
                       "a basket with a card does not ask for a picture: \(bubble(app))")
        XCTAssertTrue(walkBasket.label.contains(cat.label.en), "still in the basket")
        XCTAssertFalse(card(app, cat.key).exists)

        // Hold and drag the disc out to the shelf: nothing comes out.
        let shelfPoint = card(app, (try sort.item("Dog")).key).coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
        disc.press(forDuration: 0.6, thenDragTo: shelfPoint)
        sleep(1)
        XCTAssertFalse(card(app, cat.key).exists, "a card in a basket cannot be dragged out")
        XCTAssertTrue(walkBasket.label.contains(cat.label.en), "the cat is still in Walks: \(walkBasket.label)")

        for words in ["Hết chỗ", "bỏ ra", "take it off", "Remove", "No room"] {
            let found = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS[c] %@", words))
            XCTAssertEqual(found.count, 0, "no \"\(words)\" on the screen")
        }
        shot(app, "sk071r-08-lesson1-cat-locked")
    }

    /// "Kéo": with motion on, a card dropped outside every basket slides home, no feedback, no
    /// mark, no mistake counted (two outside drops then one wrong drop: nothing lit); a drag onto
    /// the right basket sorts it.
    func testDrag() throws {
        let parakeet = try sort.item("Parakeet"), fish = try sort.item("Goldfish")
        let swim = try sort.group("Swims"), fly = try sort.group("Flies")
        let app = try openPlay(reduceMotion: false)
        let home = card(app, parakeet.key).frame
        let outside = card(app, fish.key)
        let before = probe(app).heard.count

        for _ in 0..<2 {
            card(app, parakeet.key).press(forDuration: 0.6, thenDragTo: outside)
            sleep(1)
            XCTAssertTrue(card(app, parakeet.key).exists, "outside: slides home")
        }
        XCTAssertEqual(card(app, parakeet.key).frame, home, "home is its own place")
        XCTAssertTrue(says(bubble(app), sort.start), "outside: the bubble does not change: \(bubble(app))")
        XCTAssertEqual(refusals(app), 0, "outside: no wrong mark")
        let heardSince = probe(app).heard.dropFirst(before)
        XCTAssertFalse(heardSince.contains { $0.hasSuffix(parakeet.feedback.en) || $0.hasSuffix(parakeet.feedback.vi) },
                       "outside: no feedback read (\(Array(heardSince)))")

        card(app, parakeet.key).press(forDuration: 0.6, thenDragTo: basket(app, swim.key))
        sleep(1)
        XCTAssertEqual(refusals(app), 1, "a wrong drop: the mark")
        XCTAssertNil(lit(app), "outside drops were not mistakes: one wrong only, nothing lit")
        shot(app, "sk071r-09-lesson1-drag-wrong-motion")

        card(app, parakeet.key).press(forDuration: 0.6, thenDragTo: basket(app, fly.key))
        XCTAssertTrue(card(app, parakeet.key).waitForNonExistence(timeout: 3), "a right drop goes in")
        XCTAssertTrue(basket(app, fly.key).label.contains(parakeet.label.en), basket(app, fly.key).label)
        sleep(1)
        shot(app, "sk071r-10-lesson1-drag-right-motion")
    }

    /// "Giảm chuyển động" (as far as a UI test sees): with Reduce Motion a wrong card is back at
    /// once and a right card is in at once.
    func testReduceMotionIsImmediate() throws {
        let dog = try sort.item("Dog"), swim = try sort.group("Swims"), walk = try sort.group("Walks")
        let app = try openPlay(reduceMotion: true)
        card(app, dog.key).press(forDuration: 0.6, thenDragTo: basket(app, swim.key))
        XCTAssertTrue(card(app, dog.key).isHittable, "Reduce Motion: the dog is back at once")
        card(app, dog.key).press(forDuration: 0.6, thenDragTo: basket(app, walk.key))
        XCTAssertTrue(card(app, dog.key).waitForNonExistence(timeout: 0.5), "Reduce Motion: in at once")
        shot(app, "sk071r-11-lesson1-reduce-motion")
    }

    // MARK: - Other lessons

    /// Shots for the designer: two more lessons of *Naming and grouping animals* that play
    /// baskets, the basket screen and the big view's small baskets. SK-164: was lessons 2 and 5
    /// by slug (`testShotsLesson2And5`); both play `arrange_board` now (the board has its own
    /// sweep, `SK116ArrangeLabelsUITests.testEveryExplorerBoard`), so the lessons are picked from
    /// the pack: the first two `sort_into_groups` of the topic after lesson 1 (pack of 11/12:
    /// `chim-va-bo-sat`, `con-vat-an-gi`).
    func testShotsTwoMoreBasketLessons() throws {
        let topic = SK161ExplorerE1UITests.animalsKey
        let others = pack.lessons(ofTopic: topic).map(\.lesson)
            .filter { $0.slug != lesson.slug && ($0.raw["play"] as? [String: Any])?["type"] as? String == "sort_into_groups" }
            .prefix(2)
        XCTAssertEqual(others.count, 2, "\(topic): two more lessons play baskets")
        for other in others {
            let slug = other.slug
            let name = slug
            let otherSort = try Sort(other)
            let app = try openPlay(other, reduceMotion: true)
            for group in otherSort.groups {
                XCTAssertTrue(basket(app, group.key).exists, "\(slug): basket \(group.label.en)")
            }
            shot(app, "sk071r-20-\(name)-baskets")
            openZoom(app, otherSort.items[0].key)
            shot(app, "sk071r-21-\(name)-zoom")
            closeZoom(app)
            app.terminate()
        }
    }

    /// SK-078, criteria "Phần app" 1 and 2 (UI): the tray left the pack, so a lesson without Chơi
    /// goes from the last Học arrow to the quiz (Explorer, when one is left, and Discoverer). The Discoverer lesson is played to Thưởng, all right on the first
    /// try: XP = 6 × `xp_per_correct` + `xp_lesson_complete`, no `xp_game_complete`.
    func testLessonsWithoutPlayGoFromLearnToQuiz() throws {
        // E4 30/11 (pack 68a72d33ba4c): every Explorer lesson has Chơi now (56 baskets, 8 boards)
        // and `song-bat-dau-tu-dau` plays a `row`, so the lessons are picked from the pack: the
        // first Explorer and the first Discoverer lesson of the syllabus without `play`.
        func firstWithoutPlay(_ group: String) throws -> Pack.Lesson? {
            try pack.syllabusTopics(group).flatMap { pack.lessons(ofTopic: $0.key) }.map(\.lesson).first { !$0.hasPlay }
        }
        if let explorer = try firstWithoutPlay("explorer") {
            let app = launch(openLesson: explorer.id, reduceMotion: true)
            warmupAndLearn(explorer, in: app, toQuiz: true)
            waitExplorerQuiz(app)
            XCTAssertFalse(element(app, "lesson.play.message").exists, "no Chơi")
            shot(app, "sk078-01-explorer-quiz")
            app.terminate()
        } else {
            print("SK-078: every Explorer lesson has Chơi; the Explorer half has nothing to open")
        }

        // SK-186: since SK-179/180/181 every Discoverer lesson of the pack has Chơi, so when the
        // pack has none left the Discoverer half plays the iOS test lesson without `play`
        // (`TestContent/discoverer/fixture-discoverer-noplay`, from the repo's folder with
        // `-SKContentFolder`: no audio, stand-in pictures). A pack lesson without Chơi, when one
        // comes back, is played first.
        let river: Pack.Lesson
        let folder: String?
        if let fromPack = try firstWithoutPlay("discoverer") {
            (river, folder) = (fromPack, nil)
        } else {
            (river, folder) = (try Self.noPlayFixture(), SK071SortUITests.contentFolder())
        }
        print("SK-078: Discoverer lesson without Chơi: \(river.slug)\(folder == nil ? " (pack)" : " (TestContent)")")
        XCTAssertFalse(river.hasPlay, "\(river.slug) has no play")
        let opened = launch(openLesson: river.id, reduceMotion: true, contentFolder: folder)
        warmupAndLearn(river, in: opened, toQuiz: true)
        A2Lesson.waitQuiz(opened)
        XCTAssertFalse(element(opened, "lesson.play.message").exists, "no Chơi")
        shot(opened, "sk078-02-discoverer-quiz")
        for item in river.quiz {
            answerRight(item, in: opened)
            A2Lesson.next(opened)
        }
        A2Lesson.throughRecap(opened)
        let rules = try Self.discovererXP()
        let expected = river.quiz.count * rules.perCorrect + rules.lessonComplete
        let xp = element(opened, "lesson.reward.xp").label
        print("SK-078 \(river.slug) reward: xp '\(xp)', expected +\(expected)")
        XCTAssertTrue(xp.hasPrefix("+\(expected)"), "XP without xp_game_complete: '\(xp)', expected +\(expected)")
        shot(opened, "sk078-03-discoverer-reward")
    }

    /// SK-186: the Discoverer test lesson without `play` (`apps/ios/TestContent`, read through
    /// `#filePath` as `SK071SortUITests.contentFolder()`).
    private static func noPlayFixture() throws -> Pack.Lesson {
        let url = URL(fileURLWithPath: SK071SortUITests.contentFolder())
            .appendingPathComponent("discoverer/fixture-discoverer-noplay/01-fixture-discoverer-noplay-lesson.json")
        let raw = try XCTUnwrap(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any], "\(url.path)")
        return Pack.Lesson(raw: raw)
    }

    /// `xp_per_correct` and `xp_lesson_complete` of Discoverer in `content/rules.json`.
    private static func discovererXP(file: String = #filePath) throws -> (perCorrect: Int, lessonComplete: Int) {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/", !FileManager.default.fileExists(atPath: dir.appendingPathComponent("content/rules.json").path) {
            dir.deleteLastPathComponent()
        }
        let data = try Data(contentsOf: dir.appendingPathComponent("content/rules.json"))
        let rules = try XCTUnwrap(try JSONSerialization.jsonObject(with: data) as? [String: Any])
        let discoverer = try XCTUnwrap(rules["discoverer"] as? [String: Any])
        return (try XCTUnwrap(discoverer["xp_per_correct"] as? Int), try XCTUnwrap(discoverer["xp_lesson_complete"] as? Int))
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

    /// Round 3 (SK-075): topic #9 shows the new title of lesson 3; a changed #5 lesson
    /// (`thoi-tiet-va-cac-mua/02`) opens and plays to the quiz. SK-078 took its Chơi away; the
    /// 29/11 pack (`63dac8bca3f4`) gives it baskets again, so it goes through them.
    func testRound3TitlesAndWeather02() throws {
        let app = launch(openLesson: nil, reduceMotion: true)
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 20), "Home; \(A2Lesson.screenNow(app))")
        app.buttons["home.group.explorer"].firstMatch.tap()
        let key = "new-mountains-rivers-and-seas"
        let topic = app.buttons["home.topic.\(key)"].firstMatch
        var swipes = 0
        while !(topic.exists && topic.isHittable), swipes < 14 {
            swipes < 7 ? app.swipeUp(velocity: .slow) : app.swipeDown(velocity: .slow)
            swipes += 1
        }
        topic.tap()
        XCTAssertTrue(app.staticTexts["topic.title"].waitForExistence(timeout: 5), "topic #9 did not open")
        let row = app.buttons["topic.lesson.3"].firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: 5))
        XCTAssertTrue(row.label.contains("Đồng bằng") || row.label.contains("Plains"), "lesson 3: \(row.label)")
        XCTAssertFalse(row.label.contains("ruộng") || row.label.contains("rice"), "old title gone: \(row.label)")
        shot(app, "sk071r-40-topic9")
        app.terminate()

        let weather = try pack.lesson("mua-xuan-va-mua-he")
        let opened = launch(openLesson: weather.id, reduceMotion: true)
        let hasBaskets = !weather.sortCards.isEmpty
        warmupAndLearn(weather, in: opened, toQuiz: !hasBaskets)
        if hasBaskets { PlayDrag.sortAll(opened, weather.sortCards, slug: weather.slug) }
        waitExplorerQuiz(opened)
        shot(opened, "sk071r-41-weather02-quiz")
    }

    // MARK: - Flow

    /// English interface, Song ngữ test profile, fresh, no server; opens `lesson` and plays
    /// Khởi động and Học up to the baskets.
    private func openPlay(_ target: Pack.Lesson? = nil, reduceMotion: Bool) throws -> XCUIApplication {
        let target = target ?? lesson!
        let app = launch(openLesson: target.id, reduceMotion: reduceMotion)
        warmupAndLearn(target, in: app)
        let first = try Sort(target).groups[0].key
        XCTAssertTrue(basket(app, first).waitForExistence(timeout: 10), "the baskets of \(target.slug); \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        return app
    }

    private func launch(openLesson: String?, reduceMotion: Bool, contentFolder: String? = nil) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKAudioProbe", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + PlayDrag.allAtOnce + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        if let openLesson { app.launchArguments += ["-SKOpenLesson", openLesson] }
        if let contentFolder { app.launchArguments += ["-SKContentFolder", contentFolder] }
        app.launch()
        return app
    }

    /// Khởi động, every question right, then every Học page; `toQuiz` (SK-078): the lesson has
    /// no Chơi, the last page opens the quiz.
    private func warmupAndLearn(_ target: Pack.Lesson, in app: XCUIApplication, toQuiz: Bool = false) {
        for item in target.warmup {
            switch item.format {
            case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 20)
            // E4b 30/11: a Discoverer Khởi động can be a `fill_blank_bank` (the bank's words).
            case "fill_blank_bank": for key in item.rightKeys { A2Lesson.tap(app, "lesson.bank.\(key)", timeout: 20) }
            default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys[0])", timeout: 20)
            }
            let discoverer = app.buttons["lesson.result.next"].firstMatch
            if discoverer.waitForExistence(timeout: 5) {
                discoverer.tap()
            } else {
                A2Lesson.tap(app, "lesson.explorer.next")
            }
        }
        if toQuiz { A2Lesson.learnToQuiz(app) } else { A2Lesson.learn(app) }
    }

    private func waitExplorerQuiz(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        let answer = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.choice.' OR identifier BEGINSWITH 'lesson.tf.'")).firstMatch
        XCTAssertTrue(answer.waitForExistence(timeout: 10) && !element(app, "lesson.warmup.tag").exists,
                      "Quiz did not open; on screen: \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    // MARK: - Screen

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

    private func says(_ text: String, _ words: Sort.Words) -> Bool {
        text.contains(words.en) || text.contains(words.vi)
    }

    private func openZoom(_ app: XCUIApplication, _ key: String, file: StaticString = #filePath, line: UInt = #line) {
        card(app, key).tap()
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "\(key) opens big", file: file, line: line)
        XCTAssertFalse(app.buttons["lesson.play.zoom.pick"].exists, "direction 1: no Pick button", file: file, line: line)
    }

    private func closeZoom(_ app: XCUIApplication) {
        app.buttons["lesson.play.zoom.close"].firstMatch.tap()
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
        usleep(PlayDrag.settle)
    }

    /// Taps a small basket of the big view; waits for the sheet to go and the touch lock. With
    /// `watchBasket`, checks while waiting that `forbidden` never shows in that basket.
    private func tapMini(_ app: XCUIApplication, _ group: String, watchBasket: String? = nil, forbidden: Sort.Words? = nil,
                         file: StaticString = #filePath, line: UInt = #line) {
        let mini = app.buttons["lesson.play.zoom.sort.\(group)"].firstMatch
        XCTAssertTrue(mini.waitForExistence(timeout: 3), "small basket \(group)", file: file, line: line)
        XCTAssertGreaterThanOrEqual(mini.frame.height, 72, "Explorer touch target", file: file, line: line)
        mini.tap()
        if let watchBasket, let forbidden { neverIn(app, watchBasket, forbidden, for: 1.5, file: file, line: line) }
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3), file: file, line: line)
        sleep(1)
    }

    /// Polls the basket's label for `seconds`: the card's name never shows in it.
    private func neverIn(_ app: XCUIApplication, _ group: String, _ name: Sort.Words, for seconds: TimeInterval,
                         file: StaticString = #filePath, line: UInt = #line) {
        let end = Date().addingTimeInterval(seconds)
        repeat {
            let label = basket(app, group).label
            XCTAssertFalse(label.contains(name.en) || label.contains(name.vi), "\(name.en) showed in \(group): \(label)", file: file, line: line)
        } while Date() < end
    }

    private func lit(_ app: XCUIApplication) -> String? {
        let marker = element(app, "lesson.play.sort.lit")
        return marker.exists ? marker.value as? String : nil
    }

    private func refusals(_ app: XCUIApplication) -> Int {
        let marker = element(app, "lesson.play.sort.refused")
        return marker.exists ? Int(marker.value as? String ?? "") ?? -1 : 0
    }

    // MARK: - Audio probe

    struct Probe: Decodable {
        struct Stats: Decodable {
            let sounded: [String]
            let heard: [String]
        }
        let stats: Stats
        var sounded: [String] { stats.sounded }
        var heard: [String] { stats.heard }
    }

    private func probe(_ app: XCUIApplication) -> Probe {
        let value = element(app, "debug.audio").value as? String ?? ""
        return (try? JSONDecoder().decode(Probe.self, from: Data(value.utf8))) ?? Probe(stats: .init(sounded: [], heard: []))
    }

    private func waitProbe(_ app: XCUIApplication, timeout: TimeInterval = 8, _ what: String, until condition: (Probe) -> Bool) -> Bool {
        let deadline = Date().addingTimeInterval(timeout)
        repeat {
            if condition(probe(app)) { return true }
            usleep(200_000)
        } while Date() < deadline
        return false
    }

    /// A clip of `words` (either language) started.
    private func waitHeard(_ app: XCUIApplication, _ words: Sort.Words, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        let ok = waitProbe(app, what) { probe in
            probe.heard.contains { $0 == "en:\(words.en)" || $0 == "vi:\(words.vi)" }
        }
        XCTAssertTrue(ok, "\(what): heard \(probe(app).heard.suffix(6))", file: file, line: line)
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
