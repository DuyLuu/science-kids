import XCTest

/// SK-116 (designer 04/12 S9) on the built pack the app embeds (`content/.build/pack`), iPhone 16:
/// every card name of every Chơi `arrange_board` prints whole (no "…") and the mascot's bubble
/// prints its EN and VI lines whole; on `stack` the picture of each card shows whole.
///
/// The app measures what the eye cannot: with `-SKPlayProbe YES` every card face has an invisible
/// element `lesson.arrange.card.<key>.name` / `lesson.arrange.slot.<key>.name`, value
/// `whole|cut;fit85=whole|cut;shown=…;needs=…;width=…;word=fits|breaks;word85=fits|breaks` (the
/// name in three lines against the whole name, in the face's name column, at 1.0 and at the 0.85
/// the face shrinks to); a landscape `stack` face adds `….picture`, value
/// `ok|short;side=…;least=…`; the bubble has `lesson.play.message.first` / `.second`, value
/// `whole|cut;fit85=whole|cut;…`. `-SKOpenAtPlay YES` opens each lesson on Chơi (no Khởi động, no Học).
///
/// - `testEveryExplorerBoard`, `testEveryDiscovererBoard`, `testEveryScientistBoard`: the sweep
///   (criterion 1 and 2), one launch per lesson: the bank's names, every card put in its place
///   (the places' names, `stack` pictures), the bubble. All problems are listed at the end; until
///   the content is cut the Discoverer and Scientist sweeps are expected to list long names.
///   Criterion (pm 05/12, after tester vòng 1): what the child sees, `fit85=whole` and
///   `word85=fits` (the name prints whole once shrunk to 0.85); the 1.0 result is only listed.
///   The names still cut go to the attachment `SK116-cut-<group>` (and the log, `SK116 CUT`):
///   source file, card key, EN and VI with their lengths, for content-editor.
/// - The typical boards, the new layouts checked on screen (they pass whatever the names):
///   `testSK106Lesson6RowStrip`, `testSK106Lesson8AxisStaggered`, `testSK105Lesson7StackLandscape`,
///   `testSK098Lesson6ShortNamesWhole` (names already ≤ 18: whole), `testExplorerBubble`.
///
/// SK-166: the Discoverer and Scientist sweeps also check the bubble once checked (`messages.done`)
/// and print `SK116 CALIBRATION <group>`: the cards over `arrange_label_max_chars` (the machine's
/// `arrange_label_long`) shown whole or cut, and the longest names shown whole, so dev can set
/// the limit from what the screen shows.
///
/// SK-136 / SK-137: `SK116_TOPICS=<syllabus key>,<key>` (`TEST_RUNNER_SK116_TOPICS` on
/// xcodebuild's command line) narrows a sweep to the boards of those topics, so a content batch
/// re-measures only the boards it reworded (the whole Scientist sweep runs ~34 min).
///
/// Muted (`SKApp.make()`), Reduce Motion. Run once on iPhone 16.
@MainActor
final class SK116ArrangeLabelsUITests: XCTestCase {
    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = true
        pack = try Pack.load()
    }

    // MARK: Sweep

    func testEveryExplorerBoard() throws { try sweep("explorer") }
    func testEveryDiscovererBoard() throws { try sweep("discoverer") }
    func testEveryScientistBoard() throws { try sweep("scientist") }

    private func sweep(_ group: String) throws {
        let only = Set((ProcessInfo.processInfo.environment["SK116_TOPICS"] ?? "").split(separator: ",")
            .map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty })
        let boards = pack.arrangeLessons().filter { $0.group == group && (only.isEmpty || only.contains($0.topic)) }
        XCTAssertFalse(boards.isEmpty, "no \(group) arrange_board in the pack\(only.isEmpty ? "" : " for \(only.sorted())")")
        var problems: [String] = []
        var names = 0
        var cuts: [String] = []
        var calibration = Calibration(limit: Self.labelLimit(group))
        for board in boards {
            let found = check(board.lesson, name: "\(board.topic)/\(board.number) \(board.lesson.slug)", explorer: group == "explorer")
            problems += found.problems
            names += found.names
            cuts += cutList(board.lesson, group: group, probes: found.cut)
            calibration.add(board.lesson, cut: found.cut)
        }
        print("SK116 sweep \(group): \(boards.count) boards, \(names) names measured, \(problems.count) problems, \(cuts.count) names cut")
        if group != "explorer" { print("SK116 CALIBRATION \(group): \(calibration.summary)") }
        for problem in problems { print("SK116 \(problem)") }
        for cut in cuts { print("SK116 CUT \(cut)") }
        let attachment = XCTAttachment(string: (["file\tcard\tEN\tVI\tprobe"] + cuts).joined(separator: "\n"))
        attachment.name = "SK116-cut-\(group)"
        attachment.lifetime = .keepAlways
        add(attachment)
        XCTAssertTrue(problems.isEmpty, "\(group): \(problems.count) problems:\n" + problems.joined(separator: "\n"))
    }

    /// One board: opens it on Chơi, reads the probes of the bank, puts every card in its place,
    /// reads the probes of the places and the bubble. Returns what is cut.
    @discardableResult
    private func check(_ lesson: Pack.Lesson, name: String, explorer: Bool, shot: String? = nil)
        -> (problems: [String], names: Int, cut: [(id: String, value: String)]) {
        let app = launch(lesson)
        defer { app.terminate() }
        var problems: [String] = []
        guard A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20) else {
            return (["\(name): no board on Chơi; \(A2Lesson.screenNow(app))"], 0, [])
        }
        usleep(PlayDrag.settle)
        problems += bubble(app, name: name)
        if let shot { PackPlay.shot(self, "\(shot)-00-bank") }
        guard !explorer else { return (problems, 0, []) }
        var measured = 0
        let bank = probes(app, suffix: ".name", prefix: "lesson.arrange.card.")
        measured += bank.count
        var cut = bank.filter { !Self.seenWhole($0.value) }
        for (card, slot) in lesson.arrangePlaces { PackPlay.put(app, card: card, slot: slot) }
        usleep(PlayDrag.settle)
        if let shot { PackPlay.shot(self, "\(shot)-01-placed") }
        let places = probes(app, suffix: ".name", prefix: "lesson.arrange.slot.")
        measured += places.count
        cut += places.filter { !Self.seenWhole($0.value) }
        problems += cut.map { "\(name): \($0.id) \($0.value)" }
        let pictures = probes(app, suffix: ".picture", prefix: "lesson.arrange.slot.")
        problems += pictures.filter { !$0.value.hasPrefix("ok") }.map { "\(name): \($0.id) \($0.value)" }
        if lesson.playLayout == "stack" {
            XCTAssertEqual(pictures.count, places.count, "\(name): a picture probe per stack place")
        }
        XCTAssertGreaterThan(places.count, 0, "\(name): no place probe (is -SKPlayProbe on?)")
        // SK-166: the check, every place right: the bubble says `messages.done` (machine warning
        // `play_message_long`, e.g. *Dải Ngân Hà* done EN 80 > 78). A card's `feedback` is not
        // measured: on Discoverer and Scientist it is only read aloud, never in the bubble.
        let checkButton = app.buttons["lesson.arrange.check"].firstMatch
        if checkButton.exists, checkButton.isEnabled {
            checkButton.tap()
            _ = A2Lesson.element(app, "lesson.play.done").waitForExistence(timeout: 5)
            usleep(PlayDrag.settle)
            problems += bubble(app, name: "\(name) done")
            if let shot { PackPlay.shot(self, "\(shot)-02-done") }
        } else {
            problems.append("\(name): no check to tap after every card placed; \(A2Lesson.screenNow(app))")
        }
        return (problems, measured, cut)
    }

    /// SK-166: the machine's warning `arrange_label_long` against what the screen shows. For each
    /// card of a swept board (bank and place probes together): over `arrange_label_max_chars` of
    /// `content/rules.json` (EN or VI) or not, cut on screen or not; the longest name shown whole.
    /// Lets dev set the group's limit from measures, not from an estimate of the font.
    struct Calibration {
        let limit: (en: Int, vi: Int)?
        var overWhole = 0, overCut = 0, underCut = 0, underWhole = 0
        var longestWhole = (en: 0, vi: 0)

        mutating func add(_ lesson: Pack.Lesson, cut: [(id: String, value: String)]) {
            let play = lesson.raw["play"] as? [String: Any] ?? [:]
            let slots = play["slots"] as? [[String: Any]] ?? []
            let cutKeys = Set(cut.map { probe -> String in
                let id = String(probe.id.dropLast(".name".count))
                if id.hasPrefix("lesson.arrange.slot.") {
                    let slot = String(id.dropFirst("lesson.arrange.slot.".count))
                    return slots.first { $0["key"] as? String == slot }?["answer"] as? String ?? slot
                }
                return String(id.dropFirst("lesson.arrange.card.".count))
            })
            for card in play["cards"] as? [[String: Any]] ?? [] {
                guard let key = card["key"] as? String, let label = card["label"] as? [String: Any] else { continue }
                let en = (label["en"] as? String ?? "").count
                let vi = (label["vi"] as? String ?? "").count
                let over = limit.map { en > $0.en || vi > $0.vi } ?? false
                let isCut = cutKeys.contains(key)
                switch (over, isCut) {
                case (true, true): overCut += 1
                case (true, false): overWhole += 1
                case (false, true): underCut += 1
                case (false, false): underWhole += 1
                }
                if !isCut { longestWhole = (max(longestWhole.en, en), max(longestWhole.vi, vi)) }
            }
        }

        var summary: String {
            let rule = limit.map { "limit EN \($0.en) VI \($0.vi)" } ?? "no limit"
            return "\(rule); over the limit: \(overWhole) whole, \(overCut) cut; under: \(underWhole) whole, \(underCut) cut; "
                + "longest shown whole EN \(longestWhole.en) VI \(longestWhole.vi)"
        }
    }

    /// `<group>.authoring.arrange_label_max_chars` of `content/rules.json` (nil when absent).
    static func labelLimit(_ group: String) -> (en: Int, vi: Int)? {
        guard let root = try? Pack.repoRoot(),
              let data = try? Data(contentsOf: root.appendingPathComponent("content/rules.json")),
              let rules = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let max = ((rules[group] as? [String: Any])?["authoring"] as? [String: Any])?["arrange_label_max_chars"] as? [String: Any],
              let en = max["en"] as? Int, let vi = max["vi"] as? Int else { return nil }
        return (en, vi)
    }

    /// A name the child sees whole: whole once shrunk to 0.85, and no word broken at 0.85.
    static func seenWhole(_ value: String) -> Bool {
        value.contains("fit85=whole") && !value.contains("word85=breaks")
    }

    /// One line per cut card (bank and place of the same card once): source file, card key, EN and
    /// VI with their lengths (characters), the probes' values.
    private func cutList(_ lesson: Pack.Lesson, group: String, probes: [(id: String, value: String)]) -> [String] {
        let play = lesson.raw["play"] as? [String: Any] ?? [:]
        let cards = play["cards"] as? [[String: Any]] ?? []
        let slots = play["slots"] as? [[String: Any]] ?? []
        let file = sourceFile(group: group, slug: lesson.slug)
        var order: [String] = []
        var values: [String: [String]] = [:]
        for probe in probes {
            var key = probe.id.hasSuffix(".name") ? String(probe.id.dropLast(".name".count)) : probe.id
            if key.hasPrefix("lesson.arrange.slot.") {
                let slot = String(key.dropFirst("lesson.arrange.slot.".count))
                key = slots.first { $0["key"] as? String == slot }?["answer"] as? String ?? slot
            } else {
                key = String(key.dropFirst("lesson.arrange.card.".count))
            }
            if values[key] == nil { order.append(key) }
            values[key, default: []].append(probe.value)
        }
        return order.map { key in
            let label = cards.first { $0["key"] as? String == key }?["label"] as? [String: Any] ?? [:]
            let en = label["en"] as? String ?? "?"
            let vi = label["vi"] as? String ?? "?"
            return "\(file)\t\(key)\tEN \(en.count) \"\(en)\"\tVI \(vi.count) \"\(vi)\"\t\(values[key, default: []].joined(separator: " | "))"
        }
    }

    /// `content/<group>/<topic>/<NN>-<slug>.md`, relative to the repo (the slug when not found).
    private func sourceFile(group: String, slug: String) -> String {
        guard let root = try? Pack.repoRoot() else { return slug }
        let dir = root.appendingPathComponent("content/\(group)")
        let files = FileManager.default.enumerator(at: dir, includingPropertiesForKeys: nil)?.compactMap { $0 as? URL } ?? []
        guard let url = files.first(where: { $0.pathExtension == "md" && $0.deletingPathExtension().lastPathComponent.hasSuffix("-\(slug)") }) else {
            return slug
        }
        return String(url.path.dropFirst(root.path.count + 1))
    }

    private func bubble(_ app: XCUIApplication, name: String) -> [String] {
        let first = A2Lesson.element(app, "lesson.play.message.first")
        guard first.waitForExistence(timeout: 5) else { return ["\(name): no bubble probe"] }
        var problems: [String] = []
        let firstValue = first.value as? String ?? ""
        if !firstValue.contains("fit85=whole") { problems.append("\(name): bubble EN \(firstValue)") }
        let second = A2Lesson.element(app, "lesson.play.message.second")
        if firstValue.contains("second=true") {
            if !second.waitForExistence(timeout: 2) {
                problems.append("\(name): no bubble VI probe")
            } else if let value = second.value as? String, !value.contains("fit85=whole") {
                problems.append("\(name): bubble VI \(value)")
            }
        }
        return problems
    }

    private func probes(_ app: XCUIApplication, suffix: String, prefix: String) -> [(id: String, value: String)] {
        let query = app.descendants(matching: .any)
            .matching(NSPredicate(format: "identifier BEGINSWITH %@ AND identifier ENDSWITH %@", prefix, suffix))
        return query.allElementsBoundByIndex.map { ($0.identifier, $0.value as? String ?? "") }
    }

    private func launch(_ lesson: Pack.Lesson) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        return app
    }

    // MARK: Typical boards

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson, "lesson \(number) of \(topic) is not in the pack")
    }

    /// SK-106 lesson 6 (`row` 5, bank of 5): the strip, cards 96 wide in one row, the fourth
    /// peeking at the screen's edge; the names get a column of 86.
    func testSK106Lesson6RowStrip() throws {
        let lesson = try lesson(SK106ScientistTopic5UITests.topicKey, 6)
        XCTAssertEqual(lesson.playLayout, "row")
        let app = launch(lesson)
        defer { app.terminate() }
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20), A2Lesson.screenNow(app))
        usleep(PlayDrag.settle)
        expectStrip(app, cards: lesson.arrangeCards)
        PackPlay.shot(self, "sk116-sk106-l6-00-strip")
        app.terminate()
        check(lesson, name: "sk106/6", explorer: false, shot: "sk116-sk106-l6")
    }

    /// SK-106 lesson 8 (`axis` 5): places staggered on two rows (1, 3, 5 up; 2, 4 down), each
    /// 104 wide; the strip under it.
    func testSK106Lesson8AxisStaggered() throws {
        let lesson = try lesson(SK106ScientistTopic5UITests.topicKey, 8)
        XCTAssertEqual(lesson.playLayout, "axis")
        let app = launch(lesson)
        defer { app.terminate() }
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20), A2Lesson.screenNow(app))
        usleep(PlayDrag.settle)
        let slots = slotFrames(app, lesson)
        XCTAssertEqual(slots.count, 5)
        for (index, frame) in slots.enumerated() {
            XCTAssertGreaterThanOrEqual(frame.width, 102, "place \(index + 1) is 104 wide: \(frame)")
            if index > 0 {
                let up = index.isMultiple(of: 2)
                XCTAssertEqual(frame.minY < slots[index - 1].minY, up, "place \(index + 1) on the \(up ? "top" : "bottom") row: \(slots)")
            }
        }
        expectStrip(app, cards: lesson.arrangeCards)
        PackPlay.shot(self, "sk116-sk106-l8-00-staggered")
        app.terminate()
        check(lesson, name: "sk106/8", explorer: false, shot: "sk116-sk106-l8")
    }

    /// SK-105 lesson 7 (`stack` 5): places 150 wide at the right, a landscape face whose picture
    /// shows whole (criterion 3); the tiers' words keep the left.
    func testSK105Lesson7StackLandscape() throws {
        let lesson = try lesson(SK105ScientistTopic4UITests.topicKey, 7)
        XCTAssertEqual(lesson.playLayout, "stack")
        let app = launch(lesson)
        defer { app.terminate() }
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20), A2Lesson.screenNow(app))
        usleep(PlayDrag.settle)
        let window = app.windows.firstMatch.frame
        for frame in slotFrames(app, lesson) {
            XCTAssertGreaterThanOrEqual(frame.width, 147, "a stack place is 150 wide: \(frame)")
            XCTAssertGreaterThanOrEqual(frame.height, 55.5, "touch target: \(frame)")
            XCTAssertLessThanOrEqual(frame.maxX, window.maxX - 20, "inside the page: \(frame)")
        }
        app.terminate()
        let found = check(lesson, name: "sk105/7", explorer: false, shot: "sk116-sk105-l7")
        let pictures = found.problems.filter { $0.contains(".picture") }
        XCTAssertTrue(pictures.isEmpty, "every stack picture shows whole: \(pictures)")
    }

    /// SK-098 lesson 6: names already cut to EN ≤ 18 (pm 04/12): every name whole, bank and places.
    func testSK098Lesson6ShortNamesWhole() throws {
        let lesson = try lesson(SK098NatureUITests.topicKey, 6)
        let found = check(lesson, name: "sk098/6", explorer: false, shot: "sk116-sk098-l6")
        XCTAssertGreaterThan(found.names, 0, "names measured")
        XCTAssertTrue(found.problems.isEmpty, "\(found.problems)")
    }

    /// An Explorer board: no names on its cards; the bubble (3 + 3 lines) prints EN and VI whole.
    func testExplorerBubble() throws {
        let board = try XCTUnwrap(pack.arrangeLessons().first { $0.group == "explorer" }, "an Explorer arrange_board")
        let found = check(board.lesson, name: "\(board.topic)/\(board.number)", explorer: true, shot: "sk116-explorer")
        XCTAssertTrue(found.problems.isEmpty, "\(found.problems)")
    }

    // MARK: Helpers

    private func slotFrames(_ app: XCUIApplication, _ lesson: Pack.Lesson) -> [CGRect] {
        let keys = ((lesson.raw["play"] as? [String: Any])?["slots"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        return keys.map { A2Lesson.element(app, "lesson.arrange.slot.\($0)").frame }
    }

    /// The bank of 5–6 cards is one row of cards ~96 wide that runs past the screen's right edge.
    private func expectStrip(_ app: XCUIApplication, cards: [String], file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.bank").exists, "the strip; \(A2Lesson.screenNow(app))", file: file, line: line)
        let frames = cards.map { app.buttons["lesson.arrange.card.\($0)"].firstMatch.frame }
        guard let first = frames.first else { return }
        for frame in frames {
            XCTAssertEqual(frame.width, 96, accuracy: 1.5, "a strip card is 96 wide: \(frame)", file: file, line: line)
            XCTAssertEqual(frame.minY, first.minY, accuracy: 1, "one row: \(frames)", file: file, line: line)
        }
        let window = app.windows.firstMatch.frame
        XCTAssertGreaterThan(frames.map(\.maxX).max() ?? 0, window.maxX, "the last card is past the edge (the strip scrolls)", file: file, line: line)
    }
}
