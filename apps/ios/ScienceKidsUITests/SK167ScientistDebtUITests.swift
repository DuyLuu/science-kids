import XCTest

/// SK-167 (nợ Scientist sau viết lại, A5d), part App, on the built pack the app embeds (flat
/// `content/.build/pack` `baaf45b88775` for the readers here; the app opens the split tree
/// `pack-split/remote` `bde69d653cff` through `SKApp.make()`; SK-167 vòng 2 build).
///
/// - `testPackRebuiltForSK167`: no app; the marks of the SK-167 content in the pack. #9
///   `trai-dat-dang-nong-len`: lesson 4 q4 `version` 2, `q4_fur` "Fish moving into warmer water"
///   (vòng 2, tester 11/12: wrong, no fur in its EN or VI label; the key is kept), no line the
///   child hears or reads, EN or VI, says an animal grows thicker fur (the old "Every animal growing
///   thicker fur" / "Con vật nào cũng mọc lông dày hơn" must match `lamarckEN` / `lamarckVI`); q1 `q1_float`, q3 `version` 2; paragraph 5 "the algae return". Lesson 8 q5 `version` 2 asks
///   the positive way ("A peat bog stays wet all year"), right answer `q5_locked`, no "drain"
///   anywhere; paragraph 2 the fizzy drink; paragraph 5 lead "Nature's carbon stores can grow
///   again.", paragraph 1 ends with the lead question "Where else is carbon kept?". Lesson 1
///   paragraph 2 the three coals, q5 `version` 2; lesson 7 paragraph 5 ends "rain fills it up
///   again." (vòng 2), paragraph 1 ends "Where does that push come from?", no `ruler` material,
///   q3 `version` 2; lesson 6 q4 the new `instruction`.
///   `lich-su-trai-dat-va-su-song/03` (syllabus key `new-earth-history-and-life`) key point 3
///   "faraway". `sao-hoa-co-su-song-khong` w3
///   `w3_earth_middle` is the picture of `mat-troi-o-giua` paragraph 2 (its `same_as` root since
///   SK-166). Fails with "(pack not rebuilt after SK-167?)" on an older pack.
/// - `testLesson4ToReward`, `testLesson8ToReward`: #9 lessons 4 and 8 from Khởi động to Thưởng
///   (`PackPlay.scientistToReward`, Tổng kết read against the pack); shots of lesson 4 q4 (the new
///   `q4_fur` choice) and lesson 8 q5 (the wet bog) before they are answered:
///   `sk167-l4-04-quiz-q4`, `sk167-l8-04-quiz-q5`.
/// - `testMarsWarmupEarthMiddlePicture`: `sao-hoa-co-su-song-khong` Khởi động to w3, shot
///   `sk167-mars-w3` with the choice `w3_earth_middle` on screen (picture by `same_as` from
///   `mat-troi-o-giua` `learn.read.read_p2`).
/// - `testChangedParagraphsWithVIFit`: SK-129 fit (`PackPlay.readFit`, VI on, default text size)
///   on the seven paragraphs reworded by content-editor I: #9 lesson 1 p2, 4 p5, 7 p1, 7 p5, 8 p1,
///   8 p2, 8 p5;
///   one `SK102 fit` line each, a summary `sk167-fit-summary`; fails for one that needs a scroll.
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here. Muted
/// (`SKApp.make()`, SK-113), English interface, Song ngữ test profile, Reduce Motion, probes on
/// (`PlayDrag.probe`). Run once on iPhone 16.
@MainActor
final class SK167ScientistDebtUITests: XCTestCase {
    static let warmingTopic = SK110ScientistTopic9UITests.topicKey
    static let marsTopic = SK102ScientistTopic1UITests.topicKey
    /// Syllabus keys (`content/syllabus.json` `topics[].key`), not the content folder slugs:
    /// `Pack.lessons(ofTopic:)` reads them (vòng 2: the folder slug found no lesson).
    static let historyTopic = "new-earth-history-and-life" // folder lich-su-trai-dat-va-su-song

    /// The old `q4_fur` label and its kind, EN and VI (vòng 2: "growing thicker" was missed).
    static let lamarckEN = "\\bgrow(s|n|ing)?\\s+(a\\s+)?thick(er)?\\b|\\bthicker\\s+(fur|coat|hair)|to keep warm"
    static let lamarckVI = "mọc\\s+(thêm\\s+)?lông\\s+dày|lông\\s+dày\\s+(hơn|lên)|tự\\s+(mọc|đổi)\\s+lông|để\\s+giữ\\s+ấm"

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    // MARK: The pack

    func testPackRebuiltForSK167() throws {
        continueAfterFailure = true
        let rebuilt = "(pack not rebuilt after SK-167?)"

        // #9/04: q4 without Lamarck, q1 and q3 rebuilt, paragraph 5 the algae.
        let creatures = try warming(4)
        let fur = try XCTUnwrap(creatures.item("q4"), "#9/04: q4")
        XCTAssertEqual(fur.raw["version"] as? Int, 2, "#9/04 q4 version 2 \(rebuilt)")
        // Vòng 2 (tester 11/12): q4_fur is no longer about fur at all; key and version 2 kept.
        XCTAssertEqual(option(fur, "q4_fur"), "Fish moving into warmer water", "#9/04 q4_fur vòng 2 \(rebuilt)")
        XCTAssertTrue(fur.optionKeys.contains("q4_fur"), "#9/04 q4 keeps the key q4_fur")
        XCTAssertFalse(fur.rightKeys.contains("q4_fur"), "#9/04 q4_fur is a wrong choice")
        let furEN = option(fur, "q4_fur") ?? "", furVI = option(fur, "q4_fur", "vi") ?? ""
        XCTAssertNil(furEN.range(of: "\\bfur", options: [.regularExpression, .caseInsensitive]), "#9/04 q4_fur EN without fur: \(furEN)")
        XCTAssertFalse(furVI.lowercased().contains("lông"), "#9/04 q4_fur VI without lông: \(furVI)")
        // The patterns catch the old label (vòng 1 missed "growing thicker").
        XCTAssertTrue(Self.matches("Every animal growing thicker fur", Self.lamarckEN), "lamarckEN catches the old EN label")
        XCTAssertTrue(Self.matches("Con vật nào cũng mọc lông dày hơn", Self.lamarckVI), "lamarckVI catches the old VI label")
        let lamarck = texts(creatures.raw, "en").filter { Self.matches($0, Self.lamarckEN) }
            + texts(creatures.raw, "vi").filter { Self.matches($0, Self.lamarckVI) }
        XCTAssertEqual(lamarck, [], "#9/04: no line the child hears or reads (EN, VI) says an animal grows thicker fur \(rebuilt)")
        XCTAssertEqual(option(try XCTUnwrap(creatures.item("q1")), "q1_float"), "They swim away to cooler water", "#9/04 q1_float \(rebuilt)")
        XCTAssertEqual(creatures.item("q3")?.raw["version"] as? Int, 2, "#9/04 q3 version 2 \(rebuilt)")
        XCTAssertTrue(paragraph(creatures, 5).contains("the algae return"), "#9/04 paragraph 5 \(rebuilt)")

        // #9/08: q5 the positive way, the fizzy drink, the lead of paragraph 5.
        let stores = try warming(8)
        let bog = try XCTUnwrap(stores.item("q5"), "#9/08: q5")
        XCTAssertEqual(bog.raw["version"] as? Int, 2, "#9/08 q5 version 2 \(rebuilt)")
        XCTAssertEqual(bog.prompt, "A peat bog stays wet all year. What happens to its carbon?", "#9/08 q5 \(rebuilt)")
        XCTAssertEqual(bog.rightKeys, ["q5_locked"], "#9/08 q5: right answer q5_locked")
        let drain = texts(stores.raw, "en").filter { $0.range(of: "\\bdrain", options: [.regularExpression, .caseInsensitive]) != nil }
        XCTAssertEqual(drain, [], "#9/08: no bog drained \(rebuilt)")
        XCTAssertTrue(paragraph(stores, 1).hasSuffix("Where else is carbon kept?"), "#9/08 paragraph 1 lead question \(rebuilt)")
        XCTAssertTrue(paragraph(stores, 2).contains("like gas in a fizzy drink"), "#9/08 paragraph 2 \(rebuilt)")
        XCTAssertTrue(paragraph(stores, 5).hasPrefix("Nature's carbon stores can grow again."), "#9/08 paragraph 5 lead \(rebuilt)")

        // #9/01, #9/06, #9/07.
        let fuels = try warming(1)
        XCTAssertTrue(paragraph(fuels, 2).contains("soft brown coal, then black coal, then shiny coal"), "#9/01 paragraph 2 \(rebuilt)")
        XCTAssertEqual(fuels.item("q5")?.raw["version"] as? Int, 2, "#9/01 q5 version 2 \(rebuilt)")
        let wind = try warming(6)
        let instruction = (wind.item("q4")?.raw["instruction"] as? [String: Any])?["en"] as? String
        XCTAssertEqual(instruction, "Pick the right answer or answers.", "#9/06 q4 instruction \(rebuilt)")
        let water = try warming(7)
        // Vòng 2 (content-editor I): "rain keeps it full." softened to "rain fills it up again.".
        XCTAssertTrue(paragraph(water, 5).hasSuffix("but rain fills it up again."), "#9/07 paragraph 5 \(rebuilt)")
        // Vòng 2 (K5): a lead question closes paragraph 1 of #9/07 and #9/08.
        XCTAssertTrue(paragraph(water, 1).hasSuffix("Where does that push come from?"), "#9/07 paragraph 1 lead question \(rebuilt)")
        XCTAssertFalse(water.materialIds.contains("ruler"), "#9/07: no ruler \(water.materialIds) \(rebuilt)")
        XCTAssertEqual(water.item("q3")?.raw["version"] as? Int, 2, "#9/07 q3 version 2 \(rebuilt)")

        // lich-su/03 key point 3 (two words changed).
        let layers = try lesson(Self.historyTopic, 3)
        XCTAssertEqual(layers.keyPoints.last, "Rocks in faraway places usually hold fossils in the same order.",
                       "lich-su/03 key point 3 \(rebuilt)")

        // sao-hoa w3_earth_middle: the picture of mat-troi-o-giua paragraph 2 (SK-166 same_as root).
        let mars = try pack.lesson("sao-hoa-co-su-song-khong")
        let earthMiddle = try XCTUnwrap(mars.item("w3"), "sao-hoa: w3")
        let asset = imageAsset(of: earthMiddle, "w3_earth_middle")
        let middle = try pack.lesson("mat-troi-o-giua")
        XCTAssertNotNil(asset, "w3_earth_middle has a picture")
        XCTAssertEqual(asset, paragraphImageAsset(middle, 2), "w3_earth_middle is mat-troi-o-giua read_p2")
    }

    // MARK: Two lessons to Thưởng

    func testLesson4ToReward() throws {
        let creatures = try warming(4)
        XCTAssertEqual(creatures.item("q4")?.raw["version"] as? Int, 2, "#9/04 q4 rebuilt (pack not rebuilt after SK-167?)")
        PackPlay.scientistToReward(creatures, test: self, shotPrefix: "sk167-l4", checkRecap: true, quizShots: ["q4"])
    }

    func testLesson8ToReward() throws {
        let stores = try warming(8)
        XCTAssertEqual(stores.item("q5")?.raw["version"] as? Int, 2, "#9/08 q5 rebuilt (pack not rebuilt after SK-167?)")
        XCTAssertEqual(stores.playLayout, "cycle", "#9/08 plays a cycle board")
        PackPlay.scientistToReward(stores, test: self, shotPrefix: "sk167-l8", checkRecap: true, quizShots: ["q5"])
    }

    // MARK: The same_as root of SK-166

    func testMarsWarmupEarthMiddlePicture() throws {
        let mars = try pack.lesson("sao-hoa-co-su-song-khong")
        XCTAssertEqual(try pack.topicKey(of: mars), Self.marsTopic)
        XCTAssertTrue(mars.warmup.contains { $0.key == "w3" }, "sao-hoa: Khởi động w3")
        let app = PackPlay.launch(openLesson: mars.id)
        defer { app.terminate() }
        for item in mars.warmup {
            if item.key == "w3" {
                let choice = A2Lesson.element(app, "lesson.choice.w3_earth_middle")
                XCTAssertTrue(choice.waitForExistence(timeout: 20), "w3 with w3_earth_middle; \(A2Lesson.screenNow(app))")
                usleep(800_000) // the choice pictures load
                print("SK167 w3_earth_middle: label \"\(choice.label)\", frame \(choice.frame)")
                PackPlay.shot(self, "sk167-mars-w3")
                PackPlay.answerRight(item, in: app)
                return
            }
            PackPlay.answerRight(item, in: app, timeout: 20)
            A2Lesson.next(app)
        }
        XCTFail("Khởi động ended before w3")
    }

    // MARK: Fit of the reworded paragraphs

    func testChangedParagraphsWithVIFit() throws {
        continueAfterFailure = true
        // Vòng 3: 7 p1 and 8 p1 gained a lead question in vòng 2, so they are measured too.
        let changed: [(lesson: Int, paragraphs: Set<Int>)] = [(1, [2]), (4, [5]), (7, [1, 5]), (8, [1, 2, 5])]
        var measured: [PackPlay.ReadFit] = []
        for (number, paragraphs) in changed {
            let lesson = try warming(number)
            measured += PackPlay.readFit(lesson, name: "\(Self.warmingTopic) lesson \(number)", paragraphs: paragraphs,
                                         test: self, shotPrefix: "sk167-fit-l\(number)")
        }
        XCTAssertEqual(measured.count, 7, "seven reworded paragraphs measured")
        let summary = "SK102 fit summary, \(measured.count) paragraphs, tightest first:\n"
            + measured.sorted { $0.gap < $1.gap }.map(\.line).joined(separator: "\n")
        print(summary)
        let attachment = XCTAttachment(string: summary)
        attachment.name = "sk167-fit-summary"
        attachment.lifetime = .keepAlways
        add(attachment)
        for fit in measured where !fit.fits {
            XCTFail("needs a scroll at the default text size: \(fit.line)")
        }
    }

    // MARK: Helpers

    private func warming(_ number: Int) throws -> Pack.Lesson { try lesson(Self.warmingTopic, number) }

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }

    private func options(_ item: Pack.Item) -> [[String: Any]] { item.raw["options"] as? [[String: Any]] ?? [] }

    /// The `language` label of the choice `key`.
    private func option(_ item: Pack.Item, _ key: String, _ language: String = "en") -> String? {
        (options(item).first { $0["key"] as? String == key }?["label"] as? [String: Any])?[language] as? String
    }

    static func matches(_ text: String, _ pattern: String) -> Bool {
        text.range(of: pattern, options: [.regularExpression, .caseInsensitive]) != nil
    }

    private func imageAsset(of item: Pack.Item, _ key: String) -> String? {
        (options(item).first { $0["key"] as? String == key }?["image"] as? [String: Any])?["asset"] as? String
    }

    private func paragraphs(_ lesson: Pack.Lesson) -> [[String: Any]] {
        (lesson.learn.first { $0["type"] as? String == "read_passage" }?["paragraphs"] as? [[String: Any]]) ?? []
    }

    /// The EN text of paragraph `number` (1-based) of Đọc, "" when missing.
    private func paragraph(_ lesson: Pack.Lesson, _ number: Int) -> String {
        let texts = lesson.paragraphTexts
        return texts.indices.contains(number - 1) ? texts[number - 1].en : ""
    }

    private func paragraphImageAsset(_ lesson: Pack.Lesson, _ number: Int) -> String? {
        let all = paragraphs(lesson)
        guard all.indices.contains(number - 1) else { return nil }
        return (all[number - 1]["image"] as? [String: Any])?["asset"] as? String
    }

    /// Every `language` line of a lesson (`{"en": …, "vi": …}` anywhere in it), the unread
    /// `examples` left out.
    private func texts(_ value: Any, _ language: String) -> [String] {
        if let object = value as? [String: Any] {
            let own = (object[language] as? String).map { [$0] } ?? []
            return own + object.filter { $0.key != "examples" }.values.flatMap { texts($0, language) }
        }
        if let array = value as? [Any] { return array.flatMap { texts($0, language) } }
        return []
    }
}
