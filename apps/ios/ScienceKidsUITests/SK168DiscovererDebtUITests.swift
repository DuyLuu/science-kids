import XCTest

/// SK-168 (nợ Discoverer sau viết lại, A5e), part App, on the built pack the app embeds (flat
/// `content/.build/pack`; the app opens it through `SKApp.make()`). Five content-editor sessions
/// (A–E) swapped filler choices for ones already taught (K10/K11), so one lesson of each session
/// is checked in the pack and played to Thưởng:
///
/// | Session | Lesson (syllabus key · number · slug) | Changed question |
/// | --- | --- | --- |
/// | A | `what-plants-do-and-what-they-need` 2 `nuoc-di-trong-than-cay` | q3 `multi_choice`, `q3_soil` → `q3_hairs` "root hairs", `version` 2 |
/// | B | `introduction-to-light-and-shadows` 3 `anh-sang-di-theo-duong-thang` | q2 `fill_blank_bank`, bank `q2_melt`/`q2_grow` → `q2_make`/`q2_turn`, `version` 2 |
/// | C | `introduction-to-sound` 4 `to-va-nho-gan-va-xa` | q1 `single_choice`, `q1_moon` → `q1_rain` "heavy rain", `version` 2 |
/// | D | `living-things-and-the-environment` 5 `loai-dang-gap-nguy-hiem` | q4 `single_choice`, new prompt, `q4_salt` → `q4_picked`, `version` 2 |
/// | E | `introduction-to-states-of-matter-and-changing-states` 6 `suong-may-va-giot-nuoc` | q3 `multi_choice`, `q3_river` → `q3_dew` "dew on a leaf", `version` 2 |
///
/// - `testPackRebuiltForSK168`: no app; the keys, labels and versions above, and (1b, SK-166
///   rule `multi_choice_single_correct`) no Discoverer `multi_choice` with exactly one right
///   answer still says "Pick all the right answers." / "Chọn tất cả…". Fails with "(pack not
///   rebuilt after SK-168?)" on an older pack.
/// - `testSessionA…ToReward` … `testSessionE…ToReward`: the lesson from Khởi động to Thưởng
///   (`playToReward`): Song ngữ profile (VI on: the Chơi bubble shows its VI line), Chơi (baskets
///   or board), the quiz all right with a shot of the changed question before it is answered
///   (`sk168-<a…e>-02-quiz-<key>`), Tổng kết read against the pack
///   (`PackPlay.recapToRewardCheckingPack`), Thưởng. The mascot's bubble on Chơi is measured at
///   the start and once done (probes `lesson.play.message.first` / `.second`, `fit85=whole`, as
///   `SK116ArrangeLabelsUITests`): every line cut is listed and fails the test at the end.
///
/// Lessons, answers and keys are read from the pack (`Pack`), never written here; only the
/// changed keys and labels of the SK-168 sessions are named, to tell a rebuilt pack. Muted
/// (`SKApp.make()`, SK-113), English interface, Song ngữ test profile, Reduce Motion, probes on
/// (`PlayDrag.probe`). Run once on iPhone 16.
@MainActor
final class SK168DiscovererDebtUITests: XCTestCase {
    /// Syllabus keys (`content/syllabus.json` `topics[].key`), not the content folder slugs:
    /// `Pack.lessons(ofTopic:)` reads them.
    static let plantsKey = SK117DiscovererPlayUITests.plantsKey // cay-song-the-nao
    static let lightKey = SK117DiscovererPlayUITests.lightKey // anh-sang-bong-va-cau-vong
    static let soundKey = SK117DiscovererPlayUITests.soundKey // am-thanh-quanh-ta
    static let natureKey = SK117DiscovererPlayUITests.natureKey // bao-ve-thien-nhien
    static let waterKey = SK117DiscovererPlayUITests.waterKey // nuoc-doi-dang

    static let pickAllEN = "Pick all the right answers."
    static let pickRightEN = "Pick the right answer or answers."
    static let pickRightVI = "Em chọn đáp án đúng (có thể nhiều hơn một)."

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    // MARK: The pack

    func testPackRebuiltForSK168() throws {
        continueAfterFailure = true
        let rebuilt = "(pack not rebuilt after SK-168?)"

        // A: cay-song-the-nao/02 q3, the soil out, root hairs in.
        let stem = try lesson(Self.plantsKey, 2, slug: "nuoc-di-trong-than-cay")
        let parts = try XCTUnwrap(stem.item("q3"), "A cay-song/02: q3")
        XCTAssertEqual(parts.format, "multi_choice", "A cay-song/02 q3 multi_choice")
        XCTAssertEqual(parts.raw["version"] as? Int, 2, "A cay-song/02 q3 version 2 \(rebuilt)")
        XCTAssertTrue(parts.optionKeys.contains("q3_hairs"), "A cay-song/02 q3 has q3_hairs \(parts.optionKeys) \(rebuilt)")
        XCTAssertFalse(parts.optionKeys.contains("q3_soil"), "A cay-song/02 q3 without q3_soil \(rebuilt)")
        XCTAssertEqual(label(parts, "q3_hairs"), "root hairs", "A q3_hairs EN")
        XCTAssertEqual(label(parts, "q3_hairs", "vi"), "lông hút", "A q3_hairs VI")
        XCTAssertFalse(parts.rightKeys.contains("q3_hairs"), "A q3_hairs is a wrong choice")
        XCTAssertEqual(Set(parts.rightKeys), ["q3_leaf", "q3_flower"], "A cay-song/02 q3: two right answers")

        // B: anh-sang/03 q2, the bank verbs already taught.
        let straight = try lesson(Self.lightKey, 3, slug: "anh-sang-di-theo-duong-thang")
        let leaves = try XCTUnwrap(straight.item("q2"), "B anh-sang/03: q2")
        XCTAssertEqual(leaves.format, "fill_blank_bank", "B anh-sang/03 q2 fill_blank_bank")
        XCTAssertEqual(leaves.raw["version"] as? Int, 2, "B anh-sang/03 q2 version 2 \(rebuilt)")
        let bank = bankKeys(leaves)
        XCTAssertEqual(Set(bank), ["q2_block", "q2_make", "q2_turn"], "B anh-sang/03 q2 bank \(rebuilt)")
        XCTAssertEqual(leaves.rightKeys, ["q2_block"], "B anh-sang/03 q2: the answer stays block")
        XCTAssertEqual(bankLabel(leaves, "q2_make"), "make", "B q2_make EN")
        XCTAssertEqual(bankLabel(leaves, "q2_turn"), "turn", "B q2_turn EN")

        // C: am-thanh/04 q1, heavy rain for the Moon.
        let loud = try lesson(Self.soundKey, 4, slug: "to-va-nho-gan-va-xa")
        let thunder = try XCTUnwrap(loud.item("q1"), "C am-thanh/04: q1")
        XCTAssertEqual(thunder.raw["version"] as? Int, 2, "C am-thanh/04 q1 version 2 \(rebuilt)")
        XCTAssertEqual(Set(thunder.optionKeys), ["q1_lightning", "q1_wind", "q1_rain"], "C am-thanh/04 q1 options \(rebuilt)")
        XCTAssertEqual(thunder.rightKeys, ["q1_lightning"], "C am-thanh/04 q1: the answer stays lightning")
        XCTAssertEqual(label(thunder, "q1_rain"), "heavy rain", "C q1_rain EN")
        XCTAssertEqual(label(thunder, "q1_rain", "vi"), "mưa to", "C q1_rain VI")

        // D: bao-ve/05 q4, the cause no longer in the prompt, picked flowers for the salty sea.
        let danger = try lesson(Self.natureKey, 5, slug: "loai-dang-gap-nguy-hiem")
        let gibbons = try XCTUnwrap(danger.item("q4"), "D bao-ve/05: q4")
        XCTAssertEqual(gibbons.raw["version"] as? Int, 2, "D bao-ve/05 q4 version 2 \(rebuilt)")
        XCTAssertEqual(gibbons.prompt, "Gibbons swing in tall trees. Now this land is fields. Why are few left?", "D bao-ve/05 q4 prompt \(rebuilt)")
        XCTAssertEqual(Set(gibbons.optionKeys), ["q4_home", "q4_caught", "q4_picked"], "D bao-ve/05 q4 options \(rebuilt)")
        XCTAssertEqual(gibbons.rightKeys, ["q4_home"], "D bao-ve/05 q4: the answer stays q4_home")
        XCTAssertEqual(label(gibbons, "q4_picked"), "Too many wild flowers were picked", "D q4_picked EN")

        // E: nuoc-doi-dang/06 q3, dew on a leaf for the river.
        let mist = try lesson(Self.waterKey, 6, slug: "suong-may-va-giot-nuoc")
        let drops = try XCTUnwrap(mist.item("q3"), "E nuoc-doi-dang/06: q3")
        XCTAssertEqual(drops.raw["version"] as? Int, 2, "E nuoc-doi-dang/06 q3 version 2 \(rebuilt)")
        XCTAssertTrue(drops.optionKeys.contains("q3_dew"), "E nuoc-doi-dang/06 q3 has q3_dew \(drops.optionKeys) \(rebuilt)")
        XCTAssertFalse(drops.optionKeys.contains("q3_river"), "E nuoc-doi-dang/06 q3 without q3_river \(rebuilt)")
        XCTAssertEqual(label(drops, "q3_dew"), "dew on a leaf", "E q3_dew EN")
        XCTAssertEqual(label(drops, "q3_dew", "vi"), "sương trên lá", "E q3_dew VI")
        XCTAssertEqual(Set(drops.rightKeys), ["q3_cloud", "q3_breath"], "E nuoc-doi-dang/06 q3: two right answers")

        // 1b: no Discoverer multi_choice with one right answer says "Pick all" (EN or VI).
        var checked = 0, single = 0, renamed = 0
        var offenders: [String] = []
        for topic in try pack.syllabusTopics("discoverer") {
            for (number, lesson) in pack.lessons(ofTopic: topic.key) {
                for item in lesson.warmup + lesson.quiz where item.format == "multi_choice" {
                    checked += 1
                    guard item.rightKeys.count == 1 else { continue }
                    single += 1
                    let instruction = item.raw["instruction"] as? [String: Any]
                    let en = instruction?["en"] as? String ?? ""
                    let vi = instruction?["vi"] as? String ?? ""
                    if en == Self.pickRightEN, vi == Self.pickRightVI { renamed += 1 }
                    if en.hasPrefix("Pick all") || vi.hasPrefix("Chọn tất cả") || vi.hasPrefix("Em chọn tất cả") {
                        offenders.append("\(topic.key) \(number) \(lesson.slug) \(item.key): \"\(en)\" / \"\(vi)\"")
                    }
                }
            }
        }
        print("SK168 multi_choice Discoverer: \(checked) checked, \(single) with one right answer (\(renamed) say \"\(Self.pickRightEN)\"), \(offenders.count) still Pick all")
        XCTAssertGreaterThan(checked, 0, "Discoverer has multi_choice questions in the pack")
        XCTAssertEqual(offenders, [], "multi_choice with one right answer still says \"\(Self.pickAllEN)\" \(rebuilt)")
    }

    // MARK: One lesson of each session to Thưởng

    func testSessionAPlantsLesson2ToReward() throws {
        let stem = try lesson(Self.plantsKey, 2, slug: "nuoc-di-trong-than-cay")
        XCTAssertEqual(stem.item("q3")?.raw["version"] as? Int, 2, "A cay-song/02 q3 rebuilt (pack not rebuilt after SK-168?)")
        playToReward(stem, tag: "a", quizShots: ["q3"])
    }

    func testSessionBLightLesson3ToReward() throws {
        let straight = try lesson(Self.lightKey, 3, slug: "anh-sang-di-theo-duong-thang")
        XCTAssertEqual(straight.item("q2")?.raw["version"] as? Int, 2, "B anh-sang/03 q2 rebuilt (pack not rebuilt after SK-168?)")
        playToReward(straight, tag: "b", quizShots: ["q2", "q3"])
    }

    func testSessionCSoundLesson4ToReward() throws {
        let loud = try lesson(Self.soundKey, 4, slug: "to-va-nho-gan-va-xa")
        XCTAssertEqual(loud.item("q1")?.raw["version"] as? Int, 2, "C am-thanh/04 q1 rebuilt (pack not rebuilt after SK-168?)")
        playToReward(loud, tag: "c", quizShots: ["q1"])
    }

    func testSessionDNatureLesson5ToReward() throws {
        let danger = try lesson(Self.natureKey, 5, slug: "loai-dang-gap-nguy-hiem")
        XCTAssertEqual(danger.item("q4")?.raw["version"] as? Int, 2, "D bao-ve/05 q4 rebuilt (pack not rebuilt after SK-168?)")
        playToReward(danger, tag: "d", quizShots: ["q2", "q4"])
    }

    func testSessionEWaterLesson6ToReward() throws {
        let mist = try lesson(Self.waterKey, 6, slug: "suong-may-va-giot-nuoc")
        XCTAssertEqual(mist.item("q3")?.raw["version"] as? Int, 2, "E nuoc-doi-dang/06 q3 rebuilt (pack not rebuilt after SK-168?)")
        playToReward(mist, tag: "e", quizShots: ["q3"])
    }

    // MARK: Play-through

    /// Khởi động, Học, Chơi (baskets, or the board right at the first check) with the bubble
    /// measured at the start and once done, the quiz all right (the `quizShots` shot before they
    /// are answered), Tổng kết read against the pack, Thưởng. Bubble lines cut fail at the end.
    private func playToReward(_ lesson: Pack.Lesson, tag: String, quizShots: Set<String>) {
        let prefix = "sk168-\(tag)"
        let app = PackPlay.launch(openLesson: lesson.id)
        defer { app.terminate() }
        var cut: [String] = []

        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)

        // Chơi: the bubble at the start (VI on), then every card, then the bubble once done.
        usleep(PlayDrag.settle)
        cut += bubble(app, name: "\(lesson.slug) start")
        PackPlay.shot(self, "\(prefix)-00-play")
        if lesson.sortCards.isEmpty {
            let check = app.buttons["lesson.arrange.check"].firstMatch
            XCTAssertTrue(check.waitForExistence(timeout: 10), "Chơi arrange_board; \(A2Lesson.screenNow(app))")
            let places = lesson.arrangePlaces
            XCTAssertFalse(places.isEmpty, "\(lesson.slug): no free place on the board")
            for (card, slot) in places { PackPlay.put(app, card: card, slot: slot) }
            XCTAssertTrue(check.isEnabled, "every place filled; \(A2Lesson.screenNow(app))")
            check.tap()
            XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 10),
                          "the board is not done; \(A2Lesson.screenNow(app))")
        } else {
            PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug, tapDone: false)
        }
        usleep(PlayDrag.settle)
        cut += bubble(app, name: "\(lesson.slug) done")
        PackPlay.shot(self, "\(prefix)-01-play-done")
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)

        // Quiz, every question right on the first try; the changed ones shot first.
        A2Lesson.waitQuiz(app)
        for item in lesson.quiz {
            if quizShots.contains(item.key) {
                let keys = item.format == "fill_blank_bank" ? bankKeys(item) : item.optionKeys
                let first = keys.first.map { A2Lesson.answerID(item.format, $0) } ?? "lesson.prompt"
                XCTAssertTrue(A2Lesson.element(app, first).waitForExistence(timeout: 10), "\(item.key) on screen; \(A2Lesson.screenNow(app))")
                usleep(800_000) // the choice pictures load
                PackPlay.shot(self, "\(prefix)-02-quiz-\(item.key)")
            }
            PackPlay.answerRight(item, in: app)
            A2Lesson.next(app)
        }

        // Tổng kết against the pack, Thưởng.
        PackPlay.recapToRewardCheckingPack(lesson, in: app, test: self,
                                           shots: ("\(prefix)-03-recap1", "\(prefix)-04-recap2", "\(prefix)-05-reward"))

        let summary = "SK168 bubble \(lesson.slug): " + (cut.isEmpty ? "whole (start, done; EN and VI)" : cut.joined(separator: " · "))
        print(summary)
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
        if !second.waitForExistence(timeout: 2) {
            problems.append("\(name): no bubble VI probe")
        } else if let value = second.value as? String, !value.contains("fit85=whole") {
            problems.append("\(name): bubble VI \(value)")
        }
        return problems
    }

    // MARK: Helpers

    private func lesson(_ topic: String, _ number: Int, slug: String) throws -> Pack.Lesson {
        let found = try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                                  "lesson \(number) of \(topic) is not in content/.build/pack")
        XCTAssertEqual(found.slug, slug, "lesson \(number) of \(topic)")
        return found
    }

    /// The `language` label of the choice `key`.
    private func label(_ item: Pack.Item, _ key: String, _ language: String = "en") -> String? {
        let options = item.raw["options"] as? [[String: Any]] ?? []
        return (options.first { $0["key"] as? String == key }?["label"] as? [String: Any])?[language] as? String
    }

    private func bank(_ item: Pack.Item) -> [[String: Any]] { item.raw["bank"] as? [[String: Any]] ?? [] }

    private func bankKeys(_ item: Pack.Item) -> [String] { bank(item).compactMap { $0["key"] as? String } }

    private func bankLabel(_ item: Pack.Item, _ key: String, _ language: String = "en") -> String? {
        (bank(item).first { $0["key"] as? String == key }?["label"] as? [String: Any])?[language] as? String
    }
}
