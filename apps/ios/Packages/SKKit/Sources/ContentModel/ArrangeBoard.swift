import Foundation

// MARK: - arrange_board (SK-080 đợt 1)

// One shape in two places (dev 29/11, `common.schema.json`, `block.schema.json` `ArrangeBoard`,
// `quiz-item.schema.json` `ArrangeBoardItem`): the Play block (`type: arrange_board`, with
// `prompt` and `messages`) and a question (`format: arrange_board`, the question's own fields).
// The child rebuilds the lesson's "thinking picture" (a row, a cycle, an axis, a stack): tap a
// card in the bank, then a place on the board (or drag). Every place has exactly one right card.

/// The board's shape. Đợt 1: `row`, `cycle`, `axis`, `stack`; đợt 2 adds `tree`, `table`,
/// `groups`, `venn`. A layout this app does not know makes the whole block (or question) unknown,
/// like a `type` it does not know (dev decision 6).
public struct ArrangeLayout: OpenStringEnum {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let row = ArrangeLayout(rawValue: "row")
    public static let cycle = ArrangeLayout(rawValue: "cycle")
    public static let axis = ArrangeLayout(rawValue: "axis")
    public static let stack = ArrangeLayout(rawValue: "stack")

    public static let known: [ArrangeLayout] = [.row, .cycle, .axis, .stack]
}

/// A place on the board: its key, an optional word on it (a layer's name on Discoverer `stack`;
/// never the answer) and the key of its right card. Places are in board order: `row`, `axis`
/// left → right, `stack` top → bottom, `cycle` along the arrows.
public struct ArrangeSlot: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken?
    public let answer: Key

    public init(key: Key, label: Spoken? = nil, answer: Key) {
        self.key = key
        self.label = label
        self.answer = answer
    }
}

/// A card: its name, its picture (required for Explorer and Discoverer, read loosely here) and
/// the mascot's hint when it goes to a wrong place (never the answer).
public struct ArrangeCard: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken
    public let image: ContentImage?
    public let feedback: Spoken?

    public init(key: Key, label: Spoken, image: ContentImage? = nil, feedback: Spoken? = nil) {
        self.key = key
        self.label = label
        self.image = image
        self.feedback = feedback
    }
}

/// A named arrow between two places next to each other (`row`, `cycle`). The app draws every
/// arrow between neighbours; only arrows with a name are written (dev decision 1).
public struct ArrangeArrow: Codable, Hashable, Sendable {
    public let from: Key
    public let to: Key
    public let label: Spoken

    public init(from: Key, to: Key, label: Spoken) {
        self.from = from
        self.to = to
        self.label = label
    }
}

/// `axis` only: the words at the two ends and the measured marks under the places (Discoverer
/// bậc 3).
public struct ArrangeAxis: Codable, Hashable, Sendable {
    public struct Ends: Codable, Hashable, Sendable {
        public let low: Spoken
        public let high: Spoken

        public init(low: Spoken, high: Spoken) {
            self.low = low
            self.high = high
        }
    }

    public struct Tick: Codable, Hashable, Sendable {
        public let slot: Key
        public let label: Spoken

        public init(slot: Key, label: Spoken) {
            self.slot = slot
            self.label = label
        }
    }

    public let ends: Ends
    public let ticks: [Tick]?

    public init(ends: Ends, ticks: [Tick]? = nil) {
        self.ends = ends
        self.ticks = ticks
    }
}

/// The board, shared by the Play block and the question.
public struct ArrangeBoardFields: Codable, Hashable, Sendable {
    public let layout: ArrangeLayout
    public let slots: [ArrangeSlot]
    /// Every card, the cards of the fixed places too (they never sit in the bank).
    public let cards: [ArrangeCard]
    /// Places shown filled from the start (a landmark, not touchable). Missing = none; `cycle`
    /// always has one (decision 7, checked by the CLI and the engine).
    public let fixed: [Key]
    public let axis: ArrangeAxis?
    public let arrows: [ArrangeArrow]
    /// A paper-cut picture behind `stack` and `cycle` (5 : 6).
    public let backgroundImage: ContentImage?

    enum CodingKeys: String, CodingKey {
        case layout, slots, cards, fixed, axis, arrows
        case backgroundImage = "background_image"
    }

    public init(layout: ArrangeLayout, slots: [ArrangeSlot], cards: [ArrangeCard], fixed: [Key] = [],
                axis: ArrangeAxis? = nil, arrows: [ArrangeArrow] = [], backgroundImage: ContentImage? = nil) {
        self.layout = layout
        self.slots = slots
        self.cards = cards
        self.fixed = fixed
        self.axis = axis
        self.arrows = arrows
        self.backgroundImage = backgroundImage
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        layout = try c.decode(ArrangeLayout.self, forKey: .layout)
        slots = try c.decode([ArrangeSlot].self, forKey: .slots)
        cards = try c.decode([ArrangeCard].self, forKey: .cards)
        fixed = try c.decodeIfPresent([Key].self, forKey: .fixed) ?? []
        axis = try c.decodeIfPresent(ArrangeAxis.self, forKey: .axis)
        arrows = try c.decodeIfPresent([ArrangeArrow].self, forKey: .arrows) ?? []
        backgroundImage = try c.decodeIfPresent(ContentImage.self, forKey: .backgroundImage)
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(layout, forKey: .layout)
        try c.encode(slots, forKey: .slots)
        try c.encode(cards, forKey: .cards)
        if !fixed.isEmpty { try c.encode(fixed, forKey: .fixed) }
        try c.encodeIfPresent(axis, forKey: .axis)
        if !arrows.isEmpty { try c.encode(arrows, forKey: .arrows) }
        try c.encodeIfPresent(backgroundImage, forKey: .backgroundImage)
    }

    /// Every layout of the board is one this app draws.
    public var isKnown: Bool { layout.isKnown }

    public func slot(_ key: Key) -> ArrangeSlot? { slots.first { $0.key == key } }
    public func card(_ key: Key) -> ArrangeCard? { cards.first { $0.key == key } }
    public func isFixed(_ slot: Key) -> Bool { fixed.contains(slot) }

    /// The cards the child places (every card but those of the fixed places), in content order.
    public var bankCards: [ArrangeCard] {
        let fixedCards = Set(slots.filter { fixed.contains($0.key) }.map(\.answer))
        return cards.filter { !fixedCards.contains($0.key) }
    }

    /// The named arrow that goes into `slot`, if any.
    public func arrow(into slot: Key) -> ArrangeArrow? { arrows.first { $0.to == slot } }

    /// The measured mark under `slot` (`axis`), if any.
    public func tick(of slot: Key) -> ArrangeAxis.Tick? { axis?.ticks?.first { $0.slot == slot } }
}

/// Play: `type: arrange_board` (SK-080). `messages.start` opens it, `messages.done` praises.
public struct ArrangeBoard: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    public let prompt: Spoken
    public let board: ArrangeBoardFields
    public let messages: SortMessages

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case prompt, messages
    }

    public init(id: UUID, key: Key, version: Int, minAppVersion: String? = nil, prompt: Spoken,
                board: ArrangeBoardFields, messages: SortMessages) {
        self.id = id
        self.key = key
        self.version = version
        self.minAppVersion = minAppVersion
        self.prompt = prompt
        self.board = board
        self.messages = messages
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        id = try c.decode(UUID.self, forKey: .id)
        key = try c.decode(Key.self, forKey: .key)
        version = try c.decode(Int.self, forKey: .version)
        minAppVersion = try c.decodeIfPresent(String.self, forKey: .minAppVersion)
        prompt = try c.decode(Spoken.self, forKey: .prompt)
        messages = try c.decode(SortMessages.self, forKey: .messages)
        board = try ArrangeBoardFields(from: decoder)
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(id, forKey: .id)
        try c.encode(key, forKey: .key)
        try c.encode(version, forKey: .version)
        try c.encodeIfPresent(minAppVersion, forKey: .minAppVersion)
        try c.encode(prompt, forKey: .prompt)
        try c.encode(messages, forKey: .messages)
        try board.encode(to: encoder)
    }
}

/// `lesson.thinking_tool` (SK-080, frontmatter, optional): the lesson's thinking picture. The
/// app keeps it (Tổng kết will draw it later); any string decodes.
public struct ThinkingTool: OpenStringEnum {
    public let rawValue: String
    public init(rawValue: String) { self.rawValue = rawValue }

    public static let known: [ThinkingTool] = [
        "sequence", "cluster", "feedback_loop", "spectrum", "layer", "comparison", "timeline",
        "causal_chain", "hierarchy", "tension", "constellation", "open_field",
    ].map(ThinkingTool.init(rawValue:))
}
