import ContentKit
import ContentModel
import DesignSystem
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

// SK-047 · Quiz Đợt 1 (ios-dev): shuffling, the locked cards of an order, the bar chart, "Gợi ý"
// and `hint_used`, Tổng kết. Lesson 1 fixture for the session rules; the embedded pack
// (`content/.build/pack`, not in git) for the lessons the ticket names, when it is built.

/// The embedded pack, read once per test that needs it.
enum EmbeddedPack {
    static var isBuilt: Bool { PackVoiceTests.builtPack != nil }

    static func library() async throws -> ContentLibrary {
        let root = try #require(PackVoiceTests.builtPack)
        return try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: nil).library
    }

    static func lesson(_ topic: String, _ slug: String, in library: ContentLibrary) throws -> Lesson {
        let topic = try #require(library.topics.first { $0.topic.slug == topic }, "topic \(topic)")
        return try #require(topic.lessons.first { $0.slug == slug }, "lesson \(slug)")
    }

    static func rules(_ ageGroup: String) throws -> LessonRules {
        try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: ageGroup)
    }
}

@MainActor
func packSession(_ lesson: Lesson, presentation: LessonPresentation, directory: URL) throws -> LessonSession {
    LessonSession(
        lesson: lesson, rules: try EmbeddedPack.rules(presentation == .explorer ? "explorer" : "discoverer"),
        context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: .bilingual,
                       voiceMode: .both, presentation: presentation),
        store: AttemptStore(directory: directory)
    )
}

// MARK: - Shuffling (việc 1)

@MainActor
@Suite struct SeededOrderTests {
    static let a = UUID(uuidString: "00000000-0000-4000-8000-000000000001")!
    static let b = UUID(uuidString: "9f2c4e1a-6b3d-4c5e-8f7a-0b1c2d3e4f50")!

    /// The algorithm of `SeededOrder`, checked against an independent implementation (Python,
    /// ios-dev 15/11), so Android and an analysis script can rebuild the order a child saw.
    @Test func goldenPermutations() {
        #expect(SeededOrder.fnv1a64("") == 0xCBF2_9CE4_8422_2325)
        #expect(SeededOrder.fnv1a64("q1") == 0x08D2_1307_B572_D497)
        var generator = SplitMix64(attemptId: Self.a, key: "q1")
        #expect([generator.next(), generator.next(), generator.next()] == [0x80F9_4D0D_8E44_3A9B, 0x22EA_F3AC_2CA4_61A6, 0xC4A4_FBBE_8E00_EB7F])
        let cases: [(UUID, String, Int, [Int])] = [
            (Self.a, "q1", 3, [1, 0, 2]), (Self.a, "q2", 3, [1, 2, 0]), (Self.a, "q2", 4, [2, 1, 0, 3]),
            (Self.a, "q4", 4, [3, 1, 2, 0]), (Self.a, "w1", 4, [1, 0, 3, 2]), (Self.a, "play", 4, [3, 1, 2, 0]),
            (Self.b, "q1", 3, [2, 1, 0]), (Self.b, "q1", 4, [2, 0, 3, 1]), (Self.b, "q2", 4, [2, 1, 3, 0]),
            (Self.b, "w1", 3, [0, 2, 1]), (Self.b, "play", 4, [0, 1, 2, 3]),
        ]
        for (attempt, key, count, expected) in cases {
            #expect(SeededOrder.permutation(count: count, attemptId: attempt, key: key) == expected, "\(attempt) \(key) \(count)")
        }
        #expect(SeededOrder.permutation(count: 1, attemptId: Self.a, key: "q1") == [0])
        #expect(SeededOrder.permutation(count: 0, attemptId: Self.a, key: "q1").isEmpty)
    }

    /// Criterion: two new attempts of `ho-hap/01` (two fixed attempt ids) → some single choice has
    /// its options in another order.
    @Test(.enabled(if: EmbeddedPack.isBuilt)) func twoAttemptsShowAnotherOrder() async throws {
        let lesson = try EmbeddedPack.lesson("ho-hap", "vi-sao-ta-phai-tho", in: try await EmbeddedPack.library())
        let singles = (lesson.warmup + lesson.quiz).compactMap { item -> (String, [String])? in
            guard case .singleChoice(let choice) = item.answer else { return nil }
            return (item.key, choice.options.map(\.key))
        }
        #expect(!singles.isEmpty)
        let differs = singles.contains { key, options in
            SeededOrder.shuffled(options, attemptId: Self.a, key: key) != SeededOrder.shuffled(options, attemptId: Self.b, key: key)
        }
        #expect(differs)
    }

    /// Criterion: in one attempt two questions with as many options are not forced into one
    /// permutation (the seed has the key).
    @Test func questionsOfOneAttemptHaveTheirOwnOrder() throws {
        let lesson = try Repo.lesson()
        let threes = (lesson.warmup + lesson.quiz).filter {
            if case .singleChoice(let choice) = $0.answer { return choice.options.count == 3 }
            return false
        }
        #expect(threes.count >= 2)
        let permutations = Set(threes.map { SeededOrder.permutation(count: 3, attemptId: Self.a, key: $0.key) })
        #expect(permutations.count > 1, "\(threes.map(\.key))")
    }

    /// Criterion: every `order_sequence` of the embedded pack, 1,000 random attempts each → the
    /// bank never shows the `answer` order.
    @Test(.enabled(if: EmbeddedPack.isBuilt)) func orderCardsNeverInAnswerOrder() async throws {
        let library = try await EmbeddedPack.library()
        var counts: [String: Int] = [:]
        for topic in library.topics {
            for lesson in topic.lessons {
                for item in lesson.warmup + lesson.quiz {
                    guard case .orderSequence(let order) = item.answer else { continue }
                    counts[topic.topic.ageGroup.rawValue, default: 0] += 1
                    for _ in 0..<1_000 {
                        let cards = SeededOrder.orderCards(order.items, answer: order.answer, attemptId: UUID(), key: item.key)
                        #expect(cards.map(\.key) != order.answer, "\(lesson.slug) \(item.key)")
                        #expect(Set(cards.map(\.key)) == Set(order.items.map(\.key)))
                    }
                }
            }
        }
        print("SK-047 order_sequence in the pack: \(counts)")
        #expect(counts.values.reduce(0, +) > 0)
    }

    /// Criterion: stopped at q3 and opened again → every question keeps its order, also the
    /// answered ones. True / false and bar charts keep the content's order.
    @Test func resumedAttemptKeepsItsOrders() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let first = harness.session()
        let items = first.warmupItems + first.quizItems
        let before = items.map { first.shownOptions($0).map(\.key) + first.shownBank($0).map(\.key) }
        for item in first.warmupItems {
            first.submit(rightTry(item), for: item, in: .warmup)
            first.advance()
        }
        // Học → Quiz: the sample lesson has no Chơi since SK-078 (one step, was Học → Chơi → Quiz).
        first.advance()
        if first.hasPlay { first.advance() }
        #expect(first.step == .quiz(index: 0))
        first.submit(rightTry(first.quizItems[0]), for: first.quizItems[0], in: .quiz)
        first.advance()
        first.submit(rightTry(first.quizItems[1]), for: first.quizItems[1], in: .quiz)
        first.advance()
        #expect(first.step == .quiz(index: 2))

        let again = harness.session()
        #expect(again.progress.attemptId == first.progress.attemptId)
        #expect(items.map { again.shownOptions($0).map(\.key) + again.shownBank($0).map(\.key) } == before)
        for item in items {
            let shown = Set(again.shownOptions(item).map(\.key) + again.shownBank(item).map(\.key))
            switch item.answer {
            case .singleChoice(let choice): #expect(shown == Set(choice.options.map(\.key)))
            case .multiChoice(let choice): #expect(shown == Set(choice.options.map(\.key)))
            case .fillBlankBank(let fill): #expect(shown == Set(fill.bank.map(\.key)))
            case .trueFalse: #expect(shown.isEmpty, "true / false: two fixed cards")
            default: break
            }
        }
    }

    /// Scoring does not change: the right option at its new place is right, 1 point, and the
    /// history keeps the key, not the place.
    @Test func scoringUsesKeysNotPlaces() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        var picked: [String: String] = [:]
        play(session) { item in
            guard case .singleChoice = item.answer else { return [rightTry(item)] }
            let right = session.shownOptions(item).first { $0.correct }!
            picked[item.key] = right.key
            return [.selected(right.key)]
        }
        let record = try #require(harness.store.history().first)
        #expect(record.answers.allSatisfy { $0.correct && $0.points == 1 })
        for (slot, item) in session.quizItems.enumerated() {
            guard let key = picked[item.key] else { continue }
            #expect(record.answers.first { $0.slot == slot + 1 }?.answer == [.selected(key)])
        }
    }

    @Test func chartKeepsBarsAndOptionsTogether() throws {
        let lesson = try Repo.lesson { object in
            var quiz = object["quiz"] as! [[String: Any]]
            quiz[3] = [
                "id": "4c7d2a10-7b3e-4f4a-9a51-0d2e5c6b7a81", "key": "q4", "format": "picture_bar_chart", "version": 1, "dok": 2,
                "prompt": ["en": "Which soil let the most water through?", "vi": "Đất nào cho nhiều nước chảy qua nhất?"],
                "hint": ["en": "Look at the tallest bar.", "vi": "Nhìn cột cao nhất."],
                "explanation_correct": ["en": "Sand.", "vi": "Cát."], "explanation_wrong": ["en": "Sand.", "vi": "Cát."],
                "chart": ["bars": [
                    ["key": "garden", "label": ["en": "garden soil", "vi": "đất vườn"], "value": 6],
                    ["key": "sand", "label": ["en": "sandy soil", "vi": "đất cát"], "value": 9],
                    ["key": "clay", "label": ["en": "clay soil", "vi": "đất sét"], "value": 2],
                ]],
                "options": [
                    ["key": "o_garden", "label": ["en": "garden soil", "vi": "đất vườn"], "correct": false],
                    ["key": "o_sand", "label": ["en": "sandy soil", "vi": "đất cát"], "correct": true],
                    ["key": "o_clay", "label": ["en": "clay soil", "vi": "đất sét"], "correct": false],
                ],
            ]
            object["quiz"] = quiz
        }
        let harness = try SessionHarness(lesson: lesson)
        defer { harness.cleanUp() }
        let session = harness.session()
        let chart = try #require(session.quizItems.first { $0.key == "q4" })
        guard case .pictureBarChart(let fields) = chart.answer else { Issue.record("q4 is not a chart"); return }
        #expect(session.shownOptions(chart) == fields.options, "options[i] answers bars[i]: never shuffled")
        #expect(BarChartLayout.usesBlocks(fields.chart.bars.map(\.value)))
    }
}

// MARK: - Order sequence (việc 2)

@MainActor
@Suite struct OrderLockTests {
    static let answer = ["q4_snail", "q4_decay", "q4_layers", "q4_found"]

    /// `da-va-dat/08` q4 (file `07-…` since SK-062; q4 unchanged by SK-063): snail, layers, decay, found → snail (place 1) and found (place 4) stay
    /// and are locked; decay and layers go back. SK-139 (08/12): the card `q4_decay` now reads
    /// "its soft body rots away" (`version` 3); its key, the four keys and their order are kept.
    @Test func rightPlacesLockAfterAWrongTry() {
        let wrong = ["q4_snail", "q4_layers", "q4_decay", "q4_found"]
        let status = QuestionStatus.retry(last: .order(wrong))
        let locked = ExplorerOrderBoard.locked(answer: Self.answer, status: status)
        #expect(locked == [0, 3])
        let draft = ExplorerOrderBoard.draft(answer: Self.answer, locked: locked)
        #expect(draft == ["q4_snail", nil, nil, "q4_found"])
        // A locked place takes no other card, a locked card does not move.
        #expect(ExplorerOrderBoard.placing("q4_decay", at: 0, in: draft, locked: locked) == nil)
        #expect(ExplorerOrderBoard.placing("q4_snail", at: 1, in: draft, locked: locked) == nil)
        // The free places fill as before; the second try is the whole order.
        let one = ExplorerOrderBoard.placing("q4_decay", at: 1, in: draft, locked: locked)
        #expect(one == ["q4_snail", "q4_decay", nil, "q4_found"])
        #expect(ExplorerOrderBoard.placing("q4_layers", at: 2, in: one!, locked: locked) == Self.answer)
        // Nothing is locked before a try, after the last one, or while the try's name is read.
        #expect(ExplorerOrderBoard.locked(answer: Self.answer, status: .open).isEmpty)
        #expect(ExplorerOrderBoard.locked(answer: Self.answer, status: .done(correct: false, firstTry: false, last: .order(wrong))).isEmpty)
    }

    /// Explorer `goi-ten-va-nhom-dong-vat/04` q4: eggs, frog, tadpole → eggs locked.
    @Test func explorerLocksTheEggs() {
        let answer = ["q4_eggs", "q4_tadpole", "q4_frog"]
        let locked = ExplorerOrderBoard.locked(answer: answer, status: .retry(last: .order(["q4_eggs", "q4_frog", "q4_tadpole"])))
        #expect(locked == [0])
        #expect(ExplorerOrderBoard.draft(answer: answer, locked: locked) == ["q4_eggs", nil, nil])
    }

    /// The session's scoring does not change: right on the second try is right with 0 points, and
    /// `answer` keeps both tries (`da-va-dat/08`, file `07-…` since SK-062, when the pack is built).
    @Test(.enabled(if: EmbeddedPack.isBuilt)) func secondTryRightScoresAsBefore() async throws {
        let lesson = try EmbeddedPack.lesson("da-va-dat", "hoa-thach-hinh-thanh-the-nao", in: try await EmbeddedPack.library())
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("OrderLockTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let session = try packSession(lesson, presentation: .discoverer, directory: directory)
        let item = try #require(session.quizItems.first { $0.key == "q4" })
        guard case .orderSequence(let order) = item.answer else { Issue.record("q4 is not an order"); return }
        #expect(order.answer == Self.answer)
        #expect(session.shownOrderCards(item).map(\.key) != order.answer)
        let wrong = Try.order(["q4_snail", "q4_layers", "q4_decay", "q4_found"])
        #expect(session.submit(wrong, for: item, in: .quiz) == .retry(last: wrong))
        #expect(session.submit(.order(order.answer), for: item, in: .quiz) == .done(correct: true, firstTry: false, last: .order(order.answer)))
        let score = try #require(session.itemScore(of: item, in: .quiz))
        #expect(score.finalCorrect && score.points == 0)
        #expect(session.tries(for: item, in: .quiz) == [wrong, .order(order.answer)])
    }

    /// iPhone from 4 cards: two rows (4 → 2 + 2, 5 → 3 + 2), never narrower than the age
    /// group's touch target, never wider than the frame; 3 cards and iPad: one row. Phone widths
    /// of iPhone 16e (375 − 40), 16 / 16 Pro (≈ 353), 16 Pro Max (430 − 40); iPad frame 544.
    @Test(arguments: [335.0, 353.0, 390.0])
    func boardFitsThePhone(width: Double) {
        let content = CGFloat(width) - 5
        for count in 3...5 {
            let layout = OrderLayout(count: count, isRegular: false, width: content)
            #expect(layout.rows.flatMap { $0 } == Array(0..<count))
            #expect(layout.rows.count == (count >= 4 ? 2 : 1))
            if count == 4 { #expect(layout.rows == [[0, 1], [2, 3]]) }
            if count == 5 { #expect(layout.rows == [[0, 1, 2], [3, 4]]) }
            #expect(layout.place >= 72, "\(count) cards at \(width): \(layout.place) (Explorer 72, Discoverer 56)")
            #expect(layout.place <= OrderLayout.placeMax)
            for row in layout.rows {
                #expect(layout.rowWidth(row.count) + 2 * OrderLayout.stripPadding <= content + 0.5)
            }
        }
        let regular = OrderLayout(count: 4, isRegular: true, width: 544 - 5)
        #expect(regular.rows == [[0, 1, 2, 3]])
        #expect(regular.place >= 72 && regular.place <= OrderLayout.placeMaxRegular)
    }
}

// MARK: - Bar chart (việc 3)

@Suite struct BarChartLayoutTests {
    @Test func blocksOnlyForWholeNumbersUpToTen() {
        #expect(BarChartLayout.usesBlocks([6, 9, 2]))
        #expect(BarChartLayout.usesBlocks([0, 10]))
        #expect(!BarChartLayout.usesBlocks([6.5, 9, 2]), "one bar not whole: the whole chart is solid")
        #expect(!BarChartLayout.usesBlocks([11, 2]))
        #expect(!BarChartLayout.usesBlocks([]))
    }

    /// `min(28, (H − (top − 1) · 3) / top)`, H = 200.
    @Test func blockHeightFillsTheChart() {
        #expect(BarChartLayout.blockHeight(chartHeight: 200, top: 2) == 28)
        #expect(abs(BarChartLayout.blockHeight(chartHeight: 200, top: 9) - 176.0 / 9) < 0.001)
        #expect(abs(BarChartLayout.blockHeight(chartHeight: 200, top: 10) - 17.3) < 0.001)
        let top = 9.0, height = BarChartLayout.blockHeight(chartHeight: 200, top: top)
        #expect(height * top + 3 * (top - 1) <= 200.001)
    }
}

// MARK: - Gợi ý and hint_used (việc 4)

@MainActor
@Suite struct HintTests {
    /// Criterion: hint opened on q4, then right on the first try → q4 `points = 1`,
    /// `hint_used = true`; the others false; the total is the same as without the hint.
    @Test func openingTheHintMarksOnlyThatQuestion() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        let q4 = session.quizItems[3]
        play(session) { item in
            if item.key == q4.key {
                session.markHintUsed(item, in: .quiz)
                #expect(session.hintOpened(item, in: .quiz))
            }
            return [rightTry(item)]
        }
        let record = try #require(harness.store.history().first)
        let q4Answer = try #require(record.answers.first { $0.slot == 4 })
        #expect(q4Answer.hintUsed && q4Answer.points == 1 && q4Answer.correct)
        #expect(record.answers.filter(\.hintUsed).map(\.slot) == [4])

        let plain = try SessionHarness(lesson: harness.lesson)
        defer { plain.cleanUp() }
        let without = plain.session()
        play(without) { [rightTry($0)] }
        #expect(without.summary?.score == session.summary?.score)
        #expect(without.summary?.xp == session.summary?.xp)
    }

    /// Criterion: a wrong try, then the hint the app reads by itself → `hint_used` stays false.
    /// The hint of a question already done is not counted; a Khởi động hint never marks a quiz key.
    @Test func onlyTheButtonBeforeTheEndCounts() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        let w1 = session.warmupItems[0]
        session.markHintUsed(w1, in: .warmup)
        #expect(session.hintOpened(w1, in: .warmup))
        #expect(session.progress.hintsUsed == ["warmup/" + w1.key])
        play(session) { item in
            if item.key == "q1" { return [wrongTry(item), rightTry(item)] }
            return [rightTry(item)]
        }
        let record = try #require(harness.store.history().first)
        #expect(record.answers.allSatisfy { !$0.hintUsed })

        let other = try SessionHarness()
        defer { other.cleanUp() }
        let late = other.session()
        let q6 = late.quizItems[5]
        guard case .trueFalse = q6.answer else { Issue.record("q6 is not a true / false"); return }
        while late.step != .quiz(index: 5) {
            switch late.step {
            case .warmup(let index): late.submit(rightTry(late.warmupItems[index]), for: late.warmupItems[index], in: .warmup)
            case .learn: for group in late.exploreBlock?.groups ?? [] { late.selectGroup(group.key) }
            case .quiz(let index): late.submit(rightTry(late.quizItems[index]), for: late.quizItems[index], in: .quiz)
            default: break
            }
            late.advance()
        }
        late.submit(rightTry(q6), for: q6, in: .quiz)
        late.markHintUsed(q6, in: .quiz)
        #expect(!late.hintOpened(q6, in: .quiz), "done: the button is hidden and counts nothing")
    }
}

// MARK: - Tổng kết (việc 5)

@MainActor
@Suite struct RecapTests {
    /// Quiz → Tổng kết → Thưởng; the attempt is finished on the way into Tổng kết (history
    /// written once, progress removed), and going on to the reward adds nothing.
    @Test func recapFinishesTheAttemptOnce() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        #expect(Array(session.steps.suffix(3)) == [.quiz(index: 5), .recap, .reward])
        #expect(session.step(after: .quiz(index: 5)) == .recap)
        play(session) { [rightTry($0)] }
        // `play` stops on Tổng kết, then goes on to the reward.
        #expect(harness.store.history().count == 1)
        #expect(harness.store.inProgress(lessonId: harness.lesson.id, childId: harness.child, now: harness.clock.now) == nil)
        let record = try #require(session.summary?.record)
        #expect(session.step == .reward)
        #expect(harness.store.history().map(\.id) == [record.id])
        #expect(session.summary?.record == record)
        #expect(session.phaseIndex == session.phases.count - 1, "the last square: Quiz")
        // The next time the lesson opens it is a new attempt.
        #expect(harness.session().progress.attemptId != record.id)
    }

    /// The app killed on Tổng kết: the attempt is already in the history (once); opening the
    /// lesson starts a new attempt.
    @Test func killedOnTheRecapKeepsTheLesson() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        playToRecap(session)
        #expect(session.step == .recap)
        let record = try #require(session.summary?.record)
        #expect(harness.store.history().map(\.id) == [record.id])
        // A new session (the app opened again) does not finish anything twice.
        let again = harness.session()
        #expect(again.progress.attemptId != record.id)
        #expect(again.step == .warmup(index: 0))
        #expect(harness.store.history().count == 1)
    }

    /// Criterion: an `in_progress/<lesson>.json` written before SK-047 (step `quiz`, index 5, all
    /// six answered) opens on the new app; `advance()` goes into Tổng kết with a summary.
    @Test func progressFileFromBeforeTheRecapOpens() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let lesson = harness.lesson
        let tries = lesson.quiz.map { item -> String in
            let attempt = try! JSONEncoder().encode([rightTry(item)])
            return "\"\(item.key)\" : \(String(decoding: attempt, as: UTF8.self))"
        }.joined(separator: ",\n    ")
        let attemptId = UUID()
        // As the pre-SK-047 encoder wrote it (`AttemptStore.encoder`: sorted keys, ISO 8601).
        let file = """
        {
          "attempt_id" : "\(attemptId.uuidString)",
          "child_id" : "\(harness.child.uuidString)",
          "explore_seen" : [ "carb", "protein" ],
          "explore_selected" : "carb",
          "hints_used" : [ ],
          "is_paused" : false,
          "lesson_id" : "\(lesson.id.uuidString)",
          "play_completed" : true,
          "quiz_tries" : {
            \(tries)
          },
          "started_at" : "2026-10-29T02:50:00Z",
          "step" : { "index" : 5, "name" : "quiz" },
          "tray" : [ ],
          "updated_at" : "2026-10-29T02:59:00Z",
          "warmup_tries" : { }
        }
        """
        let url = harness.store.inProgressURL(lessonId: lesson.id)
        try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        try Data(file.utf8).write(to: url)

        let session = harness.session()
        #expect(session.progress.attemptId == attemptId)
        #expect(session.step == .quiz(index: 5))
        #expect(session.summary == nil)
        session.advance()
        #expect(session.step == .recap)
        let summary = try #require(session.summary)
        #expect(summary.record.id == attemptId)
        #expect(summary.score.correct == 6)
        // SK-078: the file says `play_completed: true` (the tray of an older pack); lesson 1 has no
        // game any more, so no `xp_game_complete`.
        #expect(!session.progress.playCompleted)
        #expect(summary.xp.gameComplete == 0)
        #expect(harness.store.history().count == 1)
    }

    /// `recap` round-trips in the progress file (only an unfinished write could leave it there);
    /// a session opened on it finishes the attempt.
    @Test func recapStepRoundTrips() throws {
        let data = try AttemptStore.encoder.encode(AttemptProgress.Step.recap)
        #expect(String(decoding: data, as: UTF8.self).contains("\"recap\""))
        #expect(try AttemptStore.decoder.decode(AttemptProgress.Step.self, from: data) == .recap)
    }

    /// Lesson 1: three key points with the pictures of their Học groups; Na's line (q6, answer
    /// false) and its explanation; the words of `word_list`; the objective. What plays by itself.
    @Test func recapOfLessonOne() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let session = harness.session()
        let recap = session.recap
        #expect(recap.keyPoints.map(\.text) == harness.lesson.keyPoints)
        #expect(recap.keyPoints.allSatisfy { $0.image != nil })
        let q6 = harness.lesson.quiz[5]
        guard case .trueFalse(let tf) = q6.answer else { Issue.record("q6"); return }
        let myth = try #require(recap.myth)
        #expect(myth.claim == (tf.statement ?? q6.prompt))
        #expect(myth.truth == q6.explanationCorrect)
        #expect(myth.claimIsTrue == tf.answer)
        let termKeys = session.wordList?.termKeys ?? []
        #expect(recap.words.map(\.key) == termKeys)
        #expect(recap.objective == harness.lesson.objective)
        // The fixture has no clips: nothing to read by itself (the voiced test below has them).
        #expect(session.autoplayUtterance(for: .recap) == nil)
    }

    /// Criterion: a lesson without `word_list` → page 2 has no words, nothing breaks.
    @Test func lessonWithoutWordList() throws {
        let lesson = try Repo.lesson { object in
            object["learn"] = (object["learn"] as! [[String: Any]]).filter { $0["type"] as? String != "word_list" }
        }
        let harness = try SessionHarness(lesson: lesson)
        defer { harness.cleanUp() }
        let session = harness.session()
        #expect(session.wordList == nil)
        #expect(session.recap.words.isEmpty)
        #expect(!session.spokenShown(on: .recap).isEmpty)
        play(session) { [rightTry($0)] }
        #expect(session.summary != nil)
    }

    /// The voice of Tổng kết on the voiced fixture: page 1 reads the three key points in turn,
    /// page 2 the claim and the truth, then the objective; every shown line has its clip.
    @Test func recapReadsKeyPointsThenMythThenObjective() throws {
        let (session, harness) = try LessonSpeechTests.session(voice: .en)
        defer { harness.cleanUp() }
        #expect(session.recapFirstPageReading.map(\.id) == ["recap.key_point.0", "recap.key_point.1", "recap.key_point.2"])
        #expect(session.autoplayUtterance(for: .recap) == session.recapFirstPageReading.first)
        #expect(session.recapSecondPageReading.map(\.id) == ["recap.myth", "recap.objective"])
        let myth = try #require(session.recap.myth)
        #expect(session.recapMythUtterance(myth).clips.map(\.text) == [myth.claim.en, myth.truth.en])
        #expect(session.step(after: .recap) == .reward)
    }

    /// Criterion (pack): `ho-hap/01` Na wrong, words breathe, oxygen, chest (and gills since pack ceeb1eb6912a); `ho-hap/02` Na right;
    /// Explorer `/08` (q6 true / false, false) has the card, `/06` (q6 single choice) and `/07`
    /// (q6 true / false, true) have none.
    @Test(.enabled(if: EmbeddedPack.isBuilt)) func mythCardsOfTheTicketLessons() async throws {
        let library = try await EmbeddedPack.library()
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("RecapTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }

        let breathe = try packSession(EmbeddedPack.lesson("ho-hap", "vi-sao-ta-phai-tho", in: library), presentation: .discoverer, directory: directory)
        let wrong = try #require(breathe.recap.myth)
        #expect(wrong.claim.en == "I breathe out the same air I breathe in.")
        // SK-134 (pack 090476bfe185, 08/12): q6's explanation and the objective were reworded to
        // the K1–K16 rubric (axis question "What does each breath do for your body?"); the claim,
        // Na wrong and the four words are unchanged.
        #expect(wrong.truth.en == "You keep some oxygen, so the air out has less.")
        #expect(!wrong.claimIsTrue && wrong.speaker == "na")
        // Pack ceeb1eb6912a (content-editor 15/11): `gills` joined the new words.
        #expect(breathe.recap.words.map(\.key) == ["breathe", "oxygen", "chest", "gills"])
        #expect(breathe.recap.objective.en == "I can say what each breath does for me.")

        // SK-194 (pack 17f6051dd2d4, 23/12): Na is now wrong in `/03`; `/02` still has Na right.
        let path = try packSession(EmbeddedPack.lesson("ho-hap", "duong-di-cua-khong-khi", in: library), presentation: .discoverer, directory: directory)
        #expect(path.recap.myth?.claimIsTrue == true)

        let animals = "goi-ten-va-nhom-dong-vat"
        let sea = try packSession(EmbeddedPack.lesson(animals, "oc-bach-tuoc-va-con-vat-bien", in: library), presentation: .explorer, directory: directory)
        #expect(sea.recap.myth?.claimIsTrue == false)
        #expect(sea.recap.myth?.image != nil)
        let food = try packSession(EmbeddedPack.lesson(animals, "con-vat-an-gi", in: library), presentation: .explorer, directory: directory)
        #expect(food.recap.myth == nil)
        // SK-161 (S, 10/12): `omnivore` left the words (K14 Explorer ≤ 2); the third group keeps
        // its label "Eat both". Before: herbivore, carnivore, omnivore.
        #expect(food.recap.words.map(\.key) == ["herbivore", "carnivore"])
        let insects = try packSession(EmbeddedPack.lesson(animals, "con-trung-va-con-vat-nhieu-chan", in: library), presentation: .explorer, directory: directory)
        #expect(insects.recap.myth == nil)
        #expect(!insects.spokenShown(on: .recap).isEmpty)
    }

    private func playToRecap(_ session: LessonSession) {
        while session.step != .recap {
            switch session.step {
            case .warmup(let index): session.submit(rightTry(session.warmupItems[index]), for: session.warmupItems[index], in: .warmup)
            case .learn: for group in session.exploreBlock?.groups ?? [] { session.selectGroup(group.key) }
            case .play:
                // Basket by basket (works with every basket open and with one at a time).
                for group in session.sort?.groups ?? [] {
                    for item in session.sort?.items ?? [] where item.group == group.key { session.sortMove(.drag(item.key, to: item.group)) }
                }
            case .quiz(let index): session.submit(rightTry(session.quizItems[index]), for: session.quizItems[index], in: .quiz)
            case .recap, .reward: return
            case .experiment, .openResponse: break
            }
            session.advance()
        }
    }
}

// MARK: - Key point pictures

@Suite struct KeyPointPicturesTests {
    /// The designer's table (`Quiz-Dot1.html`, "Hình thẻ ý chính", 15/11): the lessons whose
    /// key point n does not take group n, as 1-based group numbers. Every other lesson keeps 1, 2, 3.
    ///
    /// Tester 19/11 (SK-053, "Rà ảnh (tester 19/11, lượt 2)" and "lượt 3"): added the 18 Explorer
    /// lessons written since 15/11 (*Nơi sống trên Trái Đất* 4, *Thời tiết và các mùa* 3, *Cơ thể
    /// của em* 3, *Cây quanh em* 3, *Lớn lên* 5), each read line by line against the Học group it
    /// takes. The matcher was re-implemented outside Swift and reproduces all 34 old rows byte for
    /// byte, so the new rows are what the engine really does, not a guess.
    ///
    /// Two *Lớn lên* lessons matched wrongly at first (lượt 2, B6 and B7: the animal line took the
    /// *People* picture, and "the young start a new life cycle" took the old banyan tree). They
    /// were kept out of this table until content-editor reworded the two Học groups (lượt 3);
    /// they now take `[2, 1, 4]` and `[1, 4, 3]` and are in the table like the rest.
    ///
    /// SK-062 (ios-dev 22/11): eight rows left with their lessons, archived (`archived: true`, the
    /// library leaves them out, so the count below would miss them): `an-uong-lanh-manh/mam-com-can-bang`
    /// [2, 1, 3], `da-va-dat/da-dung-lam-gi` [1, 4, 3], `da-va-dat/nhieu-cach-tao-thanh-hoa-thach`
    /// [1, 2, 4], `da-va-dat/mary-anning-nguoi-san-hoa-thach` [1, 2, 4], `da-va-dat/nha-dia-chat-lam-gi`
    /// [1, 3, 4], `ho-hap/giu-phoi-khoe` [2, 3, 4], `nao-bo-va-giac-quan/ngu-du-giac-va-doi-mu-bao-hiem`
    /// [1, 3, 4], `thoi-tiet-va-thien-tai/an-toan-khi-co-bao-lu` [1, 2, 4].
    ///
    /// SK-063 (ios-dev 22/11, pack of 22/11 21:12): the app's matcher run on the Mac on every lesson
    /// of the pack (the 39 rows SK-063 did not touch came out as before), each new row read
    /// against its Học groups. Reworked lessons: `cac-chau-luc-va-dai-duong` [1, 3, 5] → [1, 3, 2]
    /// (key point 3 is now the seven continents and five oceans, it takes "More continents"),
    /// `lam-quen-voi-da` [1, 2, 4] → [1, 3, 4], `hoa-thach-hinh-thanh-the-nao` (merged) [1, 2, 4] →
    /// [2, 3, 4], `mua-mua-bao` [1, 2, 4] → [2, 3, 4]; `cac-loai-dat-o-viet-nam` now keeps 1, 2, 3
    /// and left the table. New lessons that move: five rows below; `da-sinh-ra-the-nao`,
    /// `moi-loai-tho-mot-kieu` and `sat-lo-dat-va-lu-quet` keep 1, 2, 3.
    static let table: [String: [Int]] = [
        "be-mat-trai-dat/dat-va-nuoc-tren-trai-dat": [1, 3, 2],
        "be-mat-trai-dat/cac-chau-luc-va-dai-duong": [1, 3, 2],
        // `da-va-dat/*`: moved to the SK-138 / SK-139 / SK-140 block below (rewritten 08/12).
        // `khung-long/hoa-thach-ke-chuyen-khung-long`: moved to the SK-133 / SK-134 block below.
        // `nao-bo-va-giac-quan/*`, `thoi-tiet-va-thien-tai/*`: moved to the SK-136 / SK-137 block
        // below (rewritten 08/12).
        // SK-063 new lessons (ios-dev 22/11); `da-va-dat/*` moved to the SK-138 / SK-139 / SK-140 block.
        "chuoi-thuc-an/con-vat-kiem-an-the-nao": [1, 2, 4],
        "chuoi-thuc-an/chuoi-thuc-an-la-gi": [1, 4, 3],
        "chuoi-thuc-an/moi-loai-mot-vai": [1, 2, 4],
        "chuoi-thuc-an/so-sanh-cac-chuoi-thuc-an": [1, 2, 4],
        "goi-ten-va-nhom-dong-vat/con-vat-nuoi-trong-nha": [2, 4, 3],
        "goi-ten-va-nhom-dong-vat/dong-vat-co-vu": [1, 2, 4],
        "goi-ten-va-nhom-dong-vat/chim-va-bo-sat": [1, 3, 4],
        // SK-074 đợt 4 (27/11, content-editor #1): `validate --key-points` gives the same rows.
        "goi-ten-va-nhom-dong-vat/co-the-cac-con-vat": [4, 3, 1],
        "goi-ten-va-nhom-dong-vat/con-trung-va-con-vat-nhieu-chan": [1, 2, 5],
        // SK-161 (ios-dev 10/12, lô E1, pack not built yet): Explorer #1–#3 reviewed to the K1–K16
        // rubric at the Explorer threshold. Rows from dev's "dev pha A2" table of `validate
        // --key-points` (19 lessons, 15 as before, 0 `key_point_picture`). Four rows change:
        // `con-vat-an-gi` [1, 2, 4] → [1, 3, 4] (rebuilt: `omnivore` left), `vat-song-hay-khong-song`
        // [1, 2, 4] → [1, 3, 4], `noi-song-cua-con-vat` joins with [2, 1, 3], `nhung-noi-song-nho-xiu`
        // [1, 4, 3] → [1, 4, 2]. Content-editor T vòng 3 reworded the "In dry leaves" group of
        // `nhung-noi-song-nho-xiu` after A2; dev A3 measures it again, and this row follows if it moves.
        "goi-ten-va-nhom-dong-vat/con-vat-an-gi": [1, 3, 4],
        "sinh-vat-song-o-dau/vat-song-hay-khong-song": [1, 3, 4],
        "sinh-vat-song-o-dau/vat-song-nao-cung-cu-dong": [1, 2, 4],
        "sinh-vat-song-o-dau/noi-song-cua-con-vat": [2, 1, 3],
        "sinh-vat-song-o-dau/nhung-noi-song-nho-xiu": [1, 4, 2],
        // Added by the tester 19/11 (SK-053 lượt 2); each one read against its Học groups.
        // SK-162 (ios-dev 11/12, lô E2, pack not built yet): Explorer #4–#6 reviewed to the K1–K16
        // rubric at the Explorer threshold. Rows from dev's "dev pha A2" table of `validate
        // --key-points` (20 lessons, 14 as before; dev A3 measures again on the built pack). Six
        // rows change: `moi-con-vat-mot-noi-song` [2, 1, 3] → [3, 2, 1], `nam-cuc` [1, 3, 2] left
        // (now 1, 2, 3), `sa-mac` joins with [1, 3, 4], `thoi-tiet-hom-nay` [2, 1, 3] → [1, 3, 4],
        // `nam-giac-quan-cua-em` [1, 2, 5] → [1, 3, 5], `nhin-ngui-va-nghe` [2, 4, 3] → [2, 1, 4].
        "noi-song-tren-trai-dat/moi-con-vat-mot-noi-song": [3, 2, 1],
        "noi-song-tren-trai-dat/bien-va-dai-duong": [1, 2, 4],
        "noi-song-tren-trai-dat/bac-cuc": [1, 3, 2],
        "noi-song-tren-trai-dat/sa-mac": [1, 3, 4],
        "thoi-tiet-va-cac-mua/thoi-tiet-hom-nay": [1, 3, 4],
        // SK-075 (SK-074 đợt 3, 27/11): `mua-mua-va-mua-kho` now keeps 1, 2, 3 and left the
        // table; three reworked lessons move (same rows as `validate --key-points`).
        "thoi-tiet-va-cac-mua/mua-xuan-va-mua-he": [1, 2, 4],
        "thoi-tiet-va-cac-mua/mua-lai-ve": [1, 4, 3],
        "sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho": [1, 3, 4],
        "thoi-tiet-va-cac-mua/mua-thu-va-mua-dong": [1, 2, 4],
        "co-the-cua-em/bo-phan-ben-ngoai-co-the": [1, 2, 4],
        "co-the-cua-em/nam-giac-quan-cua-em": [1, 3, 5],
        // SK-162 (was [2, 4, 3]): groups are Look, Smell (bread), Hear, Keep safe; key points 2 and
        // 3 both fit Keep safe best (`same_best_group`, warning accepted by phiên chính 11/12): 3
        // takes it, 2 takes Look, 1 takes Smell.
        "co-the-cua-em/nhin-ngui-va-nghe": [2, 1, 4],
        // SK-163 (ios-dev 11/12, lô E3, pack not built yet): Explorer #7–#10 reviewed to the K1–K16
        // rubric at the Explorer threshold. Rows from dev's "dev pha A2" table of `validate
        // --key-points` (25 lessons, 21 as before; dev A3 measures again on the built pack). Four
        // rows change: `rau-qua-ta-an-la-phan-nao-cua-cay` [1, 2, 4] → [2, 1, 4] (key point 1 takes
        // "Stems and leaves", 2 takes "Roots"), `la-cay-nhieu-hinh-nhieu-co` joins with [1, 2, 4]
        // (key point 3 takes "Tiny leaves"), `hoa-nhieu-mau-nhieu-hinh` [1, 3, 2] → [4, 3, 1],
        // `vong-doi-cua-cay` [1, 2, 4] → [1, 3, 4] (key point 2 takes "Fruit and seeds").
        "cay-quanh-em/cay-co-hoa-re-than-la-hoa": [1, 3, 4],
        // 1 takes "No flowers", 2 takes "Colours", 3 takes "Petals". SK-164 (R): key point 3 is
        // "Petals are big and soft." now, sharing its words with the Petals group (it was "do not
        // pick them", no shared word, `key_point_picture` accepted at SK-163); same row (dev A1).
        "cay-quanh-em/hoa-nhieu-mau-nhieu-hinh": [4, 3, 1],
        "cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay": [2, 1, 4],
        "cay-quanh-em/la-cay-nhieu-hinh-nhieu-co": [1, 2, 4],
        // SK-163 vòng 3 (dev A3): `lon-len/vat-song-nao-cung-co-vong-doi` [1, 4, 3] left the table:
        // key point 2 is now "Puppies grow, then grow old." and takes "Grow", so it keeps 1, 2, 3.
        "lon-len/con-vat-de-con": [1, 2, 4],
        "lon-len/con-vat-doi-hinh-dang": [1, 2, 4],
        "lon-len/vong-doi-cua-cay": [1, 3, 4],
        "lon-len/muon-lon-len-con-vat-can-gi": [2, 1, 4],
        // Added by the tester 19/11 (SK-058, "Rà ảnh (tester 19/11, lượt 2)"): *Núi, sông và biển*,
        // read against the Học group and the picture each one takes. *Đồng bằng và ruộng lúa* keeps
        // 1, 2, 3 after content-editor swapped its last two groups, so it is not in this table.
        "nui-song-va-bien/dat-lien-va-bien": [1, 2, 4],
        "nui-song-va-bien/nui-va-doi": [1, 2, 4],
        "nui-song-va-bien/song-va-ho": [1, 2, 4],
        // Key point 1 says beaches can be sandy *or* rocky and takes the sandy group (a tie with
        // the rocky one, broken by place); the recap card shows sand only. Written down in
        // `_topic.md`, "Ghép ý chính với ô Học".
        "nui-song-va-bien/bai-bien-dao-va-vinh": [1, 3, 4],
        "nui-song-va-bien/hang-dong": [1, 2, 4],
        // SK-061 (ios-dev 20/11): the six lessons of *Bầu trời ngày và đêm* all keep 1, 2, 3 (each
        // key point read against Học group n on the pack of 20/11), so none is in this table.
        // SK-065 (ios-dev 23/11): *Hệ Mặt Trời*, each key point read against its Học groups on the
        // pack of 23/11. Every lesson opens on a recall group (Explorer #10 or the lesson before),
        // so all eight move.
        // SK-144 (ios-dev 08/12, after content-editor vòng 3): the eight lessons rewritten to the
        // K1–K16 rubric keep their rows (`validate --key-points` on the md, 0 `key_point_picture`).
        // Lesson 3 swapped Học groups 3 and 4 with key points 2 and 3, so [2, 3, 4] still holds;
        // lesson 4 lost Học group 5 (Moon rock), which no key point took.
        "he-mat-troi/trai-dat-tu-quay-ngay-va-dem": [2, 3, 4],
        "he-mat-troi/trai-dat-quay-quanh-mat-troi-mot-nam": [2, 3, 5],
        "he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat": [2, 3, 4],
        "he-mat-troi/mat-trang-trang-tron-trang-khuyet": [2, 3, 4],
        // Weak but not wrong: key point 2 ("the four planets nearest the Sun have hard ground")
        // takes "Mercury" (3 shared words against 2 for "Eight planets").
        "he-mat-troi/cac-hanh-tinh-da": [1, 2, 4],
        "he-mat-troi/cac-hanh-tinh-khong-lo": [1, 4, 3],
        // SK-144: key point 1 "A ball of ice and dust grows a glowing tail" shares "ball", "ice",
        // "dust" with the "Comet" group and does not take "Night sky".
        "he-mat-troi/sao-choi-thien-thach-va-sao-bang": [2, 3, 4],
        "he-mat-troi/nhat-thuc-va-nguyet-thuc": [2, 3, 4],
        // SK-066 (ios-dev 23/11): *Đại dương*, each key point read against its Học groups on the
        // pack of 23/11 (the app's matcher run on the Mac on every lesson of the pack: the 61 rows
        // above came out as before). Every lesson opens on a context group (Ocean, Fresh or salty,
        // Moving sea, Warm seas, Far below, Air breathers, Tides, Food chains) that no key point
        // names, so all eight take groups 2, 3, 4, each the group that says the same thing.
        // SK-148 (ios-dev 09/12; `validate --key-points` on the md, dev pha A2 and again after
        // content-editor vòng 4, 0 `key_point_picture`, 0 ties): the eight lessons rewritten to the K1–K16
        // rubric. Two rows move because the Học groups were reordered so the last group answers
        // the axis question: `vi-sao-nuoc-bien-man` [2, 3, 4] → [2, 4, 5] (Fresh or salty,
        // Dissolved, Dried up, From rocks, Salt stays) and `sinh-vat-phu-du` [2, 3, 4] → [2, 3, 5]
        // (Food chains, Tiny drifters, Two kinds, Glowing waves, Food for many). The other six keep
        // 2, 3, 4; `day-bien-co-gi` key point 3 takes Seamount 3 shared words against 1.
        "dai-duong/day-bien-co-gi": [2, 3, 4],
        "dai-duong/vi-sao-nuoc-bien-man": [2, 4, 5],
        "dai-duong/song-va-thuy-trieu": [2, 3, 4],
        "dai-duong/ran-san-ho": [2, 3, 4],
        "dai-duong/bien-sau-toi-tam": [2, 3, 4],
        "dai-duong/ca-voi-va-rua-bien-di-xa": [2, 3, 4],
        "dai-duong/bo-bien-va-vung-trieu": [2, 3, 4],
        "dai-duong/sinh-vat-phu-du": [2, 3, 5],
        // SK-067 (ios-dev 24/11): *Nước đổi dạng*, each key point read against its Học groups on the
        // pack of 24/11 (the app's matcher, built from `LessonRecap.swift`, run on the Mac on every
        // lesson of the pack: the 69 rows above came out as before). Six lessons open on a context
        // group (All around us, Breathing, Icy poles, Salt left behind, Into the air, Frozen water)
        // that no key point names, so they take groups 2, 3, 4; *Nóng lên, lạnh đi* opens on two
        // (Melt and freeze, Thermometer) and takes 3, 4, 5. Every key point shares four words or
        // more with the group it takes: none is weak.
        // SK-152 (ios-dev 09/12; `validate --key-points` on the md, dev pha A2, 0 `key_point_picture`,
        // 0 ties, every gap 2 or more): the seven lessons rewritten to the K1–K16 rubric. Four rows
        // move because the Học groups were reordered so the last group answers the axis question
        // and a group no key point names sits fourth: `khong-khi-o-quanh-ta` [2, 3, 4] → [2, 3, 5]
        // (Breathing, Air is a gas, Signs of air, Air in soil, Takes up space),
        // `bang-tan-nuoc-dong-bang` → [2, 3, 5] (Icy poles, Melting, Freezing, Rock melts too, Same
        // water), `nuoc-bay-hoi` → [2, 3, 5] (Salt left behind, Evaporating, Faster, Salt flats,
        // Still there), `bang-o-hai-cuc-va-tren-nui-cao` → [2, 3, 5] (Frozen water, Ice all year,
        // Glaciers, Melting faster, Icebergs). `the-ran-long-va-khi` keeps [2, 3, 4];
        // `suong-may-va-giot-nuoc` keeps [2, 3, 4] (Học and key points reordered together: Into the
        // air, Dew, Clouds and fog, Condensing); `nong-len-lanh-di` keeps [3, 4, 5] (six groups, the
        // last With grown-ups).
        "nuoc-doi-dang/the-ran-long-va-khi": [2, 3, 4],
        "nuoc-doi-dang/khong-khi-o-quanh-ta": [2, 3, 5],
        "nuoc-doi-dang/bang-tan-nuoc-dong-bang": [2, 3, 5],
        "nuoc-doi-dang/nong-len-lanh-di": [3, 4, 5],
        "nuoc-doi-dang/nuoc-bay-hoi": [2, 3, 5],
        "nuoc-doi-dang/suong-may-va-giot-nuoc": [2, 3, 4],
        "nuoc-doi-dang/bang-o-hai-cuc-va-tren-nui-cao": [2, 3, 5],
        // SK-068 (ios-dev 25/11): *Sông, hồ và vòng tuần hoàn nước*, each key point read against its
        // Học groups (the app's matcher, built from `LessonRecap.swift`, run on the Mac on the seven
        // lessons of `content/.build/json` of 25/11). Every lesson opens on a context group (Rivers
        // flow, Water moves rock, Carried away, Lakes and swamps, Sand and clay, Vapour and drops,
        // Gills and skin) that no key point names, so all seven take groups 2, 3, 4. Every key point
        // shares five words or more with the group it takes: none is weak.
        // SK-155 (ios-dev 09/12; `validate --key-points` on the md, dev pha A2, and again with
        // `keyPointPictures` of reference-engine.mjs on the md: 0 `key_point_picture`, 0 ties,
        // every key point 4 or more words ahead of the next group): the seven lessons rewritten to
        // the K1–K16 rubric. Lessons 1–4 keep [2, 3, 4]. Three rows move because lessons 5 and 7
        // were rebuilt and lesson 6 reordered so the last group answers the axis question:
        // `nuoc-ngam` [2, 3, 4] → [2, 3, 5] (Sand and clay, Soaking in, Groundwater, Oasis,
        // Springs), `vong-tuan-hoan-cua-nuoc` → [2, 3, 5] (Vapour and drops, Evaporating, Clouds
        // and rain, Three forms, The water cycle), `sinh-vat-o-song-va-ho` → [2, 3, 5] (Gills and
        // skin, Fresh water, Young in water, Along the banks, Fast or still).
        "song-ho-va-vong-tuan-hoan-nuoc/song-bat-dau-tu-dau": [2, 3, 4],
        "song-ho-va-vong-tuan-hoan-nuoc/thac-nuoc-va-hem-nui": [2, 3, 4],
        "song-ho-va-vong-tuan-hoan-nuoc/song-boi-dat": [2, 3, 4],
        "song-ho-va-vong-tuan-hoan-nuoc/ho-dam-va-vung-ngap-nuoc": [2, 3, 4],
        "song-ho-va-vong-tuan-hoan-nuoc/nuoc-ngam": [2, 3, 5],
        "song-ho-va-vong-tuan-hoan-nuoc/vong-tuan-hoan-cua-nuoc": [2, 3, 5],
        "song-ho-va-vong-tuan-hoan-nuoc/sinh-vat-o-song-va-ho": [2, 3, 5],
        // SK-101 (ios-dev vòng 3, 02/12): the Scientist sample *Vì sao có mùa?* has no
        // `explore_groups`; its groups are the five paragraphs of `read_passage` (label "", the
        // lead sentence; pm (f)), as `LessonSession.recapGroups` reads them. Same result as
        // `keyPointPictures` of `reference-engine.mjs` on the pack of 02/12 (0-based [1, 2, 0]).
        // `he-mat-troi-va-trong-luc/vi-sao-co-mua` [2, 3, 1]: moved to the SK-133 block below.
        // SK-116 vòng 2 (ios-dev 05/12): the rows the content tickets SK-097…SK-106 did not add
        // (Discoverer #12–#14, Scientist #2–#7), pinned from the pack of 05/12. Each row is what
        // the app's matcher gives: the 60 values of the failing run of 05/12 (tester, xcresult
        // `t116-unit`) and `keyPointPictures` of `reference-engine.mjs` on every lesson of
        // `content/.build/pack` agree row for row. Lessons open on a context group or paragraph
        // that no key point names, so the key points take later groups. Not read line by line
        // against the pictures (content-editor / designer may reword a group later).
        // SK-158 / SK-159 (ios-dev 10/12; `validate --key-points` on the md, dev pha A2, and again
        // with `keyPointPictures` of reference-engine.mjs on the md): Discoverer #12 and #13
        // rewritten to the K1–K16 rubric, every row holds (15/15). `am-cao-va-am-thap` keeps
        // [1, 3, 4] with Học rebuilt (`explore_loud` second); `bong-doi-theo-gio`,
        // `cau-vong-anh-sang-co-nhieu-mau`, `am-thanh-duoi-nuoc`, `to-va-nho-gan-va-xa` keep 1, 2, 3
        // (no row). No ties; closest lead 2 points (`can-anh-sang-de-nhin-thay` and
        // `nguon-sang-trong-tu-nhien` key point 1, `bong-doi-theo-gio` key points 2 and 3).
        "am-thanh-quanh-ta/am-cao-va-am-thap": [1, 3, 4],
        "am-thanh-quanh-ta/am-thanh-di-toi-tai": [1, 2, 4],
        "am-thanh-quanh-ta/am-thanh-sinh-ra-tu-rung-dong": [1, 2, 4],
        "am-thanh-quanh-ta/doi-va-ca-heo-nhin-bang-am-thanh": [2, 3, 4],
        "am-thanh-quanh-ta/tieng-vong-trong-hang-va-trong-nui": [1, 3, 4],
        "anh-sang-bong-va-cau-vong/anh-sang-di-theo-duong-thang": [1, 2, 4],
        "anh-sang-bong-va-cau-vong/bong-tu-dau-ra": [1, 3, 4],
        "anh-sang-bong-va-cau-vong/can-anh-sang-de-nhin-thay": [1, 2, 4],
        "anh-sang-bong-va-cau-vong/mat-ho-guong-va-anh-sang-phan-chieu": [1, 2, 4],
        "anh-sang-bong-va-cau-vong/nguon-sang-trong-tu-nhien": [1, 3, 4],
        "anh-sang-bong-va-cau-vong/vat-nao-cho-anh-sang-di-qua": [1, 3, 4],
        // SK-160 (ios-dev 10/12; `validate --key-points` on the md, dev pha A2): Discoverer #14
        // rewritten to the K1–K16 rubric, every row holds (6/6); `san-moi-va-can-bang-tu-nhien`
        // and `con-nguoi-thay-doi-noi-song` keep 1, 2, 3 (no row). No ties; closest lead 2 points.
        "bao-ve-thien-nhien/giu-thien-nhien": [1, 2, 4],
        "bao-ve-thien-nhien/khi-mot-loai-bien-mat": [1, 3, 4],
        "bao-ve-thien-nhien/loai-dang-gap-nguy-hiem": [1, 2, 4],
        "bao-ve-thien-nhien/luoi-thuc-an": [2, 3, 4],
        // Scientist #2 `cac-vi-sao-va-vu-tru`: moved to the SK-130 block below (rewritten 07/12).
        // SK-157 (ios-dev 10/12; `validate --key-points` on the md, dev pha A2, and again with
        // `keyPointPictures` of reference-engine.mjs on the md: 0 `key_point_picture`, 0 ties):
        // Discoverer #11 rewritten to the K1–K16 rubric. One row joins: `hoa-va-su-thu-phan`
        // [1, 2, 4] (key point 3 now takes Học group 4; it kept 1, 2, 3 before). The other
        // eight hold. Every key point leads the next group by two points or more (closest:
        // `la-lam-thuc-an-cho-cay` 3, `hoa-va-su-thu-phan` 3, `ong-buom-giup-hoa` 3,
        // `cay-moi-tu-canh-tu-cu` 2).
        "cay-song-the-nao/cay-moi-tu-canh-tu-cu": [2, 3, 4],
        "cay-song-the-nao/cay-thich-nghi-voi-noi-kho": [2, 3, 4],
        "cay-song-the-nao/hat-di-xa": [1, 2, 4],
        "cay-song-the-nao/hoa-va-su-thu-phan": [1, 2, 4],
        "cay-song-the-nao/la-lam-thuc-an-cho-cay": [2, 3, 4],
        "cay-song-the-nao/nuoc-di-trong-than-cay": [2, 3, 5],
        "cay-song-the-nao/ong-buom-giup-hoa": [2, 3, 4],
        "cay-song-the-nao/re-hut-nuoc": [2, 3, 5],
        "cay-song-the-nao/thi-nghiem-cay-thieu-mot-thu-thi-sao": [1, 3, 4],
        // Scientist #1 `he-mat-troi-va-trong-luc`: moved to the SK-133 block below (rewritten 08/12).
        // Scientist #4 `khi-hau-tren-trai-dat`: moved to the SK-138 / SK-139 / SK-140 block below
        // (rewritten 08/12).
        // Scientist #3 `trai-dat-chuyen-dong`: moved to the SK-136 / SK-137 block below (rewritten 08/12).
        // SK-143 (ios-dev 08/12, after content-editor vòng 3): Scientist #7 rewritten to the K1–K16
        // rubric; the eight rows hold (`validate --key-points` on the md, 0 `key_point_picture`).
        "vong-doi-va-sinh-san/con-vat-mang-thai-bao-lau": [2, 3, 4],
        "vong-doi-va-sinh-san/di-xa-de-sinh-san": [1, 2, 4],
        "vong-doi-va-sinh-san/hat-hay-canh": [1, 3, 4],
        "vong-doi-va-sinh-san/hat-ngu-cho-nay-mam": [1, 2, 4],
        // Weak but not wrong (SK-143): key point 1 ("Mice have many young each year, but elephants
        // have few") shares 2 words with paragraphs 1, 2 and 4 alike; the tie goes to the first.
        "vong-doi-va-sinh-san/loai-de-it": [1, 3, 4],
        "vong-doi-va-sinh-san/vong-doi-cua-chim": [2, 3, 5],
        "vong-doi-va-sinh-san/vong-doi-dong-vat-co-vu": [2, 3, 5],
        "vong-doi-va-sinh-san/vong-doi-ech-va-con-trung": [2, 3, 4],
        // SK-107 (pack 44778bfee12d, 05/12): Scientist #8 `da-dang-su-song`, read against
        // `keyPointPictures` of reference-engine.mjs on every lesson of the pack (154 rows move);
        // lesson 6 `xep-nhom-vi-sinh-vat` keeps 1, 2, 3.
        // SK-147 (ios-dev 09/12; `validate --key-points` on the md, dev pha A2 and again after
        // content-editor vòng 4, 0 `key_point_picture`, 0 ties): the eight lessons rewritten to the K1–K16
        // rubric keep their rows; lesson 6 still keeps 1, 2, 3 (no row). Weak but not wrong (one
        // point ahead of the next paragraph): `vi-sao-xep-nhom` 1 (paragraph 2 over 5),
        // `vi-sinh-vat` 2 (paragraph 3 over 5), `khoa-phan-loai` 1 (paragraph 1 over 5).
        "da-dang-su-song/vi-sao-xep-nhom": [2, 4, 5],
        "da-dang-su-song/dong-vat-co-xuong-song": [2, 3, 4],
        "da-dang-su-song/dong-vat-khong-xuong-song": [1, 3, 5],
        "da-dang-su-song/xep-nhom-thuc-vat": [1, 2, 5],
        "da-dang-su-song/vi-sinh-vat": [1, 3, 5],
        "da-dang-su-song/khoa-phan-loai": [1, 2, 4],
        "da-dang-su-song/tim-loai-moi": [1, 3, 4],
        // SK-108 (pack cc7854f05ce4) and SK-109 (pack a4640f32a8dd, 05/12): Scientist #5
        // `lich-su-trai-dat-va-su-song` 7/7 and Scientist #6 `di-truyen-va-thich-nghi` 6/6 move,
        // read against `keyPointPictures` of reference-engine.mjs on every lesson of the pack
        // (167 rows, the 154 before unchanged; the 8 archived rows above still left out).
        // SK-151 (ios-dev 09/12; `validate --key-points` on the md at dev pha A2, then
        // `keyPointPictures` of reference-engine.mjs on the md after content-editor vòng 4):
        // Scientist #5 rewritten to the K1–K16 rubric; the seven rows hold. Weak but not wrong:
        // `doc-lich-su-trong-lop-da` 3 (paragraph 5 one point over 2 and 3, {same, order});
        // `nhung-lan-tuyet-chung-lon` 3 after vòng 4 ties paragraphs 2 and 5 ({kind, live}) and
        // takes 5 only because key point 1 holds paragraph 2 with 6 words.
        "lich-su-trai-dat-va-su-song/trai-dat-ra-doi": [2, 3, 5],
        "lich-su-trai-dat-va-su-song/su-song-dau-tien": [2, 4, 5],
        "lich-su-trai-dat-va-su-song/doc-lich-su-trong-lop-da": [2, 3, 5],
        "lich-su-trai-dat-va-su-song/nhung-lan-tuyet-chung-lon": [2, 3, 5],
        "lich-su-trai-dat-va-su-song/thoi-ky-bang-ha": [1, 3, 5],
        "lich-su-trai-dat-va-su-song/con-nguoi-xuat-hien": [1, 3, 4],
        "lich-su-trai-dat-va-su-song/sinh-vat-thay-doi-qua-thoi-gian": [1, 4, 5],
        // SK-154 (ios-dev 09/12; `validate --key-points` on the md, dev pha A2, and again with
        // `keyPointPictures` of reference-engine.mjs on the md: 0 `key_point_picture`, 0 ties):
        // Scientist #6 rewritten to the K1–K16 rubric. One row moves: `di-truyen-hay-moi-truong`
        // [1, 2, 4] → [1, 3, 4] (key point 2 "Some features come from what is around a living
        // thing" now takes paragraph 3). The other five hold. Weak but not wrong (one point over
        // the next paragraph): `dong-vat-thich-nghi` 2, `thich-nghi-tot-thi-song-sot` 1.
        "di-truyen-va-thich-nghi/con-giong-bo-me": [2, 3, 4],
        "di-truyen-va-thich-nghi/di-truyen-hay-moi-truong": [1, 3, 4],
        "di-truyen-va-thich-nghi/dong-vat-thich-nghi": [2, 3, 5],
        "di-truyen-va-thich-nghi/thuc-vat-thich-nghi": [2, 4, 5],
        "di-truyen-va-thich-nghi/mo-chim-tren-dao": [2, 4, 5],
        "di-truyen-va-thich-nghi/thich-nghi-tot-thi-song-sot": [1, 3, 5],
        // SK-110 (pack 8c007520b447, 06/12, lượt 10): Scientist #9 `trai-dat-dang-nong-len` 8/8
        // move, read against `keyPointPictures` of reference-engine.mjs on every lesson of the pack
        // (175 rows, the 167 before unchanged, SK-117 lô 4–5 included).
        // SK-156 (ios-dev 10/12; `validate --key-points` on the md, dev pha A2, and again with
        // `keyPointPictures` of reference-engine.mjs on the md: 0 `key_point_picture`, 0 ties):
        // Scientist #9 rewritten to the K1–K16 rubric; the eight rows hold. Weak but not wrong
        // (one point over the next paragraph): `khi-nha-kinh` 1, `bang-tan-nuoc-bien-dang` 1.
        "trai-dat-dang-nong-len/nhien-lieu-hoa-thach": [2, 3, 4],
        "trai-dat-dang-nong-len/khi-nha-kinh": [2, 3, 4],
        "trai-dat-dang-nong-len/bang-tan-nuoc-bien-dang": [2, 3, 4],
        "trai-dat-dang-nong-len/sinh-vat-khi-trai-dat-nong-len": [2, 3, 4],
        "trai-dat-dang-nong-len/nang-luong-tu-anh-nang": [1, 2, 5],
        "trai-dat-dang-nong-len/nang-luong-tu-gio": [1, 3, 5],
        "trai-dat-dang-nong-len/nang-luong-tu-dong-nuoc": [1, 2, 5],
        "trai-dat-dang-nong-len/rung-va-bien-giu-carbon": [1, 2, 4],
        // SK-130 / SK-131 (ios-dev 07/12, pack `2e2a56aee253`): Scientist #2 and Discoverer #1
        // rewritten to the K1–K16 rubric (SK-125 lô 1). `keyPointPictures` of reference-engine.mjs
        // on every lesson of the pack gives 175 rows, all but the two below as before, and
        // agrees with dev's table of `validate --key-points` (SK-130/SK-131 "dev pha B"). Each
        // Scientist row read against the lead sentence of the paragraph it takes. Two rows move:
        // `sao-sinh-ra-va-chet-di` [2, 3, 5] → [2, 3, 4] (key point 3 "fuel runs low" now takes
        // paragraph 4, "A car stops when its fuel runs low"; the supernova paragraph is 5) and
        // `dai-ngan-ha` [2, 3, 4] → [1, 3, 4] (key point 1 "misty band" takes paragraph 1).
        // Weak but not wrong, two shared words (one word less and the key point falls back on its
        // place): `sao-co-nhieu-mau` 1 {star, white}; `dai-ngan-ha` 1 {misty, band};
        // `thien-ha-va-vu-tru` 1 {galaxy, shape}, 2 {gravity, pull}, 3 {countless, galaxy};
        // `nam-anh-sang` 3 {look, star}; `hanh-tinh-quanh-sao-khac` 1 {planet, sun}, 2 {cross,
        // front}, 3 {exoplanet, earth}; `vu-tru-bat-dau-the-nao` 1 {galaxy, moving}, 3 {universe,
        // cooled}. Discoverer #1: `dat-va-nuoc-tren-trai-dat` and `cac-chau-luc-va-dai-duong` keep
        // [1, 3, 2] (top of the table; key point 2 of the first takes Globe with 3 words, Land and
        // Water 2; key point 3 of the second takes More continents with 2); lessons 3, 4, 5 keep
        // 1, 2, 3 (each key point is its group's sentence, 4 to 7 words).
        "cac-vi-sao-va-vu-tru/sao-sinh-ra-va-chet-di": [2, 3, 4],
        "cac-vi-sao-va-vu-tru/sao-co-nhieu-mau": [1, 3, 5],
        "cac-vi-sao-va-vu-tru/chom-sao": [1, 3, 4],
        "cac-vi-sao-va-vu-tru/dai-ngan-ha": [1, 3, 4],
        "cac-vi-sao-va-vu-tru/thien-ha-va-vu-tru": [2, 3, 5],
        "cac-vi-sao-va-vu-tru/nam-anh-sang": [1, 3, 4],
        "cac-vi-sao-va-vu-tru/hanh-tinh-quanh-sao-khac": [1, 3, 5],
        "cac-vi-sao-va-vu-tru/vu-tru-bat-dau-the-nao": [1, 3, 4],
        // SK-133 / SK-134 (ios-dev 08/12, pack `090476bfe185`): Scientist #1, Discoverer #2 and #3
        // rewritten to the K1–K16 rubric (SK-125 lô 2). `keyPointPictures` of reference-engine.mjs
        // on every lesson of the pack gives 177 rows, all as before but three, and agrees with
        // dev's tables of `validate --key-points` (SK-133 / SK-134 "dev pha B1", unchanged in B2).
        // Each row read against the lead sentence or the Học group it takes. Three rows change:
        // `trong-luc-giu-ta-tren-mat-dat` [3, 2, 4] → [1, 2, 4] (key point 1 "Everything falls
        // towards the centre of Earth" takes paragraph 1, "Let go of a ball, and it falls to
        // Earth's centre", {fall, centre, earth}); `khung-long-an-gi-song-ra-sao` joins with
        // [1, 2, 4] (key point 3 "Teeth show what they ate. Footprints show they walked in herds."
        // takes "Staying safe", {show, footprint, walk, herd}); `tho-khi-chay-nhay` joins with
        // [1, 2, 4] (Học reordered Faster, Rest, Count, Muscles: key point 3 "Working legs need
        // more oxygen" takes Muscles, {work, leg, need, oxygen}). The other six Scientist #1 rows
        // keep their numbers; Discoverer `trai-dat-rat-lau-ve-truoc`, `khung-long-la-gi`,
        // `vi-sao-khung-long-bien-mat`, `vi-sao-ta-phai-tho`, `duong-di-cua-khong-khi` and
        // `moi-loai-tho-mot-kieu` keep 1, 2, 3 (not in the table).
        // Weak but not wrong (two shared words, or a tie broken by place; one word less and the key
        // point falls back on its place): `lam-sao-biet-trai-dat-tron` 3 {clue, agree};
        // `trong-luc-giu-ta-tren-mat-dat` 2 {pull, harder}; `vi-sao-co-mua` 3 {season, come};
        // `khung-long-an-gi-song-ra-sao` 2 {dinosaur, ate, plant} ties Meat-eaters {dinosaur, ate,
        // meat} and takes Plant-eaters, the first ("Many dinosaurs ate plants, and some ate meat.").
        "he-mat-troi-va-trong-luc/lam-sao-biet-trai-dat-tron": [2, 3, 5],
        "he-mat-troi-va-trong-luc/trong-luc-giu-ta-tren-mat-dat": [1, 2, 4],
        "he-mat-troi-va-trong-luc/trong-luc-giu-cac-hanh-tinh": [3, 4, 5],
        "he-mat-troi-va-trong-luc/vi-sao-co-mua": [2, 3, 1],
        "he-mat-troi-va-trong-luc/mat-trang-va-thuy-trieu": [2, 3, 4],
        "he-mat-troi-va-trong-luc/to-va-xa-co-nao": [2, 4, 5],
        "he-mat-troi-va-trong-luc/mat-troi-o-giua": [2, 4, 5],
        "he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong": [1, 2, 4],
        "khung-long/hoa-thach-ke-chuyen-khung-long": [1, 3, 4],
        "khung-long/khung-long-an-gi-song-ra-sao": [1, 2, 4],
        "ho-hap/tho-khi-chay-nhay": [1, 2, 4],
        // SK-136 / SK-137 (ios-dev 08/12, pack `f4a748d74ea9`): Scientist #3, Discoverer #4 and
        // #5 rewritten to the K1–K16 rubric (SK-125 lô 3). Rows from dev's tables of `validate
        // --key-points` ("dev đo lại sau vòng 2" of both tickets), each score and shared word read
        // again with a port of `KeyPointPictures.match` on the md (`trai-dat-chuyen-dong` lead
        // sentences; Học groups); then `keyPointPictures` of reference-engine.mjs on every lesson
        // of the built pack gives the same 177 rows, none different. Three rows change:
        // `khoang-vat-va-tinh-the` [1, 3, 4] → [1, 3, 5] (key point 3 "Crystals grow big when
        // they have lots of time" takes paragraph 5, "Big grains need lots of time to grow",
        // {big, grow, lot, time}); `chu-trinh-da` [1, 2, 4] → [1, 3, 5] (key point 2 "Bits of
        // rock settle in layers…" takes paragraph 3, "Then rain and ice wear rocks away into
        // bits", {bit, rock}; key point 3 takes paragraph 5, "So what keeps rocks going round the
        // cycle?", {keep, rock, cycle, going}); `giac-quan-cua-con-vat` [1, 4, 3] → [2, 3, 4]
        // (three key points rewritten: Strong noses {better, far, smell}, Night eyes {dark,
        // nearly, see, well}, Special senses {feel, warmth}). The other ten rows keep their
        // numbers; `giac-quan-gui-tin-ve-nao`, `lu-lut-va-han-han` and `sat-lo-dat-va-lu-quet`
        // keep 1, 2, 3 (not in the table).
        // Weak but not wrong (two shared words, or a tie broken by place; one word less and the key
        // point falls back on its place): `vanh-dai-lua` 1 {meet, plate} ties paragraph 5 and
        // takes paragraph 2, 2 {heavy, ocean, plate} ties paragraph 5 and takes paragraph 3;
        // `dut-gay-va-dong-dat` 1 {crack, ground}; `khoang-vat-va-tinh-the` 1 {grain, rock};
        // `chu-trinh-da` 1 {kind, rock}, 2 {bit, rock}; `nao-dieu-khien-co-the` 1 {head, inside},
        // 3 {brain, time}; `giac-quan-cua-con-vat` 3 {feel, warmth}.
        "trai-dat-chuyen-dong/cac-lop-cua-trai-dat": [1, 3, 4],
        "trai-dat-chuyen-dong/cac-mang-troi-cham": [1, 2, 4],
        "trai-dat-chuyen-dong/nui-moc-len-the-nao": [2, 3, 5],
        "trai-dat-chuyen-dong/vanh-dai-lua": [2, 3, 4],
        "trai-dat-chuyen-dong/dut-gay-va-dong-dat": [1, 2, 4],
        "trai-dat-chuyen-dong/khoang-vat-va-tinh-the": [1, 3, 5],
        "trai-dat-chuyen-dong/chu-trinh-da": [1, 3, 5],
        "nao-bo-va-giac-quan/nao-dieu-khien-co-the": [1, 2, 4],
        "nao-bo-va-giac-quan/day-than-kinh-truyen-tin": [1, 2, 4],
        "nao-bo-va-giac-quan/giac-quan-cua-con-vat": [2, 3, 4],
        "thoi-tiet-va-thien-tai/nang-mua-gio-may": [1, 3, 4],
        "thoi-tiet-va-thien-tai/giong-sam-va-set": [1, 3, 4],
        "thoi-tiet-va-thien-tai/mua-mua-bao": [2, 3, 4],
        // SK-138 / SK-139 / SK-140 (ios-dev 08/12, pack not built yet): Scientist #4 and Discoverer
        // #6 *Đá và đất* (14 lessons shown) rewritten to the K1–K16 rubric (SK-125 lô 4). Rows from
        // dev's tables of `validate --key-points` ("dev đo lại sau vòng 3" of SK-138 and SK-140),
        // each score and shared word read again with a port of `KeyPointPictures.match` on the md
        // after content-editor vòng 4 (lead sentences of `khi-hau` 01, 02, 03, 04, 06 reworded):
        // the 21 lessons give these rows, none different. To be checked on the built pack with
        // `keyPointPictures` of reference-engine.mjs. Three rows change: `dat-gom-nhung-gi`
        // [1, 4, 3] → [2, 3, 4] (key point 1 "Soil has tiny bits of broken rock" takes Bits of rock,
        // {bit, rock, tiny}; 2 takes Organic matter, 3 Tiny spaces); `nhin-ky-cac-loai-da` joins
        // with [1, 2, 4] (key point 3 "Some rocks have layers…" takes Layers, {layer, rock});
        // `cac-loai-dat-o-viet-nam` joins again with [1, 2, 4] (key point 2 "Silt from rivers and
        // crumbled lava…" takes Alluvial soil, {make, river, silt, soil}, over Red soil 3; key point
        // 3 "Each kind of soil has its own colour and grains" takes Dark soil). The other 15 rows
        // keep their numbers; `da-sinh-ra-the-nao`, `da-bi-bao-mon-theo-thoi-gian` and
        // `nuoc-tham-qua-dat-nao-nhanh-hon` keep 1, 2, 3 (not in the table).
        // Weak but not wrong (two shared words, or one more than the runner-up; one word less and
        // the key point falls back on its place): `thoi-tiet-va-khi-hau` 1 {stormy, sunny};
        // `gio-mua` 1 {cool, faster, heat, sea} (4/3); `cac-doi-khi-hau` 3 {bend, mountain, sea}
        // (3/2); `dong-hai-luu` 2 {coast, flow, past, warm} (4/3); `khi-hau-va-su-song` 3 {climate,
        // far, place} (3/2); `lam-quen-voi-da` 1 (5/4); `nhin-ky-cac-loai-da` 2 {grain, rock, see}
        // (3/2), 3 {layer, rock} (2/1); `da-nao-cung-hon` 1, 3 (3/2); `da-nao-tham-nuoc` 3 (4/3);
        // `dat-gom-nhung-gi` 1 (3/2); `cac-loai-dat-o-viet-nam` 2 (4/3); `vo-trai-dat` 1 {crust,
        // earth, thin} (3/2); `xuong-toi-loi-trai-dat` 3 {earthquake, wave} (2, no other group).
        "khi-hau-tren-trai-dat/thoi-tiet-va-khi-hau": [1, 2, 4],
        "khi-hau-tren-trai-dat/vi-sao-xich-dao-nong": [2, 3, 4],
        "khi-hau-tren-trai-dat/cac-doi-khi-hau": [1, 3, 5],
        "khi-hau-tren-trai-dat/gio-mua": [2, 3, 5],
        "khi-hau-tren-trai-dat/sa-mac-hinh-thanh": [1, 2, 4],
        "khi-hau-tren-trai-dat/dong-hai-luu": [1, 3, 5],
        "khi-hau-tren-trai-dat/khi-hau-va-su-song": [1, 4, 5],
        // SK-139: lessons 01–07 (rocks, fossils).
        "da-va-dat/lam-quen-voi-da": [1, 3, 4],
        "da-va-dat/nhin-ky-cac-loai-da": [1, 2, 4],
        "da-va-dat/da-nao-cung-hon": [1, 2, 4],
        "da-va-dat/da-nao-tham-nuoc": [1, 2, 4],
        "da-va-dat/hoa-thach-hinh-thanh-the-nao": [2, 3, 4],
        // SK-140: lessons 08–14 (soils, inside the Earth).
        "da-va-dat/dat-gom-nhung-gi": [2, 3, 4],
        "da-va-dat/cac-loai-dat-o-viet-nam": [1, 2, 4],
        "da-va-dat/the-nao-la-dat-tot": [1, 2, 4],
        "da-va-dat/duoi-lop-dat-la-gi": [1, 2, 4],
        "da-va-dat/vo-trai-dat": [2, 3, 4],
        "da-va-dat/xuong-toi-loi-trai-dat": [2, 3, 4],
    ]

    @Test func wordsAndStems() {
        #expect(KeyPointPictures.stem("rocks") == "rock")
        #expect(KeyPointPictures.stem("bodies") == "body")
        #expect(KeyPointPictures.stem("breathes") == "breath")
        #expect(KeyPointPictures.stem("breathe") == "breath")
        #expect(KeyPointPictures.stem("dies") == "die", "no ending that leaves 3 letters but s")
        #expect(KeyPointPictures.stem("sleeping") == "sleep")
        #expect(KeyPointPictures.words("The Oceans are BIG, and it's wet.") == ["ocean", "big", "wet"])
    }

    // `groupsAreTakenByWordsThenByPlace` (three hand cases) left for the shared vector
    // `key-point-pictures.json` (`KeyPointPicturesVectorTests`, SK-069 tester đợt 2): cases 001–003
    // match by words, 005 and 011 fall back on place, 004 has no group.

    /// Every lesson of the embedded pack against the designer's table.
    @Test(.enabled(if: EmbeddedPack.isBuilt)) func designerTableOnThePack() async throws {
        let library = try await EmbeddedPack.library()
        var moved = 0
        for topic in library.topics {
            for lesson in topic.lessons {
                // The app's road (`LessonSession.recapGroups`): Học groups, else (SK-101) the
                // paragraphs of `read_passage`.
                let explore = lesson.learn.lazy.compactMap { block -> ExploreGroups? in
                    if case .exploreGroups(let explore) = block { return explore }
                    return nil
                }.first
                let read = lesson.learn.lazy.compactMap { block -> ReadPassage? in
                    if case .readPassage(let read) = block, !read.paragraphs.isEmpty { return read }
                    return nil
                }.first
                let groups = LessonSession.recapGroups(explore: explore, read: read)
                let matched = KeyPointPictures.match(keyPoints: lesson.keyPoints.map(\.en), groups: groups.map { ($0.label, $0.sentence) })
                let name = "\(topic.topic.slug)/\(lesson.slug)"
                let expected = Self.table[name] ?? Array(1...lesson.keyPoints.count)
                #expect(matched.map { ($0 ?? -1) + 1 } == expected, "\(name)")
                if matched != Array(0..<lesson.keyPoints.count).map(Optional.some) { moved += 1 }
            }
        }
        #expect(moved == Self.table.count)
    }
}

// MARK: - "ô-xi" (U+2011)

@Suite struct HyphenTests {
    @Test func vietnameseLoanWordsDoNotBreakAtTheirHyphen() {
        let oxygen = Spoken(en: "oxygen-rich air", vi: "khí ô-xi")
        #expect(oxygen.text(in: .vi) == "khí ô\u{2011}xi")
        #expect(oxygen.text(in: .en) == "oxygen-rich air", "English keeps its hyphen")
        #expect("các-bon và a-xít".keepingHyphenatedWords == "các\u{2011}bon và a\u{2011}xít")
        #expect("Cá - loài vật".keepingHyphenatedWords == "Cá - loài vật", "a dash between spaces stays")
        #expect("-xi".keepingHyphenatedWords == "-xi")
        #expect(LanguageMode.viFirst.sentence(oxygen) == "khí ô\u{2011}xi")
    }
}

// MARK: - New words on Tổng kết (designer 15/11, rà bản dựng)

@Suite struct WordFitTests {
    /// A stand-in measure: 10 pt a character (the real one is Phudu 900 at `title`).
    static func measure(_ text: String) -> CGFloat { CGFloat(text.count) * 10 }

    @Test func aWordThatFitsKeepsItsSize() {
        #expect(WordFit.fit("FAT", width: 100, measure: Self.measure) == .init(scale: 1, lines: 1))
        #expect(WordFit.fit("SEA SPONGE", width: 100, measure: Self.measure) == .init(scale: 1, lines: 1))
    }

    /// One word: one line, smaller, never cut ("CARBOHYDRATE" in four columns), down to the floor.
    @Test func oneWordShrinksOnOneLine() {
        let fit = WordFit.fit("CARBOHYDRATE", width: 66, measure: Self.measure)
        #expect(fit.lines == 1)
        #expect(abs(fit.scale - 0.55) < 0.001)
        #expect(WordFit.fit("PALAEONTOLOGISTS", width: 40, measure: Self.measure) == .init(scale: WordFit.floor, lines: 1))
    }

    /// Several words: one line down to 0.8, else two lines broken at the space, small enough for
    /// the longest word to fit its line.
    @Test func severalWordsShrinkThenBreakAtTheSpace() {
        #expect(WordFit.fit("SEA SPONGE", width: 85, measure: Self.measure) == .init(scale: 0.85, lines: 1))
        let pacific = WordFit.fit("PACIFIC OCEAN", width: 66, measure: Self.measure)
        #expect(pacific.lines == 2)
        #expect(abs(pacific.scale - 66.0 / 70) < 0.001)
        #expect(WordFit.fit("MAGNIFYING GLASS", width: 60, measure: Self.measure) == .init(scale: 0.6, lines: 2))
    }

    /// SK-047 (tester 16/11): a phrase breaks where SwiftUI breaks it (greedy, at the spaces), so
    /// its size is the one at which those lines fit, not only its longest word ("THI NGHIEM" is
    /// 100 wide: at 95 it needs 0.95, or the greedy break makes three lines and the last is cut).
    @Test func aPhraseFitsTheLinesSwiftUIBreaks() {
        #expect(WordFit.fit("THI NGHIEM CONG BANG", width: 95, measure: Self.measure) == .init(scale: 0.95, lines: 2))
        #expect(WordFit.fit("THI NGHIEM CONG BANG", width: 95, maxLines: 3, measure: Self.measure) == .init(scale: 0.95, lines: 2),
                "two lines at 0.8 or more beat three")
        let three = WordFit.fit("THI NGHIEM CONG BANG", width: 60, maxLines: 3, measure: Self.measure)
        #expect(three.lines == 3)
        #expect(abs(three.scale - 60.0 / 90) < 0.001)
        #expect(WordFit.lineCount(["THI", "NGHIEM", "CONG", "BANG"], lineWidth: 100, measure: Self.measure) == 2)
        #expect(WordFit.lineCount(["THI", "NGHIEM", "CONG", "BANG"], lineWidth: 90, measure: Self.measure) == 3)
        #expect(WordFit.lineCount(["PALAEONTOLOGY"], lineWidth: 50, measure: Self.measure) == nil, "a word wider than the line")
    }

    /// `rawFit` keeps a scale under the floor, so a card too narrow for its word shows in the tests.
    @Test func rawFitKeepsWhatTheFloorHides() {
        #expect(WordFit.rawFit("PALAEONTOLOGISTS", width: 40, measure: Self.measure) == .init(scale: 0.25, lines: 1))
        #expect(WordFit.fit("PALAEONTOLOGISTS", width: 40, measure: Self.measure).scale == WordFit.floor)
    }

    @Test func styleKeepsTheFaceAndShrinksTheSize() {
        let style = WordFit.Fit(scale: 0.5, lines: 1).style(Tokens.Typography.title)
        #expect(style.family == Tokens.Typography.title.family)
        #expect(style.weight == Tokens.Typography.title.weight)
        #expect(style.size == (Tokens.Typography.title.size * 0.5).rounded(.down))
    }
}

// MARK: - A lesson stopped on the old pack, opened on the new one

@MainActor
@Suite struct StaleProgressTests {
    /// SK-047 (dev's open point): lesson 1 stopped at q4 on the pack before content-editor's
    /// changes: q2 was answered with `q2_energy` (now `q2_nutrients`), q5 with an option that is
    /// gone. Opened on the new content: no crash, q2 and q5 open again with no try and no
    /// `hint_used`, the attempt goes back to q2, the answered questions that still fit stay, and the
    /// attempt can be finished complete.
    @Test func goneKeysOpenTheirQuestionsAgain() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        let lesson = harness.lesson
        func tries(_ value: [Try]) -> String { String(decoding: try! JSONEncoder().encode(value), as: UTF8.self) }
        let q1 = lesson.quiz[0], q3 = lesson.quiz[2]
        let attemptId = UUID()
        let file = """
        {
          "attempt_id" : "\(attemptId.uuidString)",
          "child_id" : "\(harness.child.uuidString)",
          "explore_seen" : [ "explore_carb", "explore_gone" ],
          "explore_selected" : "explore_gone",
          "hints_used" : [ "q2", "q3" ],
          "is_paused" : true,
          "lesson_id" : "\(lesson.id.uuidString)",
          "play_completed" : true,
          "quiz_tries" : {
            "q1" : \(tries([rightTry(q1)])),
            "q2" : [ { "filled" : [ "q2_energy" ] } ],
            "q3" : \(tries([rightTry(q3)])),
            "q5" : [ { "selected" : [ "q5_fish", "q5_old_option" ] } ],
            "q9" : [ { "selected" : "gone" } ]
          },
          "started_at" : "2026-10-29T02:50:00Z",
          "step" : { "index" : 3, "name" : "quiz" },
          "tray" : [ "tray_rice", "tray_gone" ],
          "updated_at" : "2026-10-29T02:59:00Z",
          "warmup_tries" : { "w1" : [ { "filled" : [ "w1_old" ] } ] }
        }
        """
        let url = harness.store.inProgressURL(lessonId: lesson.id)
        try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
        try Data(file.utf8).write(to: url)

        let session = harness.session()
        #expect(session.progress.attemptId == attemptId, "the attempt is kept, not started over")
        #expect(session.step == .quiz(index: 1), "back to q2, the first question that opens again")
        let q2 = session.quizItems[1], q5 = session.quizItems[4]
        #expect(session.status(of: q2, in: .quiz) == .open)
        #expect(session.status(of: q5, in: .quiz) == .open)
        #expect(session.status(of: session.warmupItems[0], in: .warmup) == .open)
        #expect(session.status(of: q1, in: .quiz).isDone && session.status(of: q3, in: .quiz).isDone)
        #expect(session.progress.quizTries["q9"] == nil)
        #expect(session.progress.hintsUsed == ["q3"])
        // SK-078: the file's old `tray` key is read past (the progress has no tray any more).
        #expect(session.progress.exploreSeen == ["explore_carb"])
        #expect(session.progress.exploreSelected == nil)

        // The child answers what opened again, then the rest: a complete attempt.
        while case .quiz(let index) = session.step {
            let item = session.quizItems[index]
            if !session.status(of: item, in: .quiz).isDone { session.submit(rightTry(item), for: item, in: .quiz) }
            session.advance()
        }
        #expect(session.step == .recap)
        #expect(session.summary?.score == LessonScore(correct: 6, max: 6, completed: true))
    }

    /// Saved tries that still fit the content are left exactly as they were.
    @Test func triesThatFitAreKept() throws {
        let harness = try SessionHarness()
        defer { harness.cleanUp() }
        var saved = AttemptProgress(childId: harness.child, lessonId: harness.lesson.id, now: harness.clock.now, firstStep: .quiz(index: 2))
        saved.quizTries = ["q1": [rightTry(harness.lesson.quiz[0])], "q2": [wrongTry(harness.lesson.quiz[1])]]
        saved.hintsUsed = ["q2"]
        let checked = LessonSession.reconciled(
            saved, warmup: harness.lesson.warmup, quiz: harness.lesson.quiz, rules: harness.rules, groups: nil
        )
        #expect(checked.dropped.isEmpty)
        #expect(checked.progress == saved)
    }
}
