import XCTest

/// SK-170 (nợ nhỏ cuối A5, A5g), part App, on the built pack the app embeds (flat
/// `content/.build/pack`; the app opens it through `SKApp.make()`). Text-only debt left by SK-168
/// and SK-169 (no app change, no Chơi or question format changed):
///
/// | Session | Lesson | Change |
/// | --- | --- | --- |
/// | A | `dai-duong` 01, 04, 06 q6 | Na's statement now right: `answer` true, `version` 2 (Quiz Đúng 2 → 5 of 11) |
/// | A | `dai-duong/02` q5 | asks where the river's salt goes (no longer the same idea as q4), `version` 2 |
/// | B | `khung-long/02` Học | example one in two whole sentences: "Some were chicken-sized. A T. rex was as big as a bus. Long-necked ones were even longer." (round 2), `explore` `version` 3 |
/// | B | `nao-bo/04` Học | example two names a cat: "A cat hears, then sees, then feels with whiskers." (round 2), `explore` `version` 2 |
/// | B | `am-thanh-quanh-ta/06` Học | `explore_echo` `fact` now the bat's click off the cliff (round 2), `explore` `version` 3 |
/// | B | `thoi-tiet/05` Chơi | mascot `messages.start` / `done` EN shortened (52 → 32, 58 → 31 chars), VI kept |
/// | C | Explorer `cay-quanh-em/07` q3 | "hard and grey" → "soft and yellow" (still false), `version` 3 |
///
/// - `testPackRebuiltForSK170`: no app; the rows above, plus every Discoverer `multi_choice` with
///   one right answer says "Pick the right answer or answers." (EN, 0 off; a VI line other than
///   SK-168's "Em chọn đáp án đúng (có thể nhiều hơn một)." is printed, not failed). Fails with
///   "(pack not rebuilt after SK-170?)" on an older pack. Versions are HEAD + 1 (`git show HEAD:`
///   of the `.md` files at `16ccaaa`).
/// - `testWeatherLesson5BubbleFits`: `thoi-tiet/05` opened right at Chơi in "Cả hai"
///   (`-SKTestProfile YES`); the bubble at the start and once every card is in its basket:
///   EN whole without shrinking (`whole;…`, the SK-170 criterion), VI whole once shrunk
///   (`fit85=whole`). `shown` / `needs` printed. Shots `sk170-w5-start`, `sk170-w5-done`.
/// - `testExplorerFlowersLesson7ToReward`: Explorer `cay-quanh-em/07` from Khởi động to Thưởng,
///   all right (`ExplorerBatch.playToReward`, as SK-165). Shots `sk170-c7-*`.
///
/// Lessons are found by syllabus key and slug, never by index. Muted (`SKApp.make()`, SK-113),
/// English interface, Reduce Motion, probes on. Run once on iPhone 16.
@MainActor
final class SK170SmallDebtUITests: XCTestCase {
    static let oceansKey = SK117DiscovererPlayUITests.oceansKey
    static let dinosaursKey = SK169DiscovererPlayVarietyUITests.dinosaursKey
    static let brainKey = SK169DiscovererPlayVarietyUITests.brainKey
    static let weatherKey = SK169DiscovererPlayVarietyUITests.weatherKey
    static let soundKey = SK117DiscovererPlayUITests.soundKey
    static let explorerPlantsKey = SK163ExplorerE3UITests.plantsKey

    static let rebuilt = "(pack not rebuilt after SK-170?)"
    static let pickRightEN = SK168DiscovererDebtUITests.pickRightEN
    static let pickRightVI = SK168DiscovererDebtUITests.pickRightVI
    /// pm (ticket SK-170 Tiêu chí): Quiz `dai-duong` Đúng ≥ 4.
    static let oceansQuizTrueAtLeast = 4

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = true
        pack = try Pack.load()
    }

    // MARK: The pack

    func testPackRebuiltForSK170() throws {
        let rebuilt = Self.rebuilt

        // A: dai-duong q6 of 01, 04, 06 — Na is right now.
        let naRight: [(slug: String, name: String, statement: String)] = [
            ("day-bien-co-gi", "dai-duong/01", "Near the beach, the floor is flat sand. Far out, it has mountains."),
            ("ran-san-ho", "dai-duong/04", "Coral stays in one place and has branches. It is made of tiny animals."),
            ("ca-voi-va-rua-bien-di-xa", "dai-duong/06", "I saw a sea turtle on the beach. Mothers come ashore to lay eggs."),
        ]
        for (slug, name, statement) in naRight {
            guard let q6 = try lesson(Self.oceansKey, slug: slug).item("q6") else { XCTFail("\(name): no q6"); continue }
            XCTAssertEqual(q6.format, "true_false", "\(name) q6 true_false")
            XCTAssertEqual(q6.raw["answer"] as? Bool, true, "\(name) q6: Na is right (answer true) \(rebuilt)")
            XCTAssertEqual(q6.raw["version"] as? Int, 2, "\(name) q6 version 2 \(rebuilt)")
            XCTAssertEqual((q6.raw["statement"] as? [String: Any])?["en"] as? String, statement, "\(name) q6 statement \(rebuilt)")
            XCTAssertNotNil((q6.raw["statement"] as? [String: Any])?["vi"] as? String, "\(name) q6 statement VI")
        }

        // A: dai-duong/02 q5 asks where the salt goes.
        let salt = try lesson(Self.oceansKey, slug: "vi-sao-nuoc-bien-man")
        if let q5 = salt.item("q5") {
            XCTAssertEqual(q5.format, "true_false", "dai-duong/02 q5 true_false (format kept)")
            XCTAssertEqual(q5.prompt, "A river flows into the sea. The salt it carries stays there.", "dai-duong/02 q5 prompt \(rebuilt)")
            XCTAssertEqual(q5.raw["version"] as? Int, 2, "dai-duong/02 q5 version 2 \(rebuilt)")
            XCTAssertEqual(q5.raw["answer"] as? Bool, true, "dai-duong/02 q5 answer kept true")
            XCTAssertNotEqual(q5.prompt, salt.item("q4")?.prompt, "dai-duong/02 q4 and q5 ask two things")
        } else {
            XCTFail("dai-duong/02: no q5")
        }

        // A: Quiz Đúng/Sai of the whole topic (Khởi động left out).
        var rows: [String] = []
        var right = 0, wrong = 0
        for (number, entry) in pack.lessons(ofTopic: Self.oceansKey) {
            for item in entry.quiz where item.format == "true_false" {
                let answer = item.raw["answer"] as? Bool ?? false
                if answer { right += 1 } else { wrong += 1 }
                rows.append("\(number) \(item.key) \(answer ? "Đúng" : "Sai")")
            }
        }
        print("SK170 dai-duong Quiz true_false: Đúng \(right) · Sai \(wrong) — " + rows.joined(separator: " · "))
        XCTAssertGreaterThanOrEqual(right, Self.oceansQuizTrueAtLeast,
                                    "dai-duong Quiz Đúng \(right) · Sai \(wrong), want Đúng ≥ \(Self.oceansQuizTrueAtLeast) \(rebuilt)")

        // B: Học examples and `explore` versions.
        let kinds = try lesson(Self.dinosaursKey, slug: "khung-long-la-gi")
        XCTAssertEqual(exploreVersion(kinds), 3, "khung-long/02 explore version 3 \(rebuilt)")
        let kindsExample = example(kinds, group: "explore_kinds", 0)
        XCTAssertEqual(kindsExample, "Some were chicken-sized. A T. rex was as big as a bus. Long-necked ones were even longer.",
                       "khung-long/02 example one \(rebuilt)")
        let senses = try lesson(Self.brainKey, slug: "giac-quan-cua-con-vat")
        XCTAssertEqual(exploreVersion(senses), 2, "nao-bo/04 explore version 2 \(rebuilt)")
        XCTAssertEqual(example(senses, group: "explore_like_you", 1), "A cat hears, then sees, then feels with whiskers.",
                       "nao-bo/04 example two (a cat, far → near) \(rebuilt)")
        let echo = try lesson(Self.soundKey, slug: "doi-va-ca-heo-nhin-bang-am-thanh")
        XCTAssertEqual(exploreVersion(echo), 3, "am-thanh-quanh-ta/06 explore version 3 \(rebuilt)")

        // B: thoi-tiet/05 mascot EN ≤ 40 chars.
        let slides = try lesson(Self.weatherKey, slug: "sat-lo-dat-va-lu-quet")
        for key in ["start", "done"] {
            let en = message(slides, key) ?? ""
            print("SK170 thoi-tiet/05 messages.\(key) EN \(en.count) chars: \"\(en)\" · VI \(message(slides, key, "vi")?.count ?? 0) chars")
            XCTAssertFalse(en.isEmpty, "thoi-tiet/05 messages.\(key) EN")
            XCTAssertLessThanOrEqual(en.count, 40, "thoi-tiet/05 messages.\(key) EN \"\(en)\" \(en.count) chars \(rebuilt)")
            XCTAssertNotNil(message(slides, key, "vi"), "thoi-tiet/05 messages.\(key) VI")
        }

        // Every Discoverer multi_choice with one right answer says the standard line.
        var checked = 0, single = 0
        var off: [String] = []
        var offVI: [String] = []
        for topic in try pack.syllabusTopics("discoverer") {
            for (number, entry) in pack.lessons(ofTopic: topic.key) {
                for item in entry.warmup + entry.quiz where item.format == "multi_choice" {
                    checked += 1
                    guard item.rightKeys.count == 1 else { continue }
                    single += 1
                    let instruction = item.raw["instruction"] as? [String: Any]
                    let en = instruction?["en"] as? String ?? ""
                    let vi = instruction?["vi"] as? String ?? ""
                    if en != Self.pickRightEN {
                        off.append("\(topic.key) \(number) \(entry.slug) \(item.key): \"\(en)\" / \"\(vi)\"")
                    } else if vi != Self.pickRightVI {
                        offVI.append("\(topic.key) \(number) \(entry.slug) \(item.key): VI \"\(vi)\"")
                    }
                }
            }
        }
        print("SK170 multi_choice Discoverer: \(checked) checked, \(single) with one right answer, \(single - off.count)/\(single) say \"\(Self.pickRightEN)\", \(off.count) off; VI other than \"\(Self.pickRightVI)\" (reported, not failed): \(offVI)")
        XCTAssertGreaterThan(single, 0, "Discoverer has multi_choice questions with one right answer")
        XCTAssertEqual(off, [], "multi_choice with one right answer not saying \"\(Self.pickRightEN)\" \(rebuilt)")

        // C: Explorer cay-quanh-em/07 q3.
        let flowers = try lesson(Self.explorerPlantsKey, slug: "hoa-nhieu-mau-nhieu-hinh")
        if let q3 = flowers.item("q3") {
            XCTAssertEqual(q3.format, "true_false", "cay-quanh-em/07 q3 true_false")
            XCTAssertEqual(q3.prompt, "These petals are soft and yellow.", "cay-quanh-em/07 q3 prompt \(rebuilt)")
            XCTAssertEqual(q3.raw["version"] as? Int, 3, "cay-quanh-em/07 q3 version 3 \(rebuilt)")
            XCTAssertEqual(q3.raw["answer"] as? Bool, false, "cay-quanh-em/07 q3 still false")
        } else {
            XCTFail("cay-quanh-em/07: no q3")
        }
    }

    // MARK: thoi-tiet/05 bubble

    func testWeatherLesson5BubbleFits() throws {
        let slides = try lesson(Self.weatherKey, slug: "sat-lo-dat-va-lu-quet")
        let cards = slides.sortCards
        let groups = Set(cards.map(\.group))
        XCTAssertEqual(groups.count, 3, "thoi-tiet/05: three baskets")
        guard !cards.isEmpty else { XCTFail("thoi-tiet/05: no basket card"); return }

        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", slides.id, "-SKOpenAtPlay", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        defer { app.terminate() }

        XCTAssertTrue(ExplorerBatch.waitAnyBasket(app, groups), "thoi-tiet/05: a basket; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        var problems = bubble(app, name: "start")
        PackPlay.shot(self, "sk170-w5-start")

        PlayDrag.sortAll(app, cards, slug: slides.slug, tapDone: false)
        usleep(PlayDrag.settle)
        problems += bubble(app, name: "done")
        PackPlay.shot(self, "sk170-w5-done")
        XCTAssertEqual(problems, [], "thoi-tiet/05 bubble " + problems.joined(separator: "; "))
    }

    /// EN (`.first`) whole at 1.0 (no shrink); VI (`.second`, "Cả hai") whole at 0.85.
    private func bubble(_ app: XCUIApplication, name: String) -> [String] {
        let first = A2Lesson.element(app, "lesson.play.message.first")
        guard first.waitForExistence(timeout: 5) else { return ["\(name): no bubble probe (is -SKPlayProbe on?)"] }
        var problems: [String] = []
        let firstValue = first.value as? String ?? ""
        if !firstValue.hasPrefix("whole;") { problems.append("\(name): EN needs shrinking \(firstValue)") }
        var secondValue = "none"
        if firstValue.contains("second=true") {
            let second = A2Lesson.element(app, "lesson.play.message.second")
            if second.waitForExistence(timeout: 2) {
                secondValue = second.value as? String ?? ""
                if !secondValue.contains("fit85=whole") { problems.append("\(name): VI cut at 0.85 \(secondValue)") }
            } else {
                problems.append("\(name): no bubble VI probe")
            }
        } else {
            problems.append("\(name): the bubble shows no VI line (\(firstValue))")
        }
        print("SK170 bubble thoi-tiet/05 \(name): EN \(firstValue) · VI \(secondValue)")
        return problems
    }

    // MARK: Explorer cay-quanh-em/07

    func testExplorerFlowersLesson7ToReward() throws {
        let flowers = try lesson(Self.explorerPlantsKey, slug: "hoa-nhieu-mau-nhieu-hinh")
        XCTAssertEqual(flowers.item("q3")?.prompt, "These petals are soft and yellow.", "cay-quanh-em/07 q3 \(Self.rebuilt)")
        ExplorerBatch.playToReward(flowers, test: self, shots: "sk170-c7", name: "cay-quanh-em/07")
    }

    // MARK: Helpers

    private func lesson(_ topic: String, slug: String) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.lesson.slug == slug }?.lesson,
                      "lesson \(slug) of \(topic) is not in content/.build/pack")
    }

    private func message(_ lesson: Pack.Lesson, _ key: String, _ language: String = "en") -> String? {
        ((ExplorerBatch.play(lesson)["messages"] as? [String: Any])?[key] as? [String: Any])?[language] as? String
    }

    /// The `version` of the Học `explore_groups` block.
    private func exploreVersion(_ lesson: Pack.Lesson) -> Int? {
        lesson.learn.first { $0["type"] as? String == "explore_groups" }?["version"] as? Int
    }

    /// The EN example `index` of the Học page `group`.
    private func example(_ lesson: Pack.Lesson, group: String, _ index: Int) -> String? {
        let explore = lesson.learn.first { $0["type"] as? String == "explore_groups" }
        let page = (explore?["groups"] as? [[String: Any]] ?? []).first { $0["key"] as? String == group }
        let examples = page?["examples"] as? [[String: Any]] ?? []
        return examples.indices.contains(index) ? examples[index]["en"] as? String : nil
    }
}
