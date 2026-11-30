/// The rules part of an `arrange_board` (vector `arrange-board` `input.block`; SK-080): the
/// layout, the places in board order with their right card, the cards, the fixed places and the
/// arrows (only to check their keys). Display text stays in the content.
public struct ArrangeRules: Hashable, Sendable {
    public struct Slot: Hashable, Sendable {
        public var key: String
        public var answer: String

        public init(key: String, answer: String) {
            self.key = key
            self.answer = answer
        }
    }

    /// `row`, `cycle`, `axis`, `stack` (only `cycle` changes a rule: the places start after the
    /// first fixed place and go round).
    public var layout: String
    public var slots: [Slot]
    public var cards: [String]
    public var fixed: [String]
    public var arrows: [(from: String, to: String)]

    public init(layout: String, slots: [Slot], cards: [String], fixed: [String] = [], arrows: [(from: String, to: String)] = []) {
        self.layout = layout
        self.slots = slots
        self.cards = cards
        self.fixed = fixed
        self.arrows = arrows
    }

    public func answer(of slot: String) -> String? {
        slots.first { $0.key == slot }?.answer
    }

    /// The order the places light (Explorer) and are read: `slots[]`; `cycle` starts right after
    /// the first fixed place and goes round (T2).
    public var boardOrder: [String] {
        let keys = slots.map(\.key)
        guard layout == "cycle", let first = keys.firstIndex(where: fixed.contains) else { return keys }
        return Array(keys[(first + 1)...] + keys[...first])
    }

    public static func == (lhs: ArrangeRules, rhs: ArrangeRules) -> Bool {
        lhs.layout == rhs.layout && lhs.slots == rhs.slots && lhs.cards == rhs.cards && lhs.fixed == rhs.fixed
            && lhs.arrows.map(\.from) == rhs.arrows.map(\.from) && lhs.arrows.map(\.to) == rhs.arrows.map(\.to)
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(layout)
        hasher.combine(slots)
        hasher.combine(cards)
        hasher.combine(fixed)
        hasher.combine(arrows.map(\.from))
        hasher.combine(arrows.map(\.to))
    }
}

/// One move of the child (vector `actions[]`; Duy 29/11 sáng: four atomic moves, nothing held).
public enum ArrangeAction: Hashable, Sendable {
    /// `{"card": k}`: a tap on a bank card. Explorer: into the lit place. `check_all`: lifted
    /// only (`pick_slot`); the screen keeps "the card chosen" itself.
    case card(String)
    /// `{"card": k, "to": s}`: a card put in a place (tap card then place, or a drag).
    case place(String, to: String)
    /// `{"take": s}`: the card of a place back to the bank (`check_all` only).
    case take(String)
    /// `{"check": true}`: the check button (`check_all` only).
    case check
}

/// Key of the line after the moves (vector `expected.message`).
public enum ArrangeMessage: Hashable, Sendable {
    case start
    /// A card went into a place (Explorer: the right one, locked; `check_all`: not checked yet).
    case placed(card: String)
    /// Explorer: a wrong card hopped back to the bank; the mascot reads its `feedback`.
    case wrong(card: String)
    /// `check_all`: a card taken out of its place.
    case took(card: String)
    /// A place that takes no touch now (Explorer: not its turn; `check_all`: locked).
    case closed(slot: String)
    /// A fixed place (or its card) touched.
    case fixed(slot: String)
    /// `check_all`: `take` on an empty place.
    case empty(slot: String)
    /// Every place right.
    case done
    /// Out of checks with places still wrong: the screen shows the right cards.
    case revealed
    /// `check_all`: checked, some places wrong, a check left.
    case checkPartial
    /// `check_all`: the check button with the board not full (not a check).
    case fillAll
    /// `check_all`: a card lifted, no place yet.
    case pickSlot
    /// Explorer: there is no check button / no taking out.
    case noCheck
    case noTake

    public var code: String {
        switch self {
        case .start: "start"
        case .placed(let card): "placed.\(card)"
        case .wrong(let card): "wrong.\(card)"
        case .took(let card): "took.\(card)"
        case .closed(let slot): "closed.\(slot)"
        case .fixed(let slot): "fixed.\(slot)"
        case .empty(let slot): "empty.\(slot)"
        case .done: "done"
        case .revealed: "revealed"
        case .checkPartial: "check_partial"
        case .fillAll: "fill_all"
        case .pickSlot: "pick_slot"
        case .noCheck: "no_check"
        case .noTake: "no_take"
        }
    }
}

/// The board after the moves (vector `expected`).
public struct ArrangeState: Hashable, Sendable {
    /// Every place with a card, the fixed ones included, in board (`slots[]`) order.
    public var placed: [(slot: String, card: String)]
    /// Places that take no touch any more: fixed, right in Explorer, checked right in `check_all`.
    public var locked: [String]
    /// Wrong placements per card, only cards with at least one, in `cards[]` order.
    public var wrongCounts: [(card: String, count: Int)]
    /// Explorer: the right card of the lit place once it went wrong `maxTries` times there.
    public var hinted: [String]
    /// Checks used (`check_all`).
    public var tries: Int
    public var done: Bool
    public var message: ArrangeMessage

    public init(placed: [(slot: String, card: String)], locked: [String], wrongCounts: [(card: String, count: Int)],
                hinted: [String], tries: Int, done: Bool, message: ArrangeMessage) {
        self.placed = placed
        self.locked = locked
        self.wrongCounts = wrongCounts
        self.hinted = hinted
        self.tries = tries
        self.done = done
        self.message = message
    }

    public func card(in slot: String) -> String? { placed.first { $0.slot == slot }?.card }
    public func slot(of card: String) -> String? { placed.first { $0.card == card }?.slot }
    public func isLocked(_ slot: String) -> Bool { locked.contains(slot) }
    public func wrongCount(of card: String) -> Int { wrongCounts.first { $0.card == card }?.count ?? 0 }
    /// The board as `quiz_answers.answer`: `{slot: card}`.
    public var answer: [String: String] { Dictionary(placed.map { ($0.slot, $0.card) }, uniquingKeysWith: { $1 }) }
    /// Out of checks with places wrong.
    public var revealed: Bool { message == .revealed }

    public static func == (lhs: ArrangeState, rhs: ArrangeState) -> Bool {
        lhs.placed.map(\.slot) == rhs.placed.map(\.slot) && lhs.placed.map(\.card) == rhs.placed.map(\.card)
            && lhs.locked == rhs.locked
            && lhs.wrongCounts.map(\.card) == rhs.wrongCounts.map(\.card) && lhs.wrongCounts.map(\.count) == rhs.wrongCounts.map(\.count)
            && lhs.hinted == rhs.hinted && lhs.tries == rhs.tries && lhs.done == rhs.done && lhs.message == rhs.message
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(placed.map(\.slot))
        hasher.combine(placed.map(\.card))
        hasher.combine(locked)
        hasher.combine(wrongCounts.map(\.card))
        hasher.combine(wrongCounts.map(\.count))
        hasher.combine(hinted)
        hasher.combine(tries)
        hasher.combine(done)
        hasher.combine(message)
    }
}

/// Broken input, checked in this order (T11).
public enum ArrangeError: String, Error, Hashable, Sendable, CaseIterable {
    /// `cycle` with no fixed place (decision 7).
    case cycleNeedsFixed = "cycle_needs_fixed"
    /// A place key the block does not have (in `placed`, `fixed`, `arrows` or the moves).
    case unknownSlot = "unknown_slot"
    /// A card key the block does not have.
    case unknownCard = "unknown_card"
    /// A card in two places, a fixed place in `placed`, or (Explorer) a wrong card on the board or
    /// filled places that are not the first ones.
    case invalidPlaced = "invalid_placed"

    public var code: String { rawValue }
}

/// Rebuild the thinking picture (SK-080, vector `arrange-board`, 37 cases; T1–T11).
///
/// `placed`: the places the child had filled when the screen opens (`{slot: card}`, never a fixed
/// place). The fixed places are filled by the engine and locked from the start.
///
/// `rules.arrangeMode == .oneSlotAtATime` (Explorer): the lit place is the first empty one in
/// board order (`cycle`: after the fixed place, round); a tap on a card is the answer (no place
/// tap needed): the lit place's card → in and locked, the next place lights (`placed.<card>`,
/// the last → `done`); another card → back to the bank, its wrong count + 1 (`wrong.<card>`).
/// Wrong taps add up in the lit place; at `maxTries` its right card is `hinted`; the count starts
/// again when the next place lights. A place not lit, or a card on the board: `closed.<slot>` /
/// `fixed.<slot>`. No check (`no_check`), no taking out (`no_take`).
///
/// `.checkAll` (Discoverer, Scientist; the default): place, swap and take out freely (a card put
/// on a full place sends the old one to the bank); `check` with the board not full: `fill_all`
/// (not a check); a check locks the right places and sends the wrong cards to the bank (their
/// wrong count + 1); every place right → `done`; else out of `maxTries` checks → `revealed`
/// (`placed` keeps what the child had right; the screen shows the answers); else
/// `check_partial`. `hinted` stays empty. Once done every move is ignored.
public func arrangeBoard(block: ArrangeRules, placed: [String: String], actions: [ArrangeAction], rules: Rules) -> Result<ArrangeState, ArrangeError> {
    let slotKeys = block.slots.map(\.key)
    var answerOf: [String: String] = [:]
    for slot in block.slots { answerOf[slot.key] = slot.answer }
    let cardKeys = Set(block.cards)
    let fixed = block.fixed

    if block.layout == "cycle", fixed.isEmpty { return .failure(.cycleNeedsFixed) }
    var slotsIn = Array(placed.keys) + fixed + block.arrows.flatMap { [$0.from, $0.to] }
    var cardsIn = Array(placed.values) + block.slots.map(\.answer)
    for action in actions {
        switch action {
        case .card(let card): cardsIn.append(card)
        case .place(let card, let to):
            cardsIn.append(card)
            slotsIn.append(to)
        case .take(let slot): slotsIn.append(slot)
        case .check: break
        }
    }
    guard slotsIn.allSatisfy({ answerOf[$0] != nil }) else { return .failure(.unknownSlot) }
    guard cardsIn.allSatisfy(cardKeys.contains) else { return .failure(.unknownCard) }
    guard Set(placed.values).count == placed.count, !placed.keys.contains(where: fixed.contains) else {
        return .failure(.invalidPlaced)
    }

    let order = block.boardOrder
    var board: [String: String] = [:]
    for key in slotKeys where fixed.contains(key) { board[key] = answerOf[key] }
    for (slot, card) in placed { board[slot] = card }
    var locked = Set(fixed)
    var wrong: [String: Int] = [:]
    var tries = 0
    var done = false
    var message = ArrangeMessage.start
    var hinted: [String] = []
    func slot(of card: String) -> String? { slotKeys.first { board[$0] == card } }
    func result() -> ArrangeState {
        ArrangeState(
            placed: slotKeys.compactMap { key in board[key].map { (key, $0) } },
            locked: slotKeys.filter(locked.contains),
            wrongCounts: block.cards.compactMap { card in wrong[card].map { (card, $0) } },
            hinted: hinted, tries: tries, done: done, message: message
        )
    }

    if rules.arrangeMode == .oneSlotAtATime {
        guard placed.allSatisfy({ answerOf[$0.key] == $0.value }) else { return .failure(.invalidPlaced) }
        let sequence = order.filter { !fixed.contains($0) }
        let filled = sequence.map { board[$0] != nil }
        if let hole = filled.firstIndex(of: false), filled[hole...].contains(true) { return .failure(.invalidPlaced) }
        for key in placed.keys { locked.insert(key) }
        var current = sequence.first { board[$0] == nil }
        var slotWrong = 0
        for action in actions {
            if done { continue }
            let card: String
            switch action {
            case .check:
                message = .noCheck
                continue
            case .take:
                message = .noTake
                continue
            case .place(let moved, let to):
                if to != current {
                    message = fixed.contains(to) ? .fixed(slot: to) : .closed(slot: to)
                    continue
                }
                card = moved
            case .card(let tapped):
                card = tapped
            }
            if let at = slot(of: card) {
                message = fixed.contains(at) ? .fixed(slot: at) : .closed(slot: at)
                continue
            }
            if let lit = current, answerOf[lit] == card {
                board[lit] = card
                locked.insert(lit)
                slotWrong = 0
                current = sequence.first { board[$0] == nil }
                if current == nil {
                    done = true
                    message = .done
                } else {
                    message = .placed(card: card)
                }
            } else {
                wrong[card, default: 0] += 1
                slotWrong += 1
                message = .wrong(card: card)
            }
        }
        if current == nil {
            done = true
            message = .done
        }
        if let lit = current, slotWrong >= rules.maxTries, let answer = answerOf[lit] { hinted = [answer] }
        return .success(result())
    }

    for action in actions {
        if done { continue }
        switch action {
        case .check:
            let open = slotKeys.filter { !locked.contains($0) }
            if open.contains(where: { board[$0] == nil }) {
                message = .fillAll
                continue
            }
            tries += 1
            for key in open {
                guard let card = board[key] else { continue }
                if card == answerOf[key] {
                    locked.insert(key)
                } else {
                    board[key] = nil
                    wrong[card, default: 0] += 1
                }
            }
            if locked.count == slotKeys.count {
                done = true
                message = .done
            } else if tries >= rules.maxTries {
                done = true
                message = .revealed
            } else {
                message = .checkPartial
            }
        case .take(let key):
            if fixed.contains(key) {
                message = .fixed(slot: key)
            } else if locked.contains(key) {
                message = .closed(slot: key)
            } else if let card = board[key] {
                message = .took(card: card)
                board[key] = nil
            } else {
                message = .empty(slot: key)
            }
        case .card:
            message = .pickSlot
        case .place(let card, let to):
            if fixed.contains(to) {
                message = .fixed(slot: to)
                continue
            }
            if locked.contains(to) {
                message = .closed(slot: to)
                continue
            }
            if let from = slot(of: card) {
                if fixed.contains(from) {
                    message = .fixed(slot: from)
                    continue
                }
                if locked.contains(from) {
                    message = .closed(slot: from)
                    continue
                }
                board[from] = nil
            }
            board[to] = card
            message = .placed(card: card)
        }
    }
    return .success(result())
}
