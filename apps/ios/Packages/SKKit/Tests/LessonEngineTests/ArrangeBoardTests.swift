import Foundation
import Testing
@testable import LessonEngine

/// SK-080 đợt 1, beyond the shared vector `arrange-board` (37 cases, `SharedVectors`): where the
/// mode comes from, and the two tiers of a question (the board's checks are `scoreItem`'s tries).
@Suite struct ArrangeBoardExtra {
    static func rules(_ json: String) throws -> Rules {
        try JSONDecoder().decode(Rules.self, from: Data(json.utf8))
    }

    /// Duy 29/11 sáng: `arrange_mode` is flat, beside `max_tries`; missing → `check_all`, and the
    /// app knows it was missing (an older manifest: Explorer still plays one place at a time).
    @Test func modeIsReadFlat() throws {
        let base = #""max_tries": 2, "pass_threshold": {"num": 5, "den": 6}, "mastery_gap_days": 1"#
        let explorer = try Self.rules("{\(base), \"arrange_mode\": \"one_slot_at_a_time\"}")
        #expect(explorer.arrangeMode == .oneSlotAtATime && !explorer.arrangeModeMissing)
        let discoverer = try Self.rules("{\(base), \"arrange_mode\": \"check_all\"}")
        #expect(discoverer.arrangeMode == .checkAll && !discoverer.arrangeModeMissing)
        let old = try Self.rules("{\(base)}")
        #expect(old.arrangeMode == .checkAll && old.arrangeModeMissing)
        let later = try Self.rules("{\(base), \"arrange_mode\": \"something_new\"}")
        #expect(later.arrangeMode == .checkAll, "a value of a later schema never breaks this app")
    }

    /// SK-071 tester 29/11: the debug flag takes the two spellings exactly; a typo is `nil`.
    @Test func playModeFlagIsExact() {
        #expect(SortPlayMode.exactly("all_at_once") == .allAtOnce)
        #expect(SortPlayMode.exactly("one_group_at_a_time") == .oneGroupAtATime)
        #expect(SortPlayMode.exactly("one_group") == nil)
        #expect(SortPlayMode.exactly("free") == nil)
    }

    static let board = ArrangeRules(
        layout: "axis",
        slots: [.init(key: "s1", answer: "drop"), .init(key: "s2", answer: "puddle"), .init(key: "s3", answer: "pond"), .init(key: "s4", answer: "lake")],
        cards: ["drop", "puddle", "pond", "lake"]
    )
    static let answer = ["s1": "drop", "s2": "puddle", "s3": "pond", "s4": "lake"]
    static let checkAll = Rules(maxTries: 2, partialOrderMin: nil, passThreshold: Fraction(num: 5, den: 6), masteryGapDays: 1)

    /// The board as it is when the child checks after `actions` (the try of `scoreItem`).
    static func boardAtCheck(_ actions: [ArrangeAction]) throws -> [String: String] {
        try arrangeBoard(block: board, placed: [:], actions: actions, rules: checkAll).get().answer
    }

    static func fill(_ order: [String]) -> [ArrangeAction] {
        zip(["s1", "s2", "s3", "s4"], order).map { .place($1, to: $0) }
    }

    /// (a) Right at the first check: `done`, and `scoreItem` right at try 1 (1 point).
    @Test func rightAtTheFirstCheck() throws {
        let first = Self.fill(["drop", "puddle", "pond", "lake"])
        let state = try arrangeBoard(block: Self.board, placed: [:], actions: first + [.check], rules: Self.checkAll).get()
        #expect(state.message == .done && state.tries == 1)
        let score = try scoreItem(item: .arrangeBoard(answer: Self.answer), tries: [.board(try Self.boardAtCheck(first))], rules: Self.checkAll).get()
        #expect(score.points == 1 && score.finalCorrect && score.tryResults == [true])
    }

    /// (b) Wrong, then right: `done` at check 2; right at try 2, no point (B4.4).
    @Test func rightAtTheSecondCheck() throws {
        let first = Self.fill(["puddle", "drop", "pond", "lake"])
        let second: [ArrangeAction] = [.place("drop", to: "s1"), .place("puddle", to: "s2")]
        let state = try arrangeBoard(block: Self.board, placed: [:], actions: first + [.check] + second + [.check], rules: Self.checkAll).get()
        #expect(state.message == .done && state.tries == 2)
        let tries: [Try] = [.board(try Self.boardAtCheck(first)), .board(try Self.boardAtCheck(first + [.check] + second))]
        let score = try scoreItem(item: .arrangeBoard(answer: Self.answer), tries: tries, rules: Self.checkAll).get()
        #expect(score.points == 0 && score.finalCorrect && score.tryResults == [false, true])
    }

    /// (c) Wrong twice: `revealed`; wrong.
    @Test func wrongTwiceIsRevealedAndWrong() throws {
        let first = Self.fill(["puddle", "drop", "pond", "lake"])
        let second: [ArrangeAction] = [.place("drop", to: "s2"), .place("puddle", to: "s1")]
        let state = try arrangeBoard(block: Self.board, placed: [:], actions: first + [.check] + second + [.check], rules: Self.checkAll).get()
        #expect(state.message == .revealed && state.done)
        let tries: [Try] = [.board(try Self.boardAtCheck(first)), .board(try Self.boardAtCheck(first + [.check] + second))]
        let score = try scoreItem(item: .arrangeBoard(answer: Self.answer), tries: tries, rules: Self.checkAll).get()
        #expect(!score.finalCorrect && score.points == 0)
    }

    /// A try with a card or a place the question does not have is refused, not scored wrong.
    @Test func foreignBoardIsRefused() {
        let result = scoreItem(item: .arrangeBoard(answer: Self.answer), tries: [.board(["s9": "drop"])], rules: Self.checkAll)
        #expect((try? result.get()) == nil)
    }

    /// `quiz_answers.answer`: one try is `{"board": {slot: card}}`.
    @Test func boardTryCodable() throws {
        let attempt = Try.board(["s1": "drop"])
        let data = try JSONEncoder().encode(attempt)
        #expect(String(decoding: data, as: UTF8.self) == #"{"board":{"s1":"drop"}}"#)
        #expect(try JSONDecoder().decode(Try.self, from: data) == attempt)
    }

    /// The cycle starts right after its first fixed place and goes round (T2).
    @Test func cycleOrderStartsAfterTheFixedPlace() {
        let cycle = ArrangeRules(layout: "cycle", slots: [.init(key: "a", answer: "1"), .init(key: "b", answer: "2"), .init(key: "c", answer: "3")],
                                 cards: ["1", "2", "3"], fixed: ["b"])
        #expect(cycle.boardOrder == ["c", "a", "b"])
    }
}
