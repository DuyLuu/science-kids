import XCTest

/// SK-112 C: Chơi on iPad, portrait and landscape (canvas `iPad-Play-OneBasket-*`,
/// `iPad-Play-Sort-*`, `iPad-Arrange-*`, token `layout.ipad.*`).
///
/// - Explorer one basket (real lesson `con-vat-nuoi-trong-nha` of the embedded pack): portrait
///   words · stage · shelf (3 × `200 × 180`); landscape the stage in the `452` column, the shelf
///   (3 × `190 × 180`) on the right. Turning the iPad keeps the cards in their basket.
/// - Discoverer every basket (`fixture-discoverer-sort`): portrait baskets `196` over the shelf
///   (4 × `172 × 176`); landscape baskets `136` in the `452` column, shelf (4 × `146 × 170`) on
///   the right. The big card floats over the shelf only and the real baskets take the tap
///   (`lesson.play.zoom.sort.<group>`); it stays open through a turn.
/// - arrange_board (`fixture-discoverer-arrange/01` stack, `fixture-explorer-arrange/01` cycle):
///   landscape bank in the `372` column with the check button, board on the right; portrait board,
///   bank in one row, check on the right.
///
/// iPhone is portrait only and keeps its layout: these tests skip there (the phone runs
/// `SK071OneBasketUITests`, `SK079DiscovererSortUITests`, `SK080ArrangeUITests`).
/// Screens are attached and written to `SK_SHOT_DIR` when set.
@MainActor
final class SK112PlayIPadUITests: XCTestCase {
    private let margin: CGFloat = 32

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        try XCTSkipUnless(UIDevice.current.userInterfaceIdiom == .pad, "iPad layouts; iPhone is portrait only")
    }

    override func tearDown() async throws {
        XCUIDevice.shared.orientation = .portrait
    }

    // MARK: Explorer, one basket at a time

    func testOneBasketBothWays() throws {
        let pack = try Pack.load()
        let lesson = try pack.lesson("con-vat-nuoi-trong-nha")
        let sort = try SK071RealLessonUITests.Sort(lesson)
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", lesson.id, "-SKReduceMotion", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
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
        let first = sort.groups[0].key
        XCTAssertTrue(app.buttons["lesson.sort.basket.\(first)"].waitForExistence(timeout: 10), "the open basket; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)

        func checkOneBasket(_ where: String) {
            let window = app.windows.firstMatch.frame
            let open = app.buttons["lesson.sort.basket.\(first)"].firstMatch.frame
            let cells = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.shelf.'")).allElementsBoundByIndex.map(\.frame)
            XCTAssertFalse(cells.isEmpty, "\(`where`): the shelf")
            let shelf = cells.reduce(cells[0]) { $0.union($1) }
            XCTAssertEqual(open.width, 240, accuracy: 2, "\(`where`): open basket 240 wide \(open)")
            XCTAssertEqual(cells[0].height, 180, accuracy: 1.5, "\(`where`): shelf cell 180 high \(cells[0])")
            if window.width > window.height {
                XCTAssertEqual(cells[0].width, 190, accuracy: 1.5, "landscape: shelf cell 190 wide")
                XCTAssertLessThanOrEqual(open.maxX, margin + 452 + 1, "landscape: the basket in the 452 column \(open)")
                XCTAssertGreaterThanOrEqual(shelf.minX, margin + 452 + 32 - 1, "landscape: the shelf on the right \(shelf)")
            } else {
                XCTAssertEqual(cells[0].width, 200, accuracy: 1.5, "portrait: shelf cell 200 wide")
                XCTAssertLessThan(open.maxY, shelf.minY, "portrait: the stage over the shelf \(open) \(shelf)")
            }
            assertHeaderSteps(app, `where`)
            print("SK-112 C one basket \(`where`): open \(open), shelf \(shelf), window \(window)")
        }
        try checkBothWays(app, "sk112c-x-onebasket-start") { checkOneBasket($0) }

        // Every card of the first basket in, the iPad turned in the middle: they stay in.
        let firstCards = sort.items.filter { $0.group == first }
        for (index, item) in firstCards.enumerated() {
            let cell = app.buttons["lesson.shelf.\(item.key)"].firstMatch
            XCTAssertTrue(cell.waitForExistence(timeout: 5), "\(item.key) on the shelf")
            cell.tap()
            XCTAssertTrue(cell.waitForNonExistence(timeout: 3), "\(item.key) in its basket")
            usleep(PlayDrag.settle)
            if index == 0 {
                for orientation in [UIDeviceOrientation.landscapeLeft, .portrait] {
                    XCUIDevice.shared.orientation = orientation
                    sleep(1)
                    XCTAssertFalse(app.buttons["lesson.shelf.\(item.key)"].exists, "\(item.key) still in after turning to \(orientation.rawValue)")
                }
            }
        }
        // The rest of the baskets, one at a time; then the done row and the arrow.
        PlayDrag.sortAll(app, sort.items.filter { $0.group != first }.map { (key: $0.key, group: $0.group) }, slug: lesson.slug, tapDone: false)
        let done = app.buttons["lesson.play.done"].firstMatch
        try checkBothWays(app, "sk112c-x-onebasket-done") { where_ in
            XCTAssertEqual(done.frame.width, 280, accuracy: 2, "\(where_): the arrow 280 \(done.frame)")
        }
    }

    // MARK: Discoverer, every basket

    func testDiscovererSortBothWays() throws {
        // The fixture's cards and baskets (`TestContent/discoverer/fixture-discoverer-sort`, as
        // `SK079DiscovererSortUITests.cards`).
        let cards: [(key: String, group: String)] = [
            ("tray_book", "tray_think"), ("tray_bike", "tray_move"), ("tray_pulse", "tray_auto"), ("tray_puzzle", "tray_think"),
            ("tray_sweat", "tray_auto"), ("tray_jump", "tray_move"), ("tray_run", "tray_move"), ("tray_blink", "tray_auto"),
        ]
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", SK079DiscovererSortUITests.lessonID,
                               "-SKReduceMotion", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        A2Lesson.learn(app)
        let groups = Array(Set(cards.map(\.group))).sorted()
        XCTAssertTrue(app.buttons["lesson.sort.basket.\(groups[0])"].waitForExistence(timeout: 10), "the baskets; \(A2Lesson.screenNow(app))")
        XCTAssertTrue(A2Lesson.element(app, "lesson.play.dragmode.immediate").exists, "iPad: no scroll, a drag lifts at once")

        func checkSort(_ where: String, zoom: Bool = false) {
            let window = app.windows.firstMatch.frame
            let prefix = zoom ? "lesson.play.zoom.sort." : "lesson.sort.basket."
            let baskets = groups.map { app.buttons["\(prefix)\($0)"].firstMatch.frame }
            let row = baskets.reduce(baskets[0]) { $0.union($1) }
            let cells = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.shelf.'")).allElementsBoundByIndex.map(\.frame)
            let shelf = cells.reduce(cells.first ?? .zero) { $0.union($1) }
            if window.width > window.height {
                XCTAssertEqual(baskets[0].width, 136, accuracy: 2, "landscape: basket 136 \(baskets[0])")
                XCTAssertLessThanOrEqual(row.maxX, margin + 452 + 1, "landscape: baskets in the 452 column \(row)")
                if !zoom {
                    XCTAssertEqual(cells[0].width, 146, accuracy: 1.5, "landscape: cell 146")
                    XCTAssertEqual(cells[0].height, 170, accuracy: 1.5, "landscape: cell 170")
                    XCTAssertGreaterThanOrEqual(shelf.minX, margin + 452 + 32 - 1, "landscape: shelf on the right \(shelf)")
                }
            } else {
                XCTAssertEqual(baskets[0].width, 196, accuracy: 2, "portrait: basket 196 \(baskets[0])")
                if !zoom {
                    XCTAssertEqual(cells[0].width, 172, accuracy: 1.5, "portrait: cell 172")
                    XCTAssertEqual(cells[0].height, 176, accuracy: 1.5, "portrait: cell 176")
                    XCTAssertLessThan(row.maxY, shelf.minY, "portrait: baskets over the shelf \(row) \(shelf)")
                }
            }
            if !zoom {
                // Four columns: the first four cards in one row.
                XCTAssertEqual(cells[0].minY, cells[3].minY, accuracy: 1, "\(`where`): four columns")
                XCTAssertGreaterThan(cells[4].minY, cells[3].minY, "\(`where`): the fifth card on the second row")
                // VoiceOver reads the words, the baskets, then the shelf.
                let order = app.descendants(matching: .any)
                    .matching(NSPredicate(format: "identifier == 'lesson.play.message' OR identifier BEGINSWITH 'lesson.sort.basket.' OR identifier BEGINSWITH 'lesson.shelf.'"))
                    .allElementsBoundByIndex.map(\.identifier)
                let kinds = order.map { $0.hasPrefix("lesson.shelf.") ? 2 : ($0.hasPrefix("lesson.sort.basket.") ? 1 : 0) }
                XCTAssertEqual(kinds, kinds.sorted(), "\(`where`): reading order words → baskets → shelf: \(order)")
                assertHeaderSteps(app, `where`)
                XCTAssertGreaterThanOrEqual(A2Lesson.element(app, "lesson.play.xp").frame.height, 55, "\(`where`): XP chip 56")
            }
            print("SK-112 C sort \(`where`)\(zoom ? " zoom" : ""): baskets \(row), shelf \(shelf), window \(window)")
        }
        try checkBothWays(app, "sk112c-d-sort-start") { checkSort($0) }

        // The big card over the shelf; the real baskets take the tap; kept through a turn.
        let (key, group) = cards[0]
        let labelBefore = app.buttons["lesson.sort.basket.\(group)"].firstMatch.label
        app.buttons["lesson.shelf.\(key)"].firstMatch.tap()
        let zoom = A2Lesson.element(app, "lesson.play.zoom")
        XCTAssertTrue(zoom.waitForExistence(timeout: 3), "the big card")
        XCTAssertTrue(app.buttons["lesson.play.zoom.sort.\(group)"].waitForExistence(timeout: 3), "the real baskets take the tap")
        let basketsRow = app.buttons["lesson.play.zoom.sort.\(group)"].frame
        XCTAssertFalse(zoom.frame.intersects(basketsRow), "the card does not cover the baskets: \(zoom.frame) \(basketsRow)")
        try checkBothWays(app, "sk112c-d-sort-zoom") { where_ in
            XCTAssertTrue(zoom.exists, "\(where_): the big card stays open")
            checkSort(where_, zoom: true)
        }
        app.buttons["lesson.play.zoom.sort.\(group)"].firstMatch.tap()
        XCTAssertTrue(zoom.waitForNonExistence(timeout: 3), "the big card closes")
        XCTAssertTrue(app.buttons["lesson.shelf.\(key)"].waitForNonExistence(timeout: 3), "\(key) in its basket")
        XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].firstMatch.waitForExistence(timeout: 3))
        XCTAssertNotEqual(app.buttons["lesson.sort.basket.\(group)"].firstMatch.label, labelBefore,
                          "the basket has it: \(app.buttons["lesson.sort.basket.\(group)"].firstMatch.label)")
        usleep(PlayDrag.settle)
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(1)
        XCTAssertFalse(app.buttons["lesson.shelf.\(key)"].exists, "still in after the turn")
        XCUIDevice.shared.orientation = .portrait
        sleep(1)

        PlayDrag.sortAll(app, Array(cards.dropFirst()), slug: "fixture-discoverer-sort", tapDone: false)
        let done = app.buttons["lesson.play.done"].firstMatch
        try checkBothWays(app, "sk112c-d-sort-done") { where_ in
            XCTAssertEqual(done.frame.width, 360, accuracy: 2, "\(where_): the arrow 360 \(done.frame)")
        }
    }

    // MARK: arrange_board

    func testArrangeBothWays() throws {
        // Discoverer stack: place then check.
        var app = launchArrange(SK080ArrangeUITests.discovererStack)
        func checkArrange(_ where: String, explorer: Bool) {
            let window = app.windows.firstMatch.frame
            let board = A2Lesson.element(app, "lesson.arrange.board").frame
            let cards = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.arrange.card.'")).allElementsBoundByIndex.map(\.frame)
            XCTAssertFalse(cards.isEmpty, "\(`where`): the bank")
            let bank = cards.reduce(cards[0]) { $0.union($1) }
            XCTAssertEqual(cards[0].width, explorer ? 160 : 150, accuracy: 1.5, "\(`where`): bank card \(cards[0])")
            if window.width > window.height {
                XCTAssertLessThanOrEqual(bank.maxX, margin + 372 + 1, "landscape: the bank in the 372 column \(bank)")
                XCTAssertGreaterThanOrEqual(board.minX, margin + 372 + 32 - 1, "landscape: the board on the right \(board)")
            } else {
                XCTAssertLessThan(board.maxY, bank.minY, "portrait: the board over the bank \(board) \(bank)")
                XCTAssertEqual(cards[0].minY, cards[cards.count - 1].minY, accuracy: 1, "portrait: the bank in one row")
            }
            if !explorer {
                let check = app.buttons["lesson.arrange.check"].firstMatch.frame
                if window.width > window.height {
                    XCTAssertEqual(check.width, 340, accuracy: 2, "landscape: check 340 \(check)")
                    XCTAssertLessThanOrEqual(check.maxX, margin + 372 + 1, "landscape: check in the column")
                } else {
                    XCTAssertEqual(check.width, 360, accuracy: 2, "portrait: check 360 \(check)")
                    XCTAssertEqual(check.maxX, window.width - margin, accuracy: 3, "portrait: check on the right \(check)")
                }
            }
            assertHeaderSteps(app, `where`)
            print("SK-112 C arrange \(`where`) explorer \(explorer): board \(board), bank \(bank), window \(window)")
        }
        try checkBothWays(app, "sk112c-d-arrange-stack") { checkArrange($0, explorer: false) }
        // A card placed, the iPad turned: still placed.
        app.buttons["lesson.arrange.card.arrange_soil"].firstMatch.tap()
        usleep(300_000)
        A2Lesson.element(app, "lesson.arrange.slot.arrange_s1").tap()
        usleep(300_000)
        XCTAssertFalse(app.buttons["lesson.arrange.card.arrange_soil"].exists, "placed")
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(1)
        XCTAssertFalse(app.buttons["lesson.arrange.card.arrange_soil"].exists, "still placed after the turn")
        // The card's name, not its key: `arrange_soil` is "Roots and worms" in the fixture
        // (tester 01/12, round 2: the old expectation "soil" read the key).
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.slot.arrange_s1").label.lowercased().contains("roots and worms"),
                      "place 1: \(A2Lesson.element(app, "lesson.arrange.slot.arrange_s1").label)")
        try shot(app, "sk112c-d-arrange-stack-placed-landscape")
        XCUIDevice.shared.orientation = .portrait
        sleep(1)
        app.terminate()

        // Explorer cycle: one place at a time, no check button.
        app = launchArrange(SK080ArrangeUITests.explorerCycle)
        try checkBothWays(app, "sk112c-x-arrange-cycle") { checkArrange($0, explorer: true) }
    }

    // MARK: - Helpers

    private func launchArrange(_ lesson: String) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES",
                               "-SKContentFolder", SK071SortUITests.contentFolder(), "-SKOpenLesson", lesson, "-SKReduceMotion", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 5), "the board; \(A2Lesson.screenNow(app))")
        return app
    }

    /// T2a: the step squares with names on the right of the header (right margin 32). SK-112 T7:
    /// on a Chơi header with the XP chip (Discoverer, canvas `iPad-Play-Sort-*`: the steps, then
    /// the chip at the margin) the chip stands at the right margin and the steps just before it,
    /// so a narrow portrait window (820) cannot hold the steps in its right half.
    private func assertHeaderSteps(_ app: XCUIApplication, _ where: String, file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        let steps = A2Lesson.element(app, "lesson.steps").frame
        let chip = A2Lesson.element(app, "lesson.play.xp")
        if chip.exists {
            let xp = chip.frame
            XCTAssertEqual(xp.maxX, window.width - margin, accuracy: 6, "\(`where`): the XP chip at the right margin \(xp)", file: file, line: line)
            XCTAssertLessThan(steps.maxX, xp.minX, "\(`where`): the steps before the XP chip \(steps) \(xp)", file: file, line: line)
            XCTAssertGreaterThan(steps.minX, window.width / 3, "\(`where`): the steps on the right side \(steps)", file: file, line: line)
        } else {
            XCTAssertGreaterThan(steps.minX, window.width / 2, "\(`where`): the steps on the right \(steps)", file: file, line: line)
            XCTAssertLessThanOrEqual(steps.maxX, window.width - margin + 1, "\(`where`): inside the margin \(steps)", file: file, line: line)
        }
    }

    /// Checks then shoots in portrait, then the same in landscape, then back to portrait.
    private func checkBothWays(_ app: XCUIApplication, _ name: String, _ check: (String) -> Void) throws {
        sleep(1)
        check("portrait")
        try shot(app, "\(name)-portrait")
        XCUIDevice.shared.orientation = .landscapeLeft
        sleep(1)
        check("landscape")
        try shot(app, "\(name)-landscape")
        XCUIDevice.shared.orientation = .portrait
        sleep(1)
    }

    private func shot(_ app: XCUIApplication, _ name: String) throws {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else { return }
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
