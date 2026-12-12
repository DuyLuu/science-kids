import XCTest

/// SK-169 (đa dạng dạng Chơi và lộ trình Discoverer, A5f), part App, on the built pack the app
/// embeds (flat `content/.build/pack`; the app opens it through `SKApp.make()`). Six
/// content-editor sessions (A–F) traded basket games for boards where the order, cycle or axis is
/// real, rebuilt two capstones, and changed one question format per pair of lessons that shared a
/// six-format quiz (no app change: the engine already plays `row`, `cycle`, `axis`, baskets).
///
/// Chơi changed (syllabus key · number · slug → new Chơi):
///
/// | Session | Lesson | New Chơi |
/// | --- | --- | --- |
/// | A | `rocks-and-soils` 6 `da-bi-bao-mon-theo-thoi-gian` | `row` 3 (crack → pieces → carried) |
/// | A | `rocks-and-soils` 8 `dat-gom-nhung-gi` | `axis` 3 Big grains ↔ Tiny grains |
/// | A | `rocks-and-soils` 11 `nuoc-tham-qua-dat-nao-nhanh-hon` | `row` 4 (ask → guess → pour → again) |
/// | B | `new-dinosaurs` 3 `hoa-thach-ke-chuyen-khung-long` | `row` 4, `arrange_s1` fixed (bones in mud) |
/// | C | `new-brain` 4 `giac-quan-cua-con-vat` | `cycle` 4 (vòng 2: listen → eyes → whiskers → legs), `arrange_s1` fixed; capstone (`tier: 4`) |
/// | D | `new-weather` 2 `giong-sam-va-set` | `row` 3 (hot day → cloud tower → lightning) |
/// | D | `new-weather` 4 `lu-lut-va-han-han` | `row` → `axis` 4 Too little ↔ Too much water, `arrange_s1` fixed |
/// | D | `new-weather` 5 `sat-lo-dat-va-lu-quet` | baskets 2 → 3 (Typhoon · Flood · Landslide), 8 cards; capstone |
///
/// - `testPackRebuiltForSK169`: no app. (1) Each Chơi above: `type`, `layout`, `version` 2, the
///   places' answers in order, the fixed place, no basket or card of the other game left, every
///   card the child puts with a `feedback` EN + VI; the axis ends. (2) Each question whose format
///   changed (rounds 1 of A–F): the new `format` and `version` (HEAD + 1). (3) The ten topics the
///   ticket touched, in the pack: no two lessons in a row with the same six quiz formats (R3);
///   at least `min_play_types` Chơi forms (type + layout, R2); every `required_formats` format
///   (R3); three warm-up questions in at least two formats (R5); two lessons in a row with the
///   same Chơi only where pm accepted it (R2: `rocks-and-soils` 1–2, 4–5, 9–10;
///   `new-earth-surface` 1–2). (4) `## Lộ trình` of the topic files (`content/discoverer/*/_topic.md`;
///   tier and capstone are not in the pack): the changed lessons' `play`, `thinking_tool`, and the
///   last lesson of every touched topic `tier: 4` + `capstone: true` (but `new-breathing`, pm
///   accepted). Fails with "(pack not rebuilt after SK-169?)" on an older pack.
/// - `testBrainLesson4CycleToReward`, `testWeatherLesson4AxisToReward`,
///   `testWeatherLesson5CapstoneBasketsToReward`, `testRocksLesson11RowFourToReward`,
///   `testDinosaursLesson3RowFixedToReward`: one lesson of each new kind from Khởi động to Thưởng
///   (Song ngữ profile, VI on). Chơi: the bubble at the start, then one wrong move (a board: two
///   free cards swapped and checked, both hop back; baskets: one card into a wrong small basket),
///   the bubble again, then every card right, the bubble once done. Each bubble line is measured
///   once shrunk to 0.85 (`lesson.play.message.first` / `.second`, `fit85=whole`, as SK-168): a cut
///   line fails the test at the end. The quiz all right (the changed question shot first), Tổng
///   kết read against the pack (`PackPlay.recapToRewardCheckingPack`), Thưởng. Shots `sk169-<tag>-*`.
///
/// Lessons are found by syllabus key and slug (`rocks-and-soils` keeps archived lessons in the
/// pack), never by index or `order`. Answers and cards are read from the pack. Muted
/// (`SKApp.make()`, SK-113), English interface, Reduce Motion, probes on. Run once on iPhone 16.
@MainActor
final class SK169DiscovererPlayVarietyUITests: XCTestCase {
    static let rocksKey = "rocks-and-soils"
    static let dinosaursKey = "new-dinosaurs"
    static let earthKey = "new-earth-surface"
    static let brainKey = "new-brain"
    static let breathingKey = "new-breathing"
    static let weatherKey = "new-weather"
    static let oceansKey = SK117DiscovererPlayUITests.oceansKey
    static let riversKey = SK117DiscovererPlayUITests.riversKey
    static let waterKey = SK117DiscovererPlayUITests.waterKey
    static let plantsKey = SK117DiscovererPlayUITests.plantsKey

    static let rebuilt = "(pack not rebuilt after SK-169?)"

    /// The ten topics SK-169 touched: syllabus key and content folder (for `_topic.md`).
    static let touched: [(key: String, folder: String)] = [
        (rocksKey, "da-va-dat"), (dinosaursKey, "khung-long"), (earthKey, "be-mat-trai-dat"),
        (brainKey, "nao-bo-va-giac-quan"), (breathingKey, "ho-hap"), (weatherKey, "thoi-tiet-va-thien-tai"),
        (oceansKey, "dai-duong"), (riversKey, "song-ho-va-vong-tuan-hoan-nuoc"), (waterKey, "nuoc-doi-dang"),
        (plantsKey, "cay-song-the-nao"),
    ]

    /// pm 12/12: pairs of lessons in a row with the same Chơi that stay (real sorting), by number.
    static let acceptedRepeats: Set<String> = ["\(rocksKey) 1–2", "\(rocksKey) 4–5", "\(rocksKey) 9–10", "\(earthKey) 1–2"]
    /// pm 12/12: the last lesson that stays below capstone (four baskets are over the Discoverer cap).
    static let acceptedNotCapstone: Set<String> = [breathingKey]

    struct Board {
        let topic: String, folder: String, slug: String, name: String
        let layout: String
        /// The places' answers in board order (fixed places included).
        let answers: [String]
        let fixed: [String]
        let thinkingTool: String
        let tier: Int
        /// Axis ends EN (low, high), nil for `row` / `cycle`.
        let ends: (String, String)?
    }

    static let boards: [Board] = [
        Board(topic: rocksKey, folder: "da-va-dat", slug: "da-bi-bao-mon-theo-thoi-gian", name: "da-va-dat/06", layout: "row",
              answers: ["arrange_crack", "arrange_pieces", "arrange_carried"], fixed: [], thinkingTool: "causal_chain", tier: 2, ends: nil),
        Board(topic: rocksKey, folder: "da-va-dat", slug: "dat-gom-nhung-gi", name: "da-va-dat/08", layout: "axis",
              answers: ["arrange_stones", "arrange_sand", "arrange_clay"], fixed: [], thinkingTool: "spectrum", tier: 2,
              ends: ("Big grains", "Tiny grains")),
        Board(topic: rocksKey, folder: "da-va-dat", slug: "nuoc-tham-qua-dat-nao-nhanh-hon", name: "da-va-dat/11", layout: "row",
              answers: ["arrange_ask", "arrange_guess", "arrange_pour", "arrange_again"], fixed: [], thinkingTool: "sequence", tier: 2, ends: nil),
        Board(topic: dinosaursKey, folder: "khung-long", slug: "hoa-thach-ke-chuyen-khung-long", name: "khung-long/03", layout: "row",
              answers: ["arrange_mud", "arrange_covered", "arrange_rock", "arrange_dug"], fixed: ["arrange_s1"],
              thinkingTool: "sequence", tier: 2, ends: nil),
        Board(topic: brainKey, folder: "nao-bo-va-giac-quan", slug: "giac-quan-cua-con-vat", name: "nao-bo/04", layout: "cycle",
              answers: ["arrange_listen", "arrange_eyes", "arrange_whiskers", "arrange_legs"], fixed: ["arrange_s1"],
              thinkingTool: "feedback_loop", tier: 4, ends: nil),
        Board(topic: weatherKey, folder: "thoi-tiet-va-thien-tai", slug: "giong-sam-va-set", name: "thoi-tiet/02", layout: "row",
              answers: ["arrange_hot", "arrange_tall", "arrange_spark"], fixed: [], thinkingTool: "causal_chain", tier: 1, ends: nil),
        Board(topic: weatherKey, folder: "thoi-tiet-va-thien-tai", slug: "lu-lut-va-han-han", name: "thoi-tiet/04", layout: "axis",
              answers: ["arrange_river_dry", "arrange_river_calm", "arrange_river_full", "tray_river_over"], fixed: ["arrange_s1"],
              thinkingTool: "spectrum", tier: 2, ends: ("Too little water", "Too much water")),
    ]

    /// (topic, slug, name, question key, new format, new version).
    static let formats: [(topic: String, slug: String, name: String, key: String, format: String, version: Int)] = [
        // A
        (rocksKey, "nhin-ky-cac-loai-da", "da-va-dat/02", "q5", "multi_choice", 2),
        (rocksKey, "da-bi-bao-mon-theo-thoi-gian", "da-va-dat/06", "q5", "multi_choice", 2),
        (rocksKey, "cac-loai-dat-o-viet-nam", "da-va-dat/09", "q5", "true_false", 3),
        // B
        (dinosaursKey, "khung-long-la-gi", "khung-long/02", "q2", "order_sequence", 2),
        (dinosaursKey, "hoa-thach-ke-chuyen-khung-long", "khung-long/03", "q3", "fill_blank_bank", 2),
        (earthKey, "nui-lua", "be-mat/04", "q3", "order_sequence", 2),
        // C
        (brainKey, "giac-quan-gui-tin-ve-nao", "nao-bo/03", "q4", "order_sequence", 2),
        (breathingKey, "moi-loai-tho-mot-kieu", "ho-hap/04", "q5", "order_sequence", 2),
        // D
        (weatherKey, "giong-sam-va-set", "thoi-tiet/02", "q4", "multi_choice", 2),
        (weatherKey, "lu-lut-va-han-han", "thoi-tiet/04", "q4", "order_sequence", 2),
        // E
        (oceansKey, "vi-sao-nuoc-bien-man", "dai-duong/02", "w1", "single_choice", 3),
        (oceansKey, "vi-sao-nuoc-bien-man", "dai-duong/02", "q4", "single_choice", 2),
        (oceansKey, "song-va-thuy-trieu", "dai-duong/03", "w1", "single_choice", 2),
        (oceansKey, "ran-san-ho", "dai-duong/04", "q5", "true_false", 2),
        (oceansKey, "ca-voi-va-rua-bien-di-xa", "dai-duong/06", "q3", "single_choice", 2),
        (riversKey, "ho-dam-va-vung-ngap-nuoc", "song-ho/04", "q4", "single_choice", 2),
        // F
        (waterKey, "the-ran-long-va-khi", "nuoc-doi-dang/01", "w1", "single_choice", 2),
        (waterKey, "bang-tan-nuoc-dong-bang", "nuoc-doi-dang/03", "q5", "single_choice", 2),
        (waterKey, "nong-len-lanh-di", "nuoc-doi-dang/04", "w3", "single_choice", 2),
        (waterKey, "nuoc-bay-hoi", "nuoc-doi-dang/05", "w3", "single_choice", 2),
        (waterKey, "suong-may-va-giot-nuoc", "nuoc-doi-dang/06", "w2", "single_choice", 2),
        (waterKey, "bang-o-hai-cuc-va-tren-nui-cao", "nuoc-doi-dang/07", "w1", "single_choice", 2),
        (waterKey, "bang-o-hai-cuc-va-tren-nui-cao", "nuoc-doi-dang/07", "q5", "single_choice", 2),
    ]

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    // MARK: The pack

    func testPackRebuiltForSK169() throws {
        continueAfterFailure = true
        let rebuilt = Self.rebuilt

        // (1) The boards.
        for board in Self.boards {
            let lesson = try lesson(board.topic, slug: board.slug)
            let play = ExplorerBatch.play(lesson)
            let name = board.name
            XCTAssertEqual(play["type"] as? String, "arrange_board", "\(name) Chơi is an arrange_board \(rebuilt)")
            XCTAssertEqual(play["layout"] as? String, board.layout, "\(name) layout \(rebuilt)")
            XCTAssertEqual(play["version"] as? Int, 2, "\(name) Chơi version 2 \(rebuilt)")
            XCTAssertNil(play["items"], "\(name): no basket card left \(rebuilt)")
            XCTAssertNil(play["groups"], "\(name): no basket left \(rebuilt)")
            let slots = play["slots"] as? [[String: Any]] ?? []
            XCTAssertEqual(slots.compactMap { $0["answer"] as? String }, board.answers, "\(name): the places' answers in order \(rebuilt)")
            XCTAssertEqual(play["fixed"] as? [String] ?? [], board.fixed, "\(name): fixed place \(rebuilt)")
            let cards = play["cards"] as? [[String: Any]] ?? []
            XCTAssertEqual(Set(cards.compactMap { $0["key"] as? String }), Set(board.answers), "\(name): one card per place \(rebuilt)")
            let fixedCards = Set(slots.filter { board.fixed.contains($0["key"] as? String ?? "") }.compactMap { $0["answer"] as? String })
            for card in cards where !fixedCards.contains(card["key"] as? String ?? "") {
                let feedback = card["feedback"] as? [String: Any]
                XCTAssertNotNil(feedback?["en"] as? String, "\(name) \(card["key"] ?? "?"): feedback EN")
                XCTAssertNotNil(feedback?["vi"] as? String, "\(name) \(card["key"] ?? "?"): feedback VI")
            }
            XCTAssertNotNil(message(lesson, "start", "vi"), "\(name): messages.start VI")
            XCTAssertNotNil(message(lesson, "done", "vi"), "\(name): messages.done VI")
            if let axisEnds = board.ends {
                let (low, high) = axisEnds
                let ends = (play["axis"] as? [String: Any])?["ends"] as? [String: Any] ?? [:]
                XCTAssertEqual((ends["low"] as? [String: Any])?["en"] as? String, low, "\(name) axis low \(rebuilt)")
                XCTAssertEqual((ends["high"] as? [String: Any])?["en"] as? String, high, "\(name) axis high \(rebuilt)")
                XCTAssertNotNil((ends["low"] as? [String: Any])?["vi"] as? String, "\(name) axis low VI")
                XCTAssertNotNil((ends["high"] as? [String: Any])?["vi"] as? String, "\(name) axis high VI")
            }
        }

        // (1b) The weather capstone: three baskets, eight cards, the old ones gone.
        let slides = try lesson(Self.weatherKey, slug: "sat-lo-dat-va-lu-quet")
        let basketPlay = ExplorerBatch.play(slides)
        XCTAssertEqual(basketPlay["type"] as? String, "sort_into_groups", "thoi-tiet/05 plays baskets")
        XCTAssertEqual(basketPlay["version"] as? Int, 2, "thoi-tiet/05 Chơi version 2 \(rebuilt)")
        let groups = (basketPlay["groups"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        XCTAssertEqual(Set(groups), ["tray_storm", "tray_flood", "tray_slide"], "thoi-tiet/05: Typhoon · Flood · Landslide \(rebuilt)")
        XCTAssertEqual(Set(slides.sortCards.map(\.group)), Set(groups), "thoi-tiet/05: every basket takes a card")
        XCTAssertEqual(slides.sortCards.count, 8, "thoi-tiet/05: 8 cards \(rebuilt)")
        // Vòng 2 (tester): `tray_hill_rain` left for `tray_stream_rain` (Flood).
        let oldCards: Set<String> = ["tray_hold", "tray_roots", "tray_steep_rock", "tray_forest", "tray_grass", "tray_hill_rain"]
        XCTAssertEqual(slides.sortCards.first { $0.key == "tray_stream_rain" }?.group, "tray_flood", "thoi-tiet/05: tray_stream_rain in Flood \(rebuilt)")
        XCTAssertTrue(oldCards.isDisjoint(with: slides.sortCards.map(\.key)), "thoi-tiet/05: old cards left \(slides.sortCards.map(\.key)) \(rebuilt)")
        for item in basketPlay["items"] as? [[String: Any]] ?? [] {
            let feedback = item["feedback"] as? [String: Any]
            XCTAssertNotNil(feedback?["en"] as? String, "thoi-tiet/05 \(item["key"] ?? "?"): feedback EN")
            XCTAssertNotNil(feedback?["vi"] as? String, "thoi-tiet/05 \(item["key"] ?? "?"): feedback VI")
        }

        // (2) The changed question formats.
        for change in Self.formats {
            let lesson = try lesson(change.topic, slug: change.slug)
            guard let item = lesson.item(change.key) else {
                XCTFail("\(change.name): no \(change.key)"); continue
            }
            XCTAssertEqual(item.format, change.format, "\(change.name) \(change.key) format \(rebuilt)")
            XCTAssertEqual(item.raw["version"] as? Int, change.version, "\(change.name) \(change.key) version \(change.version) \(rebuilt)")
            if change.format == "order_sequence" {
                XCTAssertGreaterThanOrEqual(item.answerOrder.count, 3, "\(change.name) \(change.key): three cards at least")
            } else if change.format != "true_false" {
                XCTAssertFalse(item.rightKeys.isEmpty, "\(change.name) \(change.key): a right answer")
            }
        }

        // (2b) Vòng 2 (tester 12/12): answers and choices changed in the same block (version kept
        // at HEAD + 1): (name, topic, slug, key, right keys, a choice that must be there).
        let round2: [(String, String, String, String, [String], String)] = [
            ("dai-duong/02", Self.oceansKey, "vi-sao-nuoc-bien-man", "q4", ["q4_river"], "q4_salty"),
            ("khung-long/03", Self.dinosaursKey, "hoa-thach-ke-chuyen-khung-long", "q3", ["q3_fossils"], "q3_paintings"),
            ("song-ho/04", Self.riversKey, "ho-dam-va-vung-ngap-nuoc", "q4", ["q4_pools"], "q4_dry"),
            ("nuoc-doi-dang/03", Self.waterKey, "bang-tan-nuoc-dong-bang", "q5", ["q5_rock"], "q5_water"),
            ("nuoc-doi-dang/07", Self.waterKey, "bang-o-hai-cuc-va-tren-nui-cao", "q5", ["q5_shrink"], "q5_steam"),
        ]
        for (name, topic, slug, key, right, choice) in round2 {
            guard let item = try lesson(topic, slug: slug).item(key) else { XCTFail("\(name): no \(key)"); continue }
            XCTAssertEqual(item.rightKeys, right, "\(name) \(key): right answer \(rebuilt)")
            let keys = item.format == "fill_blank_bank"
                ? (item.raw["bank"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String } : item.optionKeys
            XCTAssertTrue(keys.contains(choice), "\(name) \(key): choice \(choice), got \(keys) \(rebuilt)")
        }
        let reef = try lesson(Self.oceansKey, slug: "ran-san-ho").item("q5")
        XCTAssertEqual(reef?.format, "true_false", "dai-duong/04 q5 true_false")
        XCTAssertEqual(reef?.isTrue, false, "dai-duong/04 q5: the statement is now false \(rebuilt)")

        // (3) The touched topics, in the pack.
        let rules = try Self.topicRules()
        var repeats: [String] = []
        var problems: [String] = []
        for topic in Self.touched {
            let lessons = pack.lessons(ofTopic: topic.key)
            XCTAssertGreaterThanOrEqual(lessons.count, 4, "\(topic.key): lessons in the pack")
            var forms = Set<String>()
            var formats = Set<String>()
            for (index, entry) in lessons.enumerated() {
                let lesson = entry.lesson
                let form = playForm(lesson)
                forms.insert(form)
                formats.formUnion(lesson.quiz.map(\.format))
                if lesson.warmup.count == 3, Set(lesson.warmup.map(\.format)).count < 2 {
                    problems.append("\(topic.key) \(entry.number) \(lesson.slug): three warm-up questions all \(lesson.warmup[0].format) (R5)")
                }
                guard index > 0 else { continue }
                let before = lessons[index - 1]
                let sequence = lesson.quiz.map(\.format)
                if sequence.count == 6, sequence == before.lesson.quiz.map(\.format) {
                    problems.append("\(topic.key) \(before.number)–\(entry.number): same quiz \(sequence.joined(separator: " · ")) (R3)")
                }
                if form == playForm(before.lesson) {
                    repeats.append("\(topic.key) \(before.number)–\(entry.number)")
                }
            }
            if forms.count < rules.minPlayTypes {
                problems.append("\(topic.key): \(forms.count) Chơi forms \(forms.sorted()) < \(rules.minPlayTypes) (R2)")
            }
            let unused = rules.requiredFormats.filter { !formats.contains($0) }
            if !unused.isEmpty { problems.append("\(topic.key): no quiz question \(unused) (R3)") }
        }
        let unaccepted = repeats.filter { !Self.acceptedRepeats.contains($0) }
        print("SK169 Chơi repeats: \(repeats) (accepted \(Self.acceptedRepeats.sorted()))")
        XCTAssertEqual(unaccepted, [], "two lessons in a row with the same Chơi, not accepted by pm (R2) \(rebuilt)")
        XCTAssertEqual(problems, [], "topic route in the pack \(rebuilt):\n" + problems.joined(separator: "\n"))

        // (4) `## Lộ trình`: the changed lessons and every last lesson.
        for board in Self.boards {
            let route = try Self.route(folder: board.folder)
            guard let entry = Self.entry(route, slug: board.slug) else {
                XCTFail("\(board.name): no ### block in \(board.folder)/_topic.md ## Lộ trình"); continue
            }
            XCTAssertEqual(entry["play"], "arrange_board/\(board.layout)", "\(board.name) route play")
            XCTAssertEqual(entry["thinking_tool"], board.thinkingTool, "\(board.name) route thinking_tool")
            XCTAssertEqual(entry["tier"], String(board.tier), "\(board.name) route tier")
        }
        let slidesRoute = Self.entry(try Self.route(folder: "thoi-tiet-va-thien-tai"), slug: "sat-lo-dat-va-lu-quet")
        XCTAssertEqual(slidesRoute?["play"], "sort_into_groups", "thoi-tiet/05 route play")
        let riversRoute = Self.entry(try Self.route(folder: "song-ho-va-vong-tuan-hoan-nuoc"), slug: "sinh-vat-o-song-va-ho")
        XCTAssertEqual(riversRoute?["thinking_tool"], "cluster", "song-ho/07 thinking_tool comparison → cluster")
        for topic in Self.touched {
            guard let last = pack.lessons(ofTopic: topic.key).last else { continue }
            let entry = Self.entry(try Self.route(folder: topic.folder), slug: last.lesson.slug)
            let capstone = entry?["tier"] == "4" && entry?["capstone"] == "true"
            if Self.acceptedNotCapstone.contains(topic.key) {
                print("SK169 \(topic.key) \(last.number) \(last.lesson.slug): tier \(entry?["tier"] ?? "?"), capstone \(entry?["capstone"] ?? "no") (pm accepted)")
            } else {
                XCTAssertTrue(capstone, "\(topic.key) \(last.number) \(last.lesson.slug): last lesson tier: 4 + capstone: true, got \(entry ?? [:]) (R4)")
            }
        }
    }

    // MARK: One lesson of each new kind to Thưởng

    func testBrainLesson4CycleToReward() throws {
        try boardToReward(Self.boards[4], tag: "b4", quizShots: [])
    }

    func testWeatherLesson4AxisToReward() throws {
        try boardToReward(Self.boards[6], tag: "w4", quizShots: ["q4"])
    }

    func testRocksLesson11RowFourToReward() throws {
        try boardToReward(Self.boards[2], tag: "r11", quizShots: [])
    }

    func testDinosaursLesson3RowFixedToReward() throws {
        try boardToReward(Self.boards[3], tag: "d3", quizShots: ["q3"])
    }

    func testWeatherLesson5CapstoneBasketsToReward() throws {
        let slides = try lesson(Self.weatherKey, slug: "sat-lo-dat-va-lu-quet")
        XCTAssertEqual(ExplorerBatch.play(slides)["version"] as? Int, 2, "thoi-tiet/05 Chơi \(Self.rebuilt)")
        let groups = Set(slides.sortCards.map(\.group))
        XCTAssertEqual(groups.count, 3, "thoi-tiet/05: three baskets \(Self.rebuilt), got \(groups.sorted())")
        let first = try XCTUnwrap(slides.sortCards.first, "thoi-tiet/05: a card")
        let wrong = try XCTUnwrap(groups.sorted().first { $0 != first.group }, "thoi-tiet/05: another basket")

        playToReward(slides, tag: "w5", quizShots: []) { app in
            for group in groups.sorted() {
                XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                              "basket \(group); \(A2Lesson.screenNow(app))")
            }
            // Wrong once: the first card into another basket, from its big view.
            let card = app.buttons["lesson.shelf.\(first.key)"].firstMatch
            XCTAssertTrue(card.waitForExistence(timeout: 10), "card \(first.key); \(A2Lesson.screenNow(app))")
            card.tap()
            let mini = app.buttons["lesson.play.zoom.sort.\(wrong)"].firstMatch
            XCTAssertTrue(mini.waitForExistence(timeout: 3), "small basket \(wrong); \(A2Lesson.screenNow(app))")
            mini.tap()
            XCTAssertTrue(A2Lesson.element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3), "the big view closes")
            usleep(PlayDrag.settle * 2)
            XCTAssertTrue(card.exists, "a wrong card stays on the shelf")
        } right: { app in
            PlayDrag.sortAll(app, slides.sortCards, slug: slides.slug, tapDone: false)
        }
    }

    // MARK: Play-through

    /// A board: two free cards swapped and checked (both hop back), then every place right and
    /// checked again (`lesson.play.done`).
    private func boardToReward(_ board: Board, tag: String, quizShots: Set<String>) throws {
        let lesson = try lesson(board.topic, slug: board.slug)
        XCTAssertEqual(lesson.playLayout, board.layout, "\(board.name) plays \(board.layout) \(Self.rebuilt)")
        let places = lesson.arrangePlaces
        XCTAssertGreaterThanOrEqual(places.count, 2, "\(board.name): two free places at least \(Self.rebuilt)")
        guard lesson.playLayout == board.layout, places.count >= 2 else { return }
        let (a, b) = (places[0], places[1])

        playToReward(lesson, tag: tag, quizShots: quizShots) { app in
            let check = app.buttons["lesson.arrange.check"].firstMatch
            XCTAssertTrue(check.waitForExistence(timeout: 10), "Chơi arrange_board; \(A2Lesson.screenNow(app))")
            PackPlay.put(app, card: a.0, slot: b.1)
            PackPlay.put(app, card: b.0, slot: a.1)
            for (card, slot) in places.dropFirst(2) { PackPlay.put(app, card: card, slot: slot) }
            XCTAssertTrue(check.isEnabled, "every place filled; \(A2Lesson.screenNow(app))")
            check.tap()
            XCTAssertTrue(app.buttons["lesson.arrange.card.\(a.0)"].firstMatch.waitForExistence(timeout: 5),
                          "\(a.0) back in the bank after a wrong check; \(A2Lesson.screenNow(app))")
            XCTAssertTrue(app.buttons["lesson.arrange.card.\(b.0)"].firstMatch.exists, "\(b.0) back in the bank")
            XCTAssertFalse(app.buttons["lesson.play.done"].firstMatch.exists, "a wrong check does not end the board")
            usleep(PlayDrag.settle * 2)
        } right: { app in
            let check = app.buttons["lesson.arrange.check"].firstMatch
            PackPlay.put(app, card: a.0, slot: a.1)
            PackPlay.put(app, card: b.0, slot: b.1)
            XCTAssertTrue(check.isEnabled, "every place filled again; \(A2Lesson.screenNow(app))")
            check.tap()
            XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 10),
                          "the board is not done after the second check; \(A2Lesson.screenNow(app))")
        }
    }

    /// Khởi động, Học, Chơi (bubble at the start, `wrong`, bubble, `right`, bubble once done), the
    /// quiz all right (the `quizShots` shot before they are answered), Tổng kết read against the
    /// pack, Thưởng. Bubble lines cut fail at the end.
    private func playToReward(_ lesson: Pack.Lesson, tag: String, quizShots: Set<String>,
                              wrong: (XCUIApplication) -> Void, right: (XCUIApplication) -> Void) {
        let prefix = "sk169-\(tag)"
        let app = PackPlay.launch(openLesson: lesson.id)
        defer { app.terminate() }
        var cut: [String] = []

        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)

        usleep(PlayDrag.settle)
        cut += bubble(app, name: "\(lesson.slug) start")
        PackPlay.shot(self, "\(prefix)-00-play")
        wrong(app)
        cut += bubble(app, name: "\(lesson.slug) after a wrong move")
        PackPlay.shot(self, "\(prefix)-01-play-wrong")
        right(app)
        usleep(PlayDrag.settle)
        cut += bubble(app, name: "\(lesson.slug) done")
        PackPlay.shot(self, "\(prefix)-02-play-done")
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)

        A2Lesson.waitQuiz(app)
        for item in lesson.quiz {
            if quizShots.contains(item.key) {
                let first = Self.firstAnswerID(item)
                XCTAssertTrue(A2Lesson.element(app, first).waitForExistence(timeout: 10), "\(item.key) on screen; \(A2Lesson.screenNow(app))")
                usleep(800_000) // the pictures load
                PackPlay.shot(self, "\(prefix)-03-quiz-\(item.key)")
            }
            PackPlay.answerRight(item, in: app)
            A2Lesson.next(app)
        }

        PackPlay.recapToRewardCheckingPack(lesson, in: app, test: self,
                                           shots: ("\(prefix)-04-recap1", "\(prefix)-05-recap2", "\(prefix)-06-reward"))

        print("SK169 bubble \(lesson.slug): " + (cut.isEmpty ? "whole (start, wrong, done; EN and VI)" : cut.joined(separator: " · ")))
        XCTAssertEqual(cut, [], "\(lesson.slug): the mascot's bubble cuts a line")
    }

    /// The Chơi bubble (`lesson.play.message.first` / `.second`, probes on): VI shows
    /// (`second=true`, Song ngữ) and both lines print whole once shrunk (`fit85=whole`).
    private func bubble(_ app: XCUIApplication, name: String) -> [String] {
        let first = A2Lesson.element(app, "lesson.play.message.first")
        guard first.waitForExistence(timeout: 5) else { return ["\(name): no bubble probe (is -SKPlayProbe on?)"] }
        var problems: [String] = []
        let firstValue = first.value as? String ?? ""
        if !firstValue.contains("fit85=whole") { problems.append("\(name): bubble EN \(firstValue)") }
        guard firstValue.contains("second=true") else {
            return problems + ["\(name): the bubble shows no VI line (\(firstValue))"]
        }
        let second = A2Lesson.element(app, "lesson.play.message.second")
        var secondValue = "none"
        if !second.waitForExistence(timeout: 2) {
            problems.append("\(name): no bubble VI probe")
        } else {
            secondValue = second.value as? String ?? ""
            if !secondValue.contains("fit85=whole") { problems.append("\(name): bubble VI \(secondValue)") }
        }
        print("SK169 bubble \(name): first \(firstValue) · second \(secondValue)")
        return problems
    }

    // MARK: Helpers

    /// The lesson `slug` of the syllabus topic `topic` (archived lessons left out).
    private func lesson(_ topic: String, slug: String) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.lesson.slug == slug }?.lesson,
                      "lesson \(slug) of \(topic) is not in content/.build/pack")
    }

    /// The `language` text of the Chơi message `key` (`start`, `done`).
    private func message(_ lesson: Pack.Lesson, _ key: String, _ language: String = "en") -> String? {
        ((ExplorerBatch.play(lesson)["messages"] as? [String: Any])?[key] as? [String: Any])?[language] as? String
    }

    /// The Chơi form as the route counts it (R2): `sort_into_groups`, or `arrange_board/<layout>`.
    private func playForm(_ lesson: Pack.Lesson) -> String {
        let play = ExplorerBatch.play(lesson)
        let type = play["type"] as? String ?? "none"
        return type == "arrange_board" ? "\(type)/\(play["layout"] as? String ?? "?")" : type
    }

    /// The identifier of the first answer control of `item` on screen.
    static func firstAnswerID(_ item: Pack.Item) -> String {
        switch item.format {
        case "true_false": return "lesson.tf.true"
        case "order_sequence": return item.answerOrder.first.map { "lesson.order.card.\($0)" } ?? "lesson.prompt"
        case "fill_blank_bank":
            let bank = (item.raw["bank"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
            return bank.first.map { "lesson.bank.\($0)" } ?? "lesson.prompt"
        default: return item.optionKeys.first.map { "lesson.choice.\($0)" } ?? "lesson.prompt"
        }
    }

    /// `content/rules.json` `discoverer.topic`: `min_play_types`, `required_formats`.
    static func topicRules(file: String = #filePath) throws -> (minPlayTypes: Int, requiredFormats: [String]) {
        let root = try Pack.repoRoot(from: file)
        let json = try JSONSerialization.jsonObject(with: Data(contentsOf: root.appendingPathComponent("content/rules.json"))) as? [String: Any]
        let topic = try XCTUnwrap((json?["discoverer"] as? [String: Any])?["topic"] as? [String: Any], "rules.json discoverer.topic")
        return (try XCTUnwrap(topic["min_play_types"] as? Int), try XCTUnwrap(topic["required_formats"] as? [String]))
    }

    /// `## Lộ trình` of `content/discoverer/<folder>/_topic.md`: each `### <file name>` block's
    /// `key: value` lines (`>` notes left out).
    static func route(folder: String, file: String = #filePath) throws -> [String: [String: String]] {
        let root = try Pack.repoRoot(from: file)
        let text = try String(contentsOf: root.appendingPathComponent("content/discoverer/\(folder)/_topic.md"), encoding: .utf8)
        var blocks: [String: [String: String]] = [:]
        var inRoute = false
        var current: String?
        for raw in text.components(separatedBy: "\n") {
            let line = raw.trimmingCharacters(in: .whitespaces)
            if line.hasPrefix("## ") {
                inRoute = line.hasPrefix("## Lộ trình")
                current = nil
                continue
            }
            guard inRoute, !line.hasPrefix(">") else { continue }
            if line.hasPrefix("### ") {
                current = String(line.dropFirst(4)).trimmingCharacters(in: .whitespaces)
                blocks[current!] = [:]
                continue
            }
            guard let block = current, let colon = line.firstIndex(of: ":") else { continue }
            let key = String(line[..<colon]).trimmingCharacters(in: .whitespaces)
            let value = String(line[line.index(after: colon)...]).trimmingCharacters(in: .whitespaces)
            blocks[block]?[key] = value
        }
        return blocks
    }

    /// The route block of the lesson `slug` (file name `NN-<slug>`).
    static func entry(_ route: [String: [String: String]], slug: String) -> [String: String]? {
        route.first { $0.key.dropFirst(3) == Substring(slug) }?.value
    }
}
