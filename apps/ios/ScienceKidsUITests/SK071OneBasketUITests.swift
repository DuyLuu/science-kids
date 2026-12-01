import XCTest

/// SK-071 step 2, criterion "App, iPhone 16, bài `goi-ten-va-nhom-dong-vat/01`": one basket at a
/// time on the real lesson `con-vat-nuoi-trong-nha` of the embedded pack (baskets Walks · Flies ·
/// Swims in the file's order; cards dog, cat → Walks, parakeet → Flies, goldfish → Swims). Keys,
/// words and baskets are read from the pack, never copied here.
///
/// The mode comes from the embedded pack (no `-SKPlayMode` since the 29/11 night run): the
/// manifest's rules carry `explorer.play_mode = one_group_at_a_time` (pack `63dac8bca3f4`). The
/// app lines (`pick_group`, `group_done`) come from the string catalog.
///
/// Debug probes (`-SKPlayProbe YES`): `lesson.play.sort.lit` (value: the lit card keys, sorted),
/// `lesson.play.sort.refused` (folded corners so far), `lesson.play.sort.stage` (the basket drawn
/// big, the engine's open basket); `-SKAudioProbe YES` (`debug.audio`) for what is heard.
@MainActor
final class SK071OneBasketUITests: XCTestCase {
    typealias Sort = SK071RealLessonUITests.Sort
    private var pack: Pack!
    private var lesson: Pack.Lesson!
    private var sort: Sort!
    private var catalog: StringCatalog!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
        lesson = try pack.lesson("con-vat-nuoi-trong-nha")
        sort = try Sort(lesson)
        catalog = try StringCatalog.load()
    }

    private func line(_ key: String) -> Sort.Words {
        let words = catalog.value(of: key)
        return Sort.Words(en: words.en, vi: words.vi)
    }

    /// The whole criterion, with Reduce Motion (states at once, so the test reads each one).
    func testOneBasketAtATime() throws {
        let walk = try sort.group("Walks"), fly = try sort.group("Flies"), swim = try sort.group("Swims")
        XCTAssertEqual(sort.groups.map(\.key), [walk.key, fly.key, swim.key], "baskets open in the file's order")
        let dog = try sort.item("Dog"), cat = try sort.item("Cat"), parakeet = try sort.item("Parakeet"), fish = try sort.item("Goldfish")
        let pickGroup = line("lesson.play.sort.pick_group")
        let groupDone = line("lesson.play.sort.group_done")
        let app = try openPlay(reduceMotion: true)

        // Opening: messages.start then the open basket's name and pick_group.
        XCTAssertTrue(says(bubble(app), pickGroup), "pick_group in the bubble: \(bubble(app))")
        XCTAssertTrue(says(bubble(app), walk.label), "the open basket's name before the line: \(bubble(app))")
        waitHeard(app, sort.start, "messages.start is heard first")
        waitHeard(app, walk.label, "then the open basket's name")
        // Only the open basket takes cards; the others are pictures with their place.
        XCTAssertTrue(basket(app, walk.key).exists)
        XCTAssertFalse(basket(app, fly.key).exists, "Flies is not a button while Walks is open")
        XCTAssertTrue(basket(app, walk.key).label.hasPrefix("Basket 1 of 3, open: Walks"), basket(app, walk.key).label)
        XCTAssertTrue(anyBasket(app, fly.key).label.hasPrefix("Basket 2 of 3: Flies"), anyBasket(app, fly.key).label)
        XCTAssertTrue(anyBasket(app, swim.key).label.contains("not open yet"), anyBasket(app, swim.key).label)
        XCTAssertFalse(app.buttons["lesson.play.done"].exists, "no Done button")
        XCTAssertTrue((card(app, dog.key).label).hasPrefix("Dog"), "the card's name only: \(card(app, dog.key).label)")
        shot(app, "sk071b-01-start")

        // A card of another basket: back on the shelf, never in, the mark, its feedback.
        tapCard(app, parakeet.key)
        XCTAssertEqual(refusals(app), 1, "the wrong mark")
        XCTAssertTrue(card(app, parakeet.key).exists, "the parakeet stays on the shelf")
        XCTAssertFalse(basket(app, walk.key).label.contains(parakeet.label.en), basket(app, walk.key).label)
        XCTAssertTrue(says(bubble(app), parakeet.feedback), "feedback: \(bubble(app))")
        waitHeard(app, parakeet.feedback, "the parakeet's feedback is read")
        XCTAssertNil(lit(app), "one wrong: no light")
        shot(app, "sk071b-02-wrong")

        // A second wrong in the same basket (another card): every Walks card on the shelf lights.
        tapCard(app, fish.key)
        XCTAssertEqual(refusals(app), 2)
        XCTAssertEqual(lit(app), [cat.key, dog.key].sorted().joined(separator: ","), "two wrongs in Walks: its cards light")
        shot(app, "sk071b-03-lit")

        // Right: in, its name heard; the light stays on the other Walks card.
        tapCard(app, dog.key)
        XCTAssertTrue(card(app, dog.key).waitForNonExistence(timeout: 3), "the dog goes in")
        XCTAssertTrue(basket(app, walk.key).label.contains(dog.label.en), basket(app, walk.key).label)
        waitHeard(app, dog.label, "the dog's name")
        XCTAssertEqual(lit(app), cat.key)
        shot(app, "sk071b-04-right")

        // The basket full: praise, then Flies opens and asks for its cards.
        tapCard(app, cat.key)
        XCTAssertTrue(card(app, cat.key).waitForNonExistence(timeout: 3))
        XCTAssertTrue(says(bubble(app), groupDone) || basket(app, fly.key).exists, "group_done: \(bubble(app))")
        shot(app, "sk071b-05-basket-done")
        XCTAssertTrue(basket(app, fly.key).waitForExistence(timeout: 8), "Flies opens; \(stage(app))")
        XCTAssertFalse(basket(app, walk.key).exists, "Walks is closed")
        XCTAssertTrue(anyBasket(app, walk.key).label.hasPrefix("Basket 1 of 3: Walks"), anyBasket(app, walk.key).label)
        XCTAssertTrue(anyBasket(app, walk.key).label.hasSuffix("done"), anyBasket(app, walk.key).label)
        XCTAssertTrue(says(bubble(app), pickGroup), "the next basket asks: \(bubble(app))")
        waitHeard(app, fly.label, "the next basket's name")
        XCTAssertNil(lit(app), "no light in a new basket")
        shot(app, "sk071b-06-next-basket")

        // One wrong in Flies: no light (counted per basket).
        tapCard(app, fish.key)
        XCTAssertEqual(refusals(app), 3)
        XCTAssertNil(lit(app), "one wrong in Flies: no light")
        tapCard(app, parakeet.key)
        XCTAssertTrue(basket(app, swim.key).waitForExistence(timeout: 8), "Swims opens; \(stage(app))")
        shot(app, "sk071b-07-last-basket")

        // The last basket: the card left cannot be wrong; done → messages.done and the arrow.
        tapCard(app, fish.key)
        let arrow = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(arrow.waitForExistence(timeout: 8), "every basket closed: the arrow; \(stage(app))")
        XCTAssertTrue(says(bubble(app), sort.done), "messages.done: \(bubble(app))")
        XCTAssertFalse(says(bubble(app), groupDone), "the last basket does not say group_done")
        waitHeard(app, sort.done, "the praise is heard")
        for group in [walk, fly, swim] {
            XCTAssertTrue(anyBasket(app, group.key).label.hasSuffix("done"), anyBasket(app, group.key).label)
        }
        shot(app, "sk071b-08-done")
        arrow.tap()
        waitExplorerQuiz(app)
        shot(app, "sk071b-09-quiz")
    }

    /// Motion on: a drag onto a small basket or outside slides home (no mark, no feedback, not a
    /// mistake); a drag onto the open basket puts the card in; the full basket closes and the
    /// next opens after the lid and the praise.
    func testDragAndMotion() throws {
        let walk = try sort.group("Walks"), fly = try sort.group("Flies")
        let dog = try sort.item("Dog"), cat = try sort.item("Cat"), parakeet = try sort.item("Parakeet")
        let app = try openPlay(reduceMotion: false)
        let home = card(app, parakeet.key).frame
        let heardBefore = probe(app).heard.count

        card(app, parakeet.key).press(forDuration: 0.1, thenDragTo: anyBasket(app, fly.key))
        sleep(1)
        XCTAssertTrue(card(app, parakeet.key).exists, "a small basket takes nothing: home")
        XCTAssertEqual(card(app, parakeet.key).frame, home, "back in its own place")
        XCTAssertEqual(refusals(app), 0, "not a mistake: no mark")
        let heard = probe(app).heard.dropFirst(heardBefore)
        XCTAssertFalse(heard.contains { $0.hasSuffix(parakeet.feedback.en) || $0.hasSuffix(parakeet.feedback.vi) }, "no feedback: \(Array(heard))")

        // To the basket's middle by coordinate: XCUITest reported the open basket "not
        // hittable" as a drag target in the 29/11 run (the drag works by hand on the simulator).
        let walkMiddle = anyBasket(app, walk.key).coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.4))
        card(app, dog.key).coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)).press(forDuration: 0.1, thenDragTo: walkMiddle)
        XCTAssertTrue(card(app, dog.key).waitForNonExistence(timeout: 3), "a drag onto the open basket puts it in")
        usleep(PlayDrag.settle)
        tapCard(app, cat.key)
        // SK-089 (L1, Explorer): both cards went in by a flight (drop and tap), so their discs
        // show at once with no `pop` (SK-090 (2)).
        let flown = element(app, "lesson.play.sort.flown")
        var flownKeys: Set<String> = []
        let flownBy = Date().addingTimeInterval(2)
        repeat {
            flownKeys = flown.exists ? Set((flown.value as? String ?? "").split(separator: ",").map(String.init)) : []
            if !flownKeys.isSuperset(of: [dog.key, cat.key]) { usleep(100_000) }
        } while !flownKeys.isSuperset(of: [dog.key, cat.key]) && Date() < flownBy
        XCTAssertTrue(flownKeys.isSuperset(of: [dog.key, cat.key]), "dog and cat flew in: \(flownKeys)")
        usleep(400_000)
        shot(app, "sk071b-10-lid-motion")
        XCTAssertTrue(basket(app, fly.key).waitForExistence(timeout: 10), "Flies opens after the lid and the praise; \(stage(app))")
        sleep(1)
        shot(app, "sk071b-11-next-motion")
    }

    /// The rules file turns it on (no `-SKPlayMode`): with `-SKContentFolder` the app reads the
    /// bundle's `content/rules.json`, whose `explorer.play_mode` is `one_group_at_a_time` (dev
    /// 29/11), so the iOS test lesson opens one basket at a time.
    func testRulesFileTurnsItOn() throws {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", SK071SortUITests.lessonID]
            + PlayDrag.noHint + LearnGate.off
        app.launch()
        A2Lesson.learn(app)
        XCTAssertTrue(basket(app, "sort_walk").waitForExistence(timeout: 5), "the open basket; \(A2Lesson.screenNow(app))")
        XCTAssertFalse(basket(app, "sort_fly").exists, "one basket at a time from the rules file")
        XCTAssertTrue(anyBasket(app, "sort_fly").exists)
        shot(app, "sk071b-12-fixture-rules")
    }

    // MARK: Flow

    private func openPlay(reduceMotion: Bool) throws -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKAudioProbe", "YES", "-SKOpenLesson", lesson.id]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        app.launch()
        for item in lesson.warmup {
            switch item.format {
            case "true_false": A2Lesson.tap(app, "lesson.tf.\(item.isTrue)", timeout: 20)
            default: A2Lesson.tap(app, "lesson.choice.\(item.rightKeys[0])", timeout: 20)
            }
            let discoverer = app.buttons["lesson.result.next"].firstMatch
            if discoverer.waitForExistence(timeout: 5) { discoverer.tap() } else { A2Lesson.tap(app, "lesson.explorer.next") }
        }
        A2Lesson.learn(app)
        XCTAssertTrue(basket(app, sort.groups[0].key).waitForExistence(timeout: 10), "the open basket; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        return app
    }

    private func waitExplorerQuiz(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        let answer = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.choice.' OR identifier BEGINSWITH 'lesson.tf.'")).firstMatch
        XCTAssertTrue(answer.waitForExistence(timeout: 10), "Quiz did not open; on screen: \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    // MARK: Screen

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    /// The open basket (the only basket that is a button).
    private func basket(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.sort.basket.\(key)"].firstMatch
    }

    /// Any basket, open or small.
    private func anyBasket(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        element(app, "lesson.sort.basket.\(key)")
    }

    private func card(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.shelf.\(key)"].firstMatch
    }

    private func tapCard(_ app: XCUIApplication, _ key: String, file: StaticString = #filePath, line: UInt = #line) {
        let cell = card(app, key)
        XCTAssertTrue(cell.waitForExistence(timeout: 5), "card \(key)", file: file, line: line)
        cell.tap()
        usleep(PlayDrag.settle)
    }

    private func bubble(_ app: XCUIApplication) -> String {
        element(app, "lesson.play.message").label
    }

    private func says(_ text: String, _ words: Sort.Words) -> Bool {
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

    private func stage(_ app: XCUIApplication) -> String {
        element(app, "lesson.play.sort.stage").value as? String ?? "no stage probe"
    }

    // MARK: Audio probe

    private func probe(_ app: XCUIApplication) -> SK071RealLessonUITests.Probe {
        let value = element(app, "debug.audio").value as? String ?? ""
        return (try? JSONDecoder().decode(SK071RealLessonUITests.Probe.self, from: Data(value.utf8)))
            ?? SK071RealLessonUITests.Probe(stats: .init(sounded: [], heard: []))
    }

    private func waitHeard(_ app: XCUIApplication, _ words: Sort.Words, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        let deadline = Date().addingTimeInterval(8)
        repeat {
            if probe(app).heard.contains(where: { $0 == "en:\(words.en)" || $0 == "vi:\(words.vi)" }) { return }
            usleep(200_000)
        } while Date() < deadline
        XCTFail("\(what): heard \(probe(app).heard.suffix(6))", file: file, line: line)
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
