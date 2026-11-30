/// The rules part of a `sort_into_groups` block (vector `sort-into-groups` `input.block`; SK-071):
/// the baskets in screen order and the cards with their basket. No capacity, no role, no `limit`
/// group. Display text (labels, images, feedback, messages) stays in the content.
public struct SortRules: Hashable, Sendable {
    public struct Item: Hashable, Sendable {
        public var key: String
        public var group: String

        public init(key: String, group: String) {
            self.key = key
            self.group = group
        }
    }

    /// Basket keys in the order the screen shows them.
    public var groups: [String]
    /// Card keys with their basket, in the block's order (`wrong_counts` and `hinted` follow it).
    public var items: [Item]

    public init(groups: [String], items: [Item]) {
        self.groups = groups
        self.items = items
    }

    /// The basket of a card, `nil` for a key the block does not have.
    public func group(of item: String) -> String? {
        items.first { $0.key == item }?.group
    }
}

/// A card in a basket (`placed[]` of the vector): always its own basket.
public struct SortPlacement: Hashable, Sendable, Codable {
    public var item: String
    public var group: String

    public init(item: String, group: String) {
        self.item = item
        self.group = group
    }
}

/// One move of the child (vector `actions[]`). There is no "take it out" move (Duy 25/11).
public enum SortAction: Hashable, Sendable {
    /// `{"pick": card}`: a tap on a card.
    case pick(String)
    /// `{"basket": group}`: a tap on a basket.
    case basket(String)
    /// `{"drag": card, "to": group | null}`: a card dragged and dropped on a basket, or outside
    /// every basket (`nil`). Also the big view's mini basket and VoiceOver "Put in …" (SK-071
    /// designer, direction 1).
    case drag(String, to: String?)
}

/// Key of the line the screen says after the moves (vector `expected.message`; PM decision 6).
public enum SortMessage: Hashable, Sendable {
    /// No move yet: `messages.start`.
    case start
    /// A card lifted: its name.
    case pick(item: String)
    /// A card already in a basket touched or dragged: its name again, nothing moves.
    case locked(item: String)
    /// A basket tapped with no card lifted: the app line "Tap a picture first."
    case pickFirst
    /// Right basket: the card is in, locked; the basket's name.
    case right(group: String)
    /// Wrong basket: the card never goes in; the mascot reads the card's `feedback`.
    case wrong(item: String)
    /// Dropped outside every basket: back on the shelf, nothing said, not a mistake.
    case shelf(item: String)
    /// Every card is in its basket; wins over every other key.
    case done
    /// One basket at a time (T6): the card went into the open basket, which still waits for
    /// more; the card's name.
    case placed(item: String)
    /// One basket at a time (T6): the card filled the open basket: it closes (short praise) and
    /// the next basket opens. The last basket gives `done` instead.
    case groupDone(group: String)

    /// The vector's spelling.
    public var code: String {
        switch self {
        case .start: "start"
        case .pick(let item): "pick.\(item)"
        case .locked(let item): "locked.\(item)"
        case .pickFirst: "pick_first"
        case .right(let group): "right.\(group)"
        case .wrong(let item): "wrong.\(item)"
        case .shelf(let item): "shelf.\(item)"
        case .done: "done"
        case .placed(let item): "placed.\(item)"
        case .groupDone(let group): "group_done.\(group)"
        }
    }
}

/// The baskets after the moves (vector `expected`).
public struct SortState: Hashable, Sendable {
    /// Cards in baskets, in the order they went in.
    public var placed: [SortPlacement]
    /// The card lifted now, if any.
    public var held: String?
    /// Wrong drops per card, only cards with at least one, in block order (kept as pairs so the
    /// order is the vector's).
    public var wrongCounts: [(item: String, count: Int)]
    /// Cards not yet in a basket that went wrong `maxTries` times or more, in block order: the
    /// screen lights their basket (PM decision 10 says which one at a time).
    public var hinted: [String]
    /// Every card is in its basket.
    public var done: Bool
    public var message: SortMessage
    /// The mode the state was played in (`rules.playMode`).
    public var mode: SortPlayMode
    /// One basket at a time (T5): the open basket, the first in the block's order that still
    /// has a card not placed; `nil` once every basket is closed. Always `nil` with every basket
    /// at once (the vector has no `current_group` there).
    public var currentGroup: String?

    public init(placed: [SortPlacement], held: String?, wrongCounts: [(item: String, count: Int)], hinted: [String], done: Bool, message: SortMessage,
                mode: SortPlayMode = .allAtOnce, currentGroup: String? = nil) {
        self.placed = placed
        self.held = held
        self.wrongCounts = wrongCounts
        self.hinted = hinted
        self.done = done
        self.message = message
        self.mode = mode
        self.currentGroup = currentGroup
    }

    public func wrongCount(of item: String) -> Int {
        wrongCounts.first { $0.item == item }?.count ?? 0
    }

    public func isPlaced(_ item: String) -> Bool {
        placed.contains { $0.item == item }
    }

    public static func == (lhs: SortState, rhs: SortState) -> Bool {
        lhs.placed == rhs.placed && lhs.held == rhs.held
            && lhs.wrongCounts.map(\.item) == rhs.wrongCounts.map(\.item)
            && lhs.wrongCounts.map(\.count) == rhs.wrongCounts.map(\.count)
            && lhs.hinted == rhs.hinted && lhs.done == rhs.done && lhs.message == rhs.message
            && lhs.mode == rhs.mode && lhs.currentGroup == rhs.currentGroup
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(placed)
        hasher.combine(held)
        hasher.combine(wrongCounts.map(\.item))
        hasher.combine(wrongCounts.map(\.count))
        hasher.combine(hinted)
        hasher.combine(done)
        hasher.combine(message)
        hasher.combine(mode)
        hasher.combine(currentGroup)
    }
}

/// Broken input (PM decision 13): never guessed.
public enum SortError: String, Error, Hashable, Sendable, CaseIterable {
    /// A card key the block does not have (in `placed`, `held` or the moves).
    case unknownItem = "unknown_item"
    /// A basket key the block does not have.
    case unknownGroup = "unknown_group"
    /// The starting state is broken: a card twice, a card in another basket than its own, or the
    /// held card already in a basket.
    case invalidPlaced = "invalid_placed"

    public var code: String { rawValue }
}

/// Sort the cards into baskets (SK-071, vector `sort-into-groups`; PM decisions 5–15, 27/11).
///
/// Core rules (Duy 25/11): a wrong card never goes into a basket; a card in a basket stays there
/// (no move takes it out); baskets have no limit; every card has exactly one basket.
///
/// One move at a time:
/// - `pick` a card on the shelf: it is held (`pick.<card>`); a card in a basket: `locked.<card>`,
///   and the card held before (if any) stays held (decision 8);
/// - `basket` with no card held: `pick_first`; the held card's own basket: in, `right.<basket>`;
///   another basket: not in, its wrong count + 1, `wrong.<card>`; either way nothing is held after
///   (decision 7);
/// - `drag` a card in a basket: `locked.<card>`, nothing else changes; a card on the shelf: as a
///   `pick` then a `basket`, or to `nil` (outside every basket): `shelf.<card>`, nothing held, not
///   a mistake (decision 11).
///
/// `done` wins over every other key. `hinted`: cards not placed with at least `rules.maxTries`
/// wrong drops (decision 9: the caller passes `max_tries_by_format.sort_into_groups` or
/// `max_tries`). Wrong counts start from 0 at each call (decision 12: not restored).
///
/// `rules.playMode == .oneGroupAtATime` (SK-071 step 2, T5–T8, cases 028–034): one basket open at
/// a time, the first in `block.groups` with a card not placed (`currentGroup`, derived from
/// `placed`, so the input keeps its shape). A tap on a card is the whole answer (nothing is ever
/// held): its basket is the open one → in (`placed.<card>`; the basket now full → `group_done.<it>`
/// and the next one opens; the last → `done`); another basket → not in, `wrong.<card>`. A tap on a
/// basket: `pick_first`. A drag onto the open basket is a tap; onto another basket or outside:
/// `shelf.<card>`, not a mistake. Wrong taps add up per open basket; at `maxTries` every card of
/// that basket not placed is `hinted`; the count starts again at 0 when the next basket opens.
public func sortIntoGroups(
    block: SortRules, placed: [SortPlacement], held: String?, actions: [SortAction], rules: Rules
) -> Result<SortState, SortError> {
    var groupOf: [String: String] = [:]
    for item in block.items { groupOf[item.key] = item.group }
    let groupKeys = Set(block.groups)

    var itemsIn = placed.map(\.item)
    if let held { itemsIn.append(held) }
    var groupsIn = placed.map(\.group)
    for action in actions {
        switch action {
        case .pick(let item): itemsIn.append(item)
        case .basket(let group): groupsIn.append(group)
        case .drag(let item, let to):
            itemsIn.append(item)
            if let to { groupsIn.append(to) }
        }
    }
    guard itemsIn.allSatisfy({ groupOf[$0] != nil }) else { return .failure(.unknownItem) }
    guard groupsIn.allSatisfy(groupKeys.contains) else { return .failure(.unknownGroup) }
    guard Set(placed.map(\.item)).count == placed.count,
          placed.allSatisfy({ groupOf[$0.item] == $0.group }),
          held.map({ key in !placed.contains { $0.item == key } }) ?? true
    else { return .failure(.invalidPlaced) }

    if rules.playMode == .oneGroupAtATime {
        return .success(sortOneGroupAtATime(block: block, groupOf: groupOf, placed: placed, actions: actions, rules: rules))
    }

    var current = placed
    var wrong: [String: Int] = [:]
    var hold = held
    var message = SortMessage.start
    func isPlaced(_ key: String) -> Bool { current.contains { $0.item == key } }
    func drop(on group: String) {
        guard let card = hold else {
            message = .pickFirst
            return
        }
        hold = nil
        if groupOf[card] == group {
            current.append(SortPlacement(item: card, group: group))
            message = .right(group: group)
        } else {
            wrong[card, default: 0] += 1
            message = .wrong(item: card)
        }
    }

    for action in actions {
        switch action {
        case .pick(let item):
            if isPlaced(item) {
                message = .locked(item: item)  // read the name again; the held card stays held
            } else {
                hold = item
                message = .pick(item: item)
            }
        case .basket(let group):
            drop(on: group)
        case .drag(let item, let to):
            if isPlaced(item) {
                message = .locked(item: item)  // a card in a basket never comes out
                continue
            }
            hold = item
            if let to {
                drop(on: to)
            } else {
                hold = nil
                message = .shelf(item: item)
            }
        }
    }

    let done = current.count == block.items.count
    if done { message = .done }
    let hinted = block.items.map(\.key).filter { !isPlaced($0) && wrong[$0, default: 0] >= rules.maxTries }
    let counts = block.items.compactMap { item in wrong[item.key].map { (item: item.key, count: $0) } }
    return .success(SortState(placed: current, held: hold, wrongCounts: counts, hinted: hinted, done: done, message: message))
}

/// The one-basket-at-a-time branch of `sortIntoGroups`, on input already checked. `held` of the
/// input means nothing here and is ignored (README "Chưa phủ, cố ý": the reference engine does
/// the same and returns `held: null`).
private func sortOneGroupAtATime(
    block: SortRules, groupOf: [String: String], placed: [SortPlacement], actions: [SortAction], rules: Rules
) -> SortState {
    var current = placed
    var wrong: [String: Int] = [:]
    var groupWrong = 0  // T7: wrong taps since the open basket opened
    var message = SortMessage.start
    func isPlaced(_ key: String) -> Bool { current.contains { $0.item == key } }
    func openGroup() -> String? {
        block.groups.first { group in block.items.contains { $0.group == group && !isPlaced($0.key) } }
    }
    var open = openGroup()
    func put(_ card: String) {
        if isPlaced(card) {
            message = .locked(item: card)  // a card in a basket: its name again
            return
        }
        guard let group = open, groupOf[card] == group else {
            wrong[card, default: 0] += 1
            groupWrong += 1
            message = .wrong(item: card)
            return
        }
        current.append(SortPlacement(item: card, group: group))
        let next = openGroup()
        if next != group {
            open = next
            groupWrong = 0
            message = next == nil ? .done : .groupDone(group: group)
        } else {
            message = .placed(item: card)
        }
    }
    for action in actions {
        switch action {
        case .pick(let item):
            put(item)
        case .basket:
            message = .pickFirst  // nothing goes in, not a mistake
        case .drag(let item, let to):
            if isPlaced(item) {
                message = .locked(item: item)
            } else if let to, to == open {
                put(item)
            } else {
                message = .shelf(item: item)  // outside, or a basket that is closed or not open yet
            }
        }
    }
    let done = current.count == block.items.count
    if done { message = .done }
    let hinted: [String]
    if let open, groupWrong >= rules.maxTries {
        hinted = block.items.filter { $0.group == open && !isPlaced($0.key) }.map(\.key)
    } else {
        hinted = []
    }
    let counts = block.items.compactMap { item in wrong[item.key].map { (item: item.key, count: $0) } }
    return SortState(placed: current, held: nil, wrongCounts: counts, hinted: hinted, done: done, message: message,
                     mode: .oneGroupAtATime, currentGroup: open)
}
