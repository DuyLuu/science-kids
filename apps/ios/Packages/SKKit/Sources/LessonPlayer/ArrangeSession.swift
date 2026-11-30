import ContentModel
import AudioKit
import Foundation
import LessonEngine

// SK-080 đợt 1: `arrange_board` in the session. Chơi: the board of the Play block, replayed by
// the engine from the board when the screen opened plus the moves since (like the baskets).
// Quiz (Discoverer, Duy 29/11 sáng: two tiers): the engine runs the board (locks, cards back to
// the bank, `revealed`); each check is one try `{"board": {slot: card}}` scored by `scoreItem`
// like every question (stars, `xp_per_correct`).

extension ArrangeBoardFields {
    /// The rules part for the engine.
    public var arrangeRules: ArrangeRules {
        ArrangeRules(layout: layout.rawValue, slots: slots.map { ArrangeRules.Slot(key: $0.key, answer: $0.answer) },
                     cards: cards.map(\.key), fixed: fixed, arrows: arrows.map { ($0.from, $0.to) })
    }

    /// The right card of every place, fixed ones included (`ScoringItem.arrangeBoard`).
    public var answerBoard: [String: String] {
        Dictionary(slots.map { ($0.key, $0.answer) }, uniquingKeysWith: { first, _ in first })
    }

    /// The board can be played: the engine takes it (cycle with a fixed place, keys known), every
    /// card is the answer of exactly one place, and the child has a card to place. Content that
    /// breaks this is refused by `validate`; the app skips it instead of trapping the child.
    public var isPlayable: Bool {
        let answers = slots.map(\.answer)
        guard !slots.isEmpty, Set(answers).count == answers.count, Set(answers) == Set(cards.map(\.key)),
              cards.count == slots.count, !bankCards.isEmpty else { return false }
        if case .failure = arrangeBoard(block: arrangeRules, placed: [:], actions: [], rules: Rules(
            maxTries: 2, partialOrderMin: nil, passThreshold: Fraction(num: 1, den: 1), masteryGapDays: 1)) { return false }
        return true
    }

    /// Places in the order they are read and lit (the engine's board order).
    public var boardOrder: [String] { arrangeRules.boardOrder }
}

extension SeededOrder {
    /// The bank of an `arrange_board`, shuffled per attempt, never in the answer's order.
    static func arrangeCards(_ board: ArrangeBoardFields, attemptId: UUID, key: String) -> [ArrangeCard] {
        let bank = board.bankCards
        var cards = shuffled(bank, attemptId: attemptId, key: key)
        let answerOrder = board.boardOrder.compactMap { slot in board.isFixed(slot) ? nil : board.slot(slot)?.answer }
        if cards.count > 1, cards.map(\.key) == answerOrder { cards.append(cards.removeFirst()) }
        return cards
    }
}

/// App lines of the board (string catalog, the same words as `content/ui-voice/strings.json`, so
/// the mascot reads them with the `ui-voice` clip when the build has one; else printed only).
public enum ArrangeAppLine {
    /// Content-editor 29/11 tối (PM: no count, so a clip can say it): "Not every card is right
    /// yet. Try again." · "Vẫn còn thẻ chưa đúng chỗ. Em thử lại nhé."
    public static let checkPartialKey = "lesson.arrange.check_partial"
    /// Content-editor 29/11 tối: "Here is where each card goes. Look closely." · "Đây là chỗ đúng
    /// của từng thẻ. Em xem kỹ nhé."
    public static let revealedKey = "lesson.arrange.revealed"

    public static func checkPartial(bundle: Bundle = .main) -> Spoken { SortAppLine.spoken(checkPartialKey, bundle: bundle) }

    public static func revealed(bundle: Bundle = .main) -> Spoken { SortAppLine.spoken(revealedKey, bundle: bundle) }
}

extension LessonSession {
    public static let arrangeFormat = "arrange_board"

    /// The board's rules: `max_tries` of `arrange_board` and the age group's `arrange_mode`; a
    /// manifest without the key gives Explorer one place at a time (decision 11).
    var arrangeScoringRules: Rules {
        var rules = rules.scoring(forFormat: Self.arrangeFormat)
        if rules.arrangeModeMissing { rules.arrangeMode = isExplorer ? .oneSlotAtATime : .checkAll }
        return rules
    }

    /// Explorer one place at a time.
    public var arrangeOneAtATime: Bool { arrangeScoringRules.arrangeMode == .oneSlotAtATime }

    // MARK: Chơi

    /// A saved board the engine refuses (a card gone, a place renamed) is dropped.
    func restoreArrange() {
        guard let arrange, let saved = progress.arrangePlaced else { return }
        if case .failure(let error) = arrangeBoard(block: arrange.board.arrangeRules, placed: saved, actions: [], rules: arrangeScoringRules) {
            log.notice("saved board dropped (\(error.code, privacy: .public)): the game starts again")
            progress.arrangePlaced = nil
        }
    }

    /// Chơi opens: the moves start again from the saved board (no check used).
    func openArrange() {
        guard let arrange else { return }
        arrangeStart = progress.arrangePlaced ?? [:]
        arrangeMoves = []
        arrangeState = try? arrangeBoard(block: arrange.board.arrangeRules, placed: arrangeStart, actions: [], rules: arrangeScoringRules).get()
    }

    /// What one more move would give, without making it.
    public func arrangePreview(_ move: ArrangeAction) -> ArrangeState? {
        guard let arrange else { return nil }
        return try? arrangeBoard(block: arrange.board.arrangeRules, placed: arrangeStart, actions: arrangeMoves + [move], rules: arrangeScoringRules).get()
    }

    /// One move of the child on Chơi's board. A key the block does not have is a bug of the
    /// screen: assert in debug, ignore in release.
    @discardableResult
    public func arrangeMove(_ move: ArrangeAction) -> ArrangeState? {
        guard let arrange else { return nil }
        switch arrangeBoard(block: arrange.board.arrangeRules, placed: arrangeStart, actions: arrangeMoves + [move], rules: arrangeScoringRules) {
        case .success(let state):
            arrangeMoves.append(move)
            arrangeState = state
            // Saved: the places the child filled (not the fixed ones).
            let placed = Dictionary(state.placed.filter { !arrange.board.isFixed($0.slot) }.map { ($0.slot, $0.card) }, uniquingKeysWith: { $1 })
            if placed != (progress.arrangePlaced ?? [:]) {
                progress.arrangePlaced = placed
                save()
            }
            return state
        case .failure(let error):
            log.fault("arrange move refused: \(error.code, privacy: .public)")
            assertionFailure("arrange move refused: \(error.code)")
            return nil
        }
    }

    /// Explorer: the place lit now (the first empty one in board order), `nil` once done.
    public var arrangeLitSlot: String? {
        guard let arrange, let state = arrangeState, arrangeOneAtATime, !state.done else { return nil }
        return arrange.board.boardOrder.first { !arrange.board.isFixed($0) && state.card(in: $0) == nil }
    }

    /// The bubble of Chơi's board: `messages.start`; a wrong card (Explorer): its `feedback`; a
    /// check with places wrong: "Not every card is right yet. Try again."; out of checks: "Here is
    /// where each card goes. Look closely."; done: `messages.done`.
    public var arrangeBubble: Spoken? {
        guard let arrange, let state = arrangeState else { return nil }
        return Self.arrangeLine(state, board: arrange.board, messages: arrange.messages)
    }

    static func arrangeLine(_ state: ArrangeState, board: ArrangeBoardFields, messages: SortMessages?) -> Spoken? {
        switch state.message {
        case .done: return messages?.done
        case .revealed: return ArrangeAppLine.revealed()
        case .checkPartial: return ArrangeAppLine.checkPartial()
        case .wrong(let card): return board.card(card)?.feedback ?? messages?.start
        default: return messages?.start
        }
    }

    /// Discoverer: after a check with places wrong the speaker reads the `feedback` of every card
    /// that went back (designer §1 "Nghe gợi ý"); `nil` when none has one.
    public func arrangeReturnedFeedback(_ state: ArrangeState, before: ArrangeState?, board: ArrangeBoardFields, id: String) -> Utterance? {
        guard let before else { return nil }
        let back = before.placed.filter { !board.isFixed($0.slot) && state.card(in: $0.slot) == nil }.map(\.card)
        let lines = back.compactMap { board.card($0)?.feedback }
        guard !lines.isEmpty else { return nil }
        return utterance("\(id).hint.\(state.tries)", list: lines)
    }

    /// What the voice says after a move on Chơi: a card in, its name; Explorer wrong, its
    /// `feedback` (Explorer always reads, SK-084); done, `messages.done`; a check with places
    /// wrong: its mascot line (E1d, 29/11 tối: the line has a clip now; the cards' own hints stay
    /// on the vàng hoè speaker, designer §1); revealed: its line.
    public func arrangeMoveUtterance(_ state: ArrangeState) -> Utterance? {
        guard let arrange else { return nil }
        switch state.message {
        case .placed(let card): return utterance("play.arrange.placed.\(card)", arrange.board.card(card)?.label)
        case .wrong(let card):
            guard isExplorer else { return nil }
            return utterance("play.arrange.wrong.\(card).\(state.wrongCount(of: card))", arrange.board.card(card)?.feedback)
        case .done: return utterance("play.arrange.done", arrange.messages.done)
        case .checkPartial: return utterance("play.arrange.check_partial.\(state.tries)", ArrangeAppLine.checkPartial())
        case .revealed: return utterance("play.arrange.revealed", ArrangeAppLine.revealed())
        default: return nil
        }
    }

    // MARK: Quiz (Discoverer, two tiers)

    /// The key of a question's draft moves.
    static func draftKey(_ item: QuizItem, in phase: QuestionPhase) -> String {
        hintKey(item, in: phase)
    }

    /// The question's board: its tries replayed (each try: its cards put in, then a check), then
    /// the moves since the last check. `nil` for another format.
    public func arrangeQuizState(_ item: QuizItem, in phase: QuestionPhase) -> ArrangeState? {
        guard case .arrangeBoard(let board) = item.answer else { return nil }
        return try? arrangeBoard(block: board.arrangeRules, placed: [:], actions: arrangeQuizActions(item, board: board, in: phase),
                                 rules: arrangeQuizRules(item)).get()
    }

    /// Đợt 1 forces `check_all` on every `arrange_board` question (no Explorer question has one,
    /// T12 (b)). Đợt 2, if Explorer questions open (direction (a)): read the real `arrange_mode`
    /// here and settle vector `arrange-board-scoring-007` (tester 29/11 tối, item 2).
    private func arrangeQuizRules(_ item: QuizItem) -> Rules {
        var rules = rules.scoring(forFormat: item.format)
        rules.arrangeMode = .checkAll
        return rules
    }

    private func arrangeQuizActions(_ item: QuizItem, board: ArrangeBoardFields, in phase: QuestionPhase) -> [ArrangeAction] {
        var actions: [ArrangeAction] = []
        for attempt in tries(for: item, in: phase) {
            guard case .board(let placed) = attempt else { continue }
            for slot in board.slots where !board.isFixed(slot.key) {
                if let card = placed[slot.key] { actions.append(.place(card, to: slot.key)) }
            }
            actions.append(.check)
        }
        return actions + (arrangeQuizDrafts[Self.draftKey(item, in: phase)] ?? [])
    }

    /// One move on a question's board. A check that counts (the board was full) is the try: the
    /// board as it was when the child checked goes to `submit`, the engine's result follows from
    /// the tries. Returns the board after the move.
    @discardableResult
    public func arrangeQuizMove(_ move: ArrangeAction, for item: QuizItem, in phase: QuestionPhase) -> ArrangeState? {
        guard case .arrangeBoard(let board) = item.answer, !status(of: item, in: phase).isDone else { return nil }
        let rules = arrangeQuizRules(item)
        let key = Self.draftKey(item, in: phase)
        let base = arrangeQuizActions(item, board: board, in: phase)
        guard case .success(let before) = arrangeBoard(block: board.arrangeRules, placed: [:], actions: base, rules: rules),
              case .success(let after) = arrangeBoard(block: board.arrangeRules, placed: [:], actions: base + [move], rules: rules)
        else {
            log.fault("arrange question move refused for \(item.key, privacy: .public)")
            assertionFailure("arrange question move refused")
            return nil
        }
        if move == .check, after.tries > before.tries {
            arrangeQuizDrafts[key] = []
            submit(.board(before.answer), for: item, in: phase)
            return arrangeQuizState(item, in: phase)
        }
        arrangeQuizDrafts[key, default: []].append(move)
        return after
    }

    /// The bank of a question's board as the screen shows it: never in the answer's order.
    public func shownArrangeCards(_ item: QuizItem) -> [ArrangeCard] {
        guard case .arrangeBoard(let board) = item.answer else { return [] }
        return SeededOrder.arrangeCards(board, attemptId: progress.attemptId, key: item.key)
    }
}
