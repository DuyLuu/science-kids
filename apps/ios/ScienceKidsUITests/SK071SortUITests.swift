import XCTest

/// SK-071 bước 1, app part: the "sort into baskets" Chơi (direction 1: the big view's small
/// baskets) on the iOS test lesson `apps/ios/TestContent/explorer/fixture-explorer-sort`
/// (baskets walk, fly, swim; cards dog, cat, parakeet, goldfish), played from the repo's folder
/// with `-SKContentFolder` (no pack, no audio, stand-in pictures) until content-editor moves
/// Explorer #1 to `sort_into_groups` (SK-074 round 4).
///
/// Core rules (Duy 25/11): a wrong card never shows in a basket; a card in a basket stays there;
/// no "Remove" anywhere. Screens are attached (and written to `SK_SHOT_DIR` when set).
@MainActor
final class SK071SortUITests: XCTestCase {
    static let lessonID = "00000000-0000-4000-8000-0000000007a2"
    // The lesson's words in both languages (the fixture): the screen prints names in the
    // profile's name language (`mode.name`: Vietnamese in Song ngữ) and sentences in its sentence
    // language (`mode.sentence`: English in Song ngữ), so a check accepts either.
    let feedbackCat = (en: "Look! Can a cat fly?", vi: "Nhìn kìa! Con mèo có bay được không?")
    let start = (en: "Where does each pet go?", vi: "Mỗi con vật nuôi vào nhóm nào nhỉ?")
    let done = (en: "Great sorting! Pets walk, fly or swim.", vi: "Giỏi quá! Thú cưng có con đi, con bay, con bơi.")
    let pickFirst = (en: "Tap a picture first.", vi: "Em chạm một hình trước nhé.")
    let cat = (en: "cat", vi: "con mèo")
    let dog = (en: "dog", vi: "con chó")
    // VoiceOver label of an empty basket: the interface string, in the device language.
    let emptyBasket = (en: "no pictures yet", vi: "chưa có hình nào")
    // SK-071 tester đợt 2 mục 3: a name in a VoiceOver label is the English name, then the shown
    // one (`LanguageMode.spokenName`), in an interface frame of the device language (English
    // here, `-AppleLanguages (en)`): "Walks, Biết đi, has cat, con mèo", never "Biết đi, has con mèo".

    private func says(_ text: String, _ words: (en: String, vi: String)) -> Bool {
        text.contains(words.en) || text.contains(words.vi)
    }

    override func setUp() {
        continueAfterFailure = false
    }

    /// The repo's `apps/ios/TestContent`, through `#filePath` (the simulator reads the Mac's disk).
    static func contentFolder(file: String = #filePath) -> String {
        URL(fileURLWithPath: file).deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("TestContent").path
    }

    private func launch(reduceMotion: Bool) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", Self.contentFolder(), "-SKOpenLesson", Self.lessonID]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.allAtOnce + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
        app.launch()
        A2Lesson.learn(app)
        XCTAssertTrue(basket(app, "sort_walk").waitForExistence(timeout: 5), "the baskets; \(A2Lesson.screenNow(app))")
        return app
    }

    private func basket(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.sort.basket.\(key)"].firstMatch
    }

    private func card(_ app: XCUIApplication, _ key: String) -> XCUIElement {
        app.buttons["lesson.shelf.\(key)"].firstMatch
    }

    private var bubble: (XCUIApplication) -> String {
        { A2Lesson.element($0, "lesson.play.message").label }
    }

    /// Opens the card big and taps one small basket; waits for the sheet to go and the lock.
    /// `shotNow`: a screen right after the tap, inside the 0.9 s of the wrong mark (SK-044
    /// folded corner, `PlayDragMetrics.refusedFlash`), before the one-second wait.
    private func sortFromZoom(_ app: XCUIApplication, _ key: String, into group: String, shotNow: String? = nil) {
        card(app, key).tap()
        let mini = app.buttons["lesson.play.zoom.sort.\(group)"].firstMatch
        XCTAssertTrue(mini.waitForExistence(timeout: 3), "small basket \(group) in the big view of \(key)")
        XCTAssertGreaterThanOrEqual(mini.frame.height, 72, "Explorer touch target")
        mini.tap()
        if let shotNow { shot(app, shotNow) }
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
        sleep(1)
    }

    /// The Explorer question screen: its choices (`lesson.choice.*`) or true/false
    /// (`lesson.tf.*`); it has no `lesson.prompt`, which `A2Lesson.waitQuiz` waits for (the
    /// Discoverer question).
    private func waitExplorerQuiz(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        let answer = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.choice.' OR identifier BEGINSWITH 'lesson.tf.'")).firstMatch
        XCTAssertTrue(answer.waitForExistence(timeout: 10) && !A2Lesson.element(app, "lesson.warmup.tag").exists,
                      "Quiz did not open; on screen: \(A2Lesson.screenNow(app))", file: file, line: line)
    }

    /// Tap → big view with three small baskets (no Pick); wrong basket twice → never in the
    /// basket, the cell stays, the bubble prints the card's feedback; drag onto a wrong basket →
    /// same; drag onto the right basket → in, its cell a hole; an empty basket tapped → "Tap a
    /// picture first."; every card in → the done message and the arrow; no "Remove" anywhere.
    func testSortIntoBaskets() throws {
        let app = launch(reduceMotion: true)
        XCTAssertTrue(says(bubble(app), start), "start: \(bubble(app))")
        XCTAssertTrue(says(basket(app, "sort_fly").label, emptyBasket), basket(app, "sort_fly").label)
        shot(app, "sk071-01-start")

        card(app, "sort_cat").tap()
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "a tap opens the big view")
        XCTAssertFalse(app.buttons["lesson.play.zoom.pick"].exists, "direction 1: no Pick button")
        for key in ["sort_walk", "sort_fly", "sort_swim"] {
            XCTAssertTrue(app.buttons["lesson.play.zoom.sort.\(key)"].exists, "small basket \(key)")
        }
        XCTAssertTrue(app.buttons["lesson.play.zoom.sort.sort_fly"].label.hasPrefix("Put in Flies"),
                      "small basket label: \(app.buttons["lesson.play.zoom.sort.sort_fly"].label)")
        shot(app, "sk071-02-zoom")
        app.buttons["lesson.play.zoom.sort.sort_fly"].firstMatch.tap()
        // Inside the 0.9 s of the wrong mark: the cat's cell with the folded corner (SK-044).
        shot(app, "sk071-03a-wrong-mark")
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
        sleep(1)
        XCTAssertTrue(card(app, "sort_cat").exists, "a wrong card stays on the shelf")
        XCTAssertTrue(says(basket(app, "sort_fly").label, emptyBasket), "never in the wrong basket: \(basket(app, "sort_fly").label)")
        XCTAssertTrue(says(bubble(app), feedbackCat), "feedback: \(bubble(app))")
        shot(app, "sk071-03-wrong")

        sortFromZoom(app, "sort_cat", into: "sort_fly", shotNow: "sk071-04a-hint2-mark")
        XCTAssertTrue(card(app, "sort_cat").exists)
        shot(app, "sk071-04-hint2")

        // Drag onto the wrong basket: home, still not in.
        card(app, "sort_cat").press(forDuration: 0.6, thenDragTo: basket(app, "sort_swim"))
        sleep(1)
        XCTAssertTrue(card(app, "sort_cat").exists, "a wrong drop goes home")
        XCTAssertTrue(says(basket(app, "sort_swim").label, emptyBasket), basket(app, "sort_swim").label)

        // Drag onto the right basket: in, locked.
        card(app, "sort_cat").press(forDuration: 0.6, thenDragTo: basket(app, "sort_walk"))
        XCTAssertTrue(card(app, "sort_cat").waitForNonExistence(timeout: 3), "the cat is in its basket")
        XCTAssertTrue(says(basket(app, "sort_walk").label, cat), basket(app, "sort_walk").label)
        XCTAssertTrue(basket(app, "sort_walk").label.hasPrefix("Walks"), "English name first: \(basket(app, "sort_walk").label)")
        XCTAssertTrue(basket(app, "sort_walk").label.contains("has cat"), "one language around the name: \(basket(app, "sort_walk").label)")
        XCTAssertFalse(says(basket(app, "sort_walk").label, emptyBasket), "the walk basket is not empty")
        usleep(PlayDrag.settle)
        shot(app, "sk071-05-right")

        // An empty basket tapped with nothing chosen.
        basket(app, "sort_swim").tap()
        XCTAssertTrue(says(bubble(app), pickFirst), "pick_first: \(bubble(app))")

        sortFromZoom(app, "sort_dog", into: "sort_walk")
        sortFromZoom(app, "sort_parakeet", into: "sort_fly")
        sortFromZoom(app, "sort_goldfish", into: "sort_swim")
        let arrow = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(arrow.waitForExistence(timeout: 5), "every card in: the arrow; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(says(bubble(app), done), "done: \(bubble(app))")
        XCTAssertTrue(says(basket(app, "sort_walk").label, dog), basket(app, "sort_walk").label)
        let removes = app.buttons.matching(NSPredicate(format: "label CONTAINS[c] 'remove' OR label CONTAINS[c] 'bỏ'"))
        XCTAssertEqual(removes.count, 0, "no way to take a card out")
        shot(app, "sk071-06-done")
        arrow.tap()
        waitExplorerQuiz(app)
    }

    /// With motion on: a card dropped outside every basket slides home (no feedback, not a
    /// mistake); a right drop flies in.
    func testDropOutsideSaysNothing() throws {
        let app = launch(reduceMotion: false)
        let shelfBottom = card(app, "sort_dog")
        card(app, "sort_goldfish").press(forDuration: 0.6, thenDragTo: shelfBottom)
        sleep(1)
        XCTAssertTrue(card(app, "sort_goldfish").exists)
        XCTAssertTrue(says(bubble(app), start), "outside: nothing said, \(bubble(app))")
        card(app, "sort_goldfish").press(forDuration: 0.6, thenDragTo: basket(app, "sort_swim"))
        XCTAssertTrue(card(app, "sort_goldfish").waitForNonExistence(timeout: 3), "a right drop goes in")
        shot(app, "sk071-07-motion-right")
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
