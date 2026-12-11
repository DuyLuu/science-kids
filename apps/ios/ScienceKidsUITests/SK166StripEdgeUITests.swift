import XCTest

/// SK-166 (tester SK-151 góp ý 1, `sk151-l6-02-play`): on the Scientist `stack` board of *Lịch sử
/// Trái Đất* lesson 6 (bank of 5 cards, the strip), once every card is placed the first hole in
/// view was cut by the screen's left edge: the strip stopped wherever the finger left it and its
/// end stop fell between two cards. Now the strip rests on card edges and its end stop is a card
/// stop (`ArrangeFit.stripTrailingRoom`); the card before the first one in view is masked.
///
/// Checked on the cells' frames (`-SKPlayProbe YES` gives each hole an element
/// `lesson.arrange.hole.<key>`): every cell either lies wholly left of the strip's start (masked)
/// or starts at or right of the page margin; at the end stop every cell in view also ends inside
/// the window. Shots `sk166-stack-*`. Muted (`SKApp.make()`), Reduce Motion. Run once on iPhone 16.
///
/// Tester lượt máy 11/12: the hole's element once took in the sunken shadow (110 wide for a 96
/// cell, `minX` 13 against a margin of 20) and the start stop was read on `cards[0]` (answer
/// order) though the bank is shuffled. Now the hole's element is the cell's own frame (checked:
/// as wide as a card measured at the start) and the start stop is the cell in view with the
/// smallest `minX`.
@MainActor
final class SK166StripEdgeUITests: XCTestCase {
    private static let gap: CGFloat = 10

    override func setUp() async throws {
        continueAfterFailure = true
    }

    func testStackStripCellsStayInsideThePage() throws {
        let pack = try Pack.load()
        let lesson = try XCTUnwrap(pack.lessons(ofTopic: SK108ScientistTopic7UITests.topicKey).first { $0.number == 6 }?.lesson,
                                   "lesson 6 of \(SK108ScientistTopic7UITests.topicKey) is not in the pack")
        XCTAssertEqual(lesson.playLayout, "stack")
        let cards = lesson.arrangeCards
        XCTAssertGreaterThanOrEqual(cards.count, 5, "a bank of 5 or more is the strip")

        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        defer { app.terminate() }
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20), A2Lesson.screenNow(app))
        usleep(PlayDrag.settle)
        let strip = A2Lesson.element(app, "lesson.arrange.bank")
        XCTAssertTrue(strip.exists, "the bank of \(cards.count) is a strip")

        let start = expectInside(app, strip: strip, cards: cards, holes: false, atEnd: false, "start")
        PackPlay.shot(self, "sk166-stack-00-start")
        // The cell's width, read on the cards (buttons, no shadow in their frame) before any is placed.
        let cellWidth = try XCTUnwrap(start.map(\.1.width).min(), "no card frames at the start")
        XCTAssertGreaterThan(cellWidth, 40, "a card's width: \(start)")

        for (card, slot) in lesson.arrangePlaces { PackPlay.put(app, card: card, slot: slot) }
        usleep(PlayDrag.settle)
        expectInside(app, strip: strip, cards: cards, holes: true, atEnd: false, "every card placed", cellWidth: cellWidth)
        PackPlay.shot(self, "sk166-stack-01-placed")

        drag(app, strip: strip, toLeft: true)
        drag(app, strip: strip, toLeft: true)
        expectInside(app, strip: strip, cards: cards, holes: true, atEnd: true, "end stop", cellWidth: cellWidth)
        PackPlay.shot(self, "sk166-stack-02-end")

        drag(app, strip: strip, toLeft: false)
        drag(app, strip: strip, toLeft: false)
        let back = expectInside(app, strip: strip, cards: cards, holes: true, atEnd: false, "start stop", cellWidth: cellWidth)
        // The bank is shuffled: the first cell in view is the one furthest left, not `cards[0]`.
        let first = back.filter { !Self.isMasked($0.1, margin: strip.frame.minX) }.min { $0.1.minX < $1.1.minX }
        if let first {
            XCTAssertEqual(first.1.minX, strip.frame.minX, accuracy: 1,
                           "start stop: the first cell in view (\(first.0)) at the page margin: \(first.1); \(back)")
        } else {
            XCTFail("start stop: no cell in view; \(back)")
        }
        PackPlay.shot(self, "sk166-stack-03-start-again")
    }

    /// Each cell (a card or, once placed, its hole): wholly left of the strip's start minus half a
    /// gap (masked), or from the page margin on and inside the window's left edge. `atEnd`: each
    /// cell in view also ends inside the window (no peek at the end stop). `cellWidth`: each hole's
    /// frame is as wide as a card (the element is the cell, not its shadow). Returns the frames.
    @discardableResult
    private func expectInside(_ app: XCUIApplication, strip: XCUIElement, cards: [String], holes: Bool, atEnd: Bool,
                              _ when: String, cellWidth: CGFloat? = nil,
                              file: StaticString = #filePath, line: UInt = #line) -> [(String, CGRect)] {
        let window = app.windows.firstMatch.frame
        let margin = strip.frame.minX
        XCTAssertGreaterThanOrEqual(margin, window.minX, "\(when): the strip starts inside the window", file: file, line: line)
        var frames: [(String, CGRect)] = []
        for key in cards {
            let hole = A2Lesson.element(app, "lesson.arrange.hole.\(key)")
            let card = app.buttons["lesson.arrange.card.\(key)"].firstMatch
            let frame = hole.exists ? hole.frame : card.frame
            if holes { XCTAssertTrue(hole.exists, "\(when): a hole for \(key) (is -SKPlayProbe on?)", file: file, line: line) }
            XCTAssertFalse(frame.isEmpty, "\(when): no frame for \(key)", file: file, line: line)
            if hole.exists, let cellWidth {
                XCTAssertEqual(frame.width, cellWidth, accuracy: 1,
                               "\(when): the hole of \(key) is not the cell's frame: \(frame)", file: file, line: line)
            }
            frames.append((key, frame))
        }
        var inView = 0
        for (key, frame) in frames {
            if Self.isMasked(frame, margin: margin) { continue }
            inView += 1
            XCTAssertGreaterThanOrEqual(frame.minX, margin - 0.5,
                                        "\(when): \(key) is cut on the left: \(frame), margin \(margin); \(frames)", file: file, line: line)
            XCTAssertGreaterThanOrEqual(frame.minX, window.minX, "\(when): \(key) past the screen's left edge: \(frame)", file: file, line: line)
            if atEnd {
                XCTAssertLessThanOrEqual(frame.maxX, window.maxX + 0.5,
                                         "\(when): \(key) is cut on the right at the end stop: \(frame), window \(window)", file: file, line: line)
            }
        }
        XCTAssertGreaterThan(inView, 0, "\(when): a cell in view; \(frames)", file: file, line: line)
        // The bank is shuffled: the last cell is the one furthest right, not `cards.last`.
        if atEnd, let last = frames.max(by: { $0.1.maxX < $1.1.maxX }) {
            XCTAssertLessThanOrEqual(last.1.maxX, window.maxX + 0.5, "\(when): the last cell in view whole: \(last.1)", file: file, line: line)
        }
        return frames
    }

    /// A cell wholly left of the strip's start minus half a gap: under the mask, not in view.
    private static func isMasked(_ frame: CGRect, margin: CGFloat) -> Bool {
        frame.maxX <= margin - gap / 2 + 0.5
    }

    /// One slow press-and-drag on the strip's band inside the window, then the strip settles on a
    /// card stop.
    private func drag(_ app: XCUIApplication, strip: XCUIElement, toLeft: Bool) {
        let window = app.windows.firstMatch.frame
        let band = strip.frame.intersection(window.insetBy(dx: 2, dy: 2))
        guard !band.isNull, band.width > 100 else {
            XCTFail("the strip is not in view: \(strip.frame)")
            return
        }
        let origin = app.coordinate(withNormalizedOffset: .zero)
        let left = origin.withOffset(CGVector(dx: band.minX + band.width * 0.2, dy: band.midY))
        let right = origin.withOffset(CGVector(dx: band.minX + band.width * 0.8, dy: band.midY))
        (toLeft ? right : left).press(forDuration: 0.05, thenDragTo: toLeft ? left : right, withVelocity: .slow, thenHoldForDuration: 0.1)
        usleep(PlayDrag.settle)
    }
}
