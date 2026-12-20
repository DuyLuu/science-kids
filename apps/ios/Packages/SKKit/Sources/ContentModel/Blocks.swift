import Foundation

// Blocks of block.schema.json. Block fields sit flat next to `type` (SK-001 decision 1).
// A `type` the app does not know decodes as `.unknown`; `Lesson` drops it and `ContentDecoder` logs it.

private enum BlockTypeKey: String, CodingKey {
    case type, id
}

/// A block of `lesson.learn` (`LearnBlock` in the schema).
public enum LearnBlock: Codable, Hashable, Sendable {
    case exploreGroups(ExploreGroups)
    case sentenceCard(SentenceCard)
    case wordList(WordList)
    /// SK-101: Đọc of a Scientist lesson.
    case readPassage(ReadPassage)
    /// SK-188: a motion scene, a page of Học after one group's page (Discoverer).
    case motionScene(MotionScene)
    /// A `type` this app version cannot render (for example `hotspot_image`), or a play block placed in `learn`.
    case unknown(type: String, id: UUID?)

    public var type: String {
        switch self {
        case .exploreGroups: "explore_groups"
        case .sentenceCard: "sentence_card"
        case .wordList: "word_list"
        case .readPassage: "read_passage"
        case .motionScene: MotionScene.type
        case .unknown(let type, _): type
        }
    }

    public var id: UUID? {
        switch self {
        case .exploreGroups(let block): block.id
        case .sentenceCard(let block): block.id
        case .wordList(let block): block.id
        case .readPassage(let block): block.id
        case .motionScene(let block): block.id
        case .unknown(_, let id): id
        }
    }

    public var isUnknown: Bool {
        if case .unknown = self { true } else { false }
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: BlockTypeKey.self)
        let type = try c.decode(String.self, forKey: .type)
        switch type {
        case "explore_groups": self = .exploreGroups(try ExploreGroups(from: decoder))
        case "sentence_card": self = .sentenceCard(try SentenceCard(from: decoder))
        case "word_list": self = .wordList(try WordList(from: decoder))
        case "read_passage":
            // A passage this build cannot read is an unknown block, not a lesson that fails.
            if let block = try? ReadPassage(from: decoder) {
                self = .readPassage(block)
            } else {
                self = .unknown(type: type, id: try? c.decodeIfPresent(UUID.self, forKey: .id))
            }
        case MotionScene.type:
            // SK-188: a scene of a newer version, or one this build cannot play (no cue, an empty
            // axis, a field that does not decode), is an unknown block: the lesson plays without
            // that page (B4.2), never fails.
            if let block = try? MotionScene(from: decoder), block.isPlayable {
                self = .motionScene(block)
            } else {
                self = .unknown(type: type, id: try? c.decodeIfPresent(UUID.self, forKey: .id))
            }
        default: self = .unknown(type: type, id: try? c.decodeIfPresent(UUID.self, forKey: .id))
        }
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: BlockTypeKey.self)
        try c.encode(type, forKey: .type)
        switch self {
        case .exploreGroups(let block): try block.encode(to: encoder)
        case .sentenceCard(let block): try block.encode(to: encoder)
        case .wordList(let block): try block.encode(to: encoder)
        case .readPassage(let block): try block.encode(to: encoder)
        case .motionScene(let block): try block.encode(to: encoder)
        case .unknown(_, let id): try c.encodeIfPresent(id, forKey: .id)
        }
    }
}

/// The block of `lesson.play` (`PlayBlock` in the schema).
///
/// SK-078 (Duy 28/11): the meal tray game left the packs and the app. An old pack that still has
/// one decodes it as `.unknown` and skips Play, like any type this app does not know.
public enum PlayBlock: Codable, Hashable, Sendable {
    /// SK-071: Explorer's sort-into-baskets game.
    case sortIntoGroups(SortIntoGroups)
    /// SK-080: rebuild the lesson's thinking picture (a layout this app draws; another layout
    /// decodes as `.unknown(type: "arrange_board", …)`).
    case arrangeBoard(ArrangeBoard)
    /// A mini-game this app version cannot run (including the meal tray of a pack older than
    /// SK-078); LessonPlayer skips the Play step.
    case unknown(type: String, id: UUID?)

    public var type: String {
        switch self {
        case .sortIntoGroups: "sort_into_groups"
        case .arrangeBoard: "arrange_board"
        case .unknown(let type, _): type
        }
    }

    public var id: UUID? {
        switch self {
        case .sortIntoGroups(let block): block.id
        case .arrangeBoard(let block): block.id
        case .unknown(_, let id): id
        }
    }

    public var isUnknown: Bool {
        if case .unknown = self { true } else { false }
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: BlockTypeKey.self)
        let type = try c.decode(String.self, forKey: .type)
        switch type {
        case "sort_into_groups": self = .sortIntoGroups(try SortIntoGroups(from: decoder))
        case "arrange_board":
            let block = try ArrangeBoard(from: decoder)
            // SK-080 dev decision 6: a layout this app does not draw is an unknown block.
            self = block.board.isKnown ? .arrangeBoard(block) : .unknown(type: type, id: block.id)
        default: self = .unknown(type: type, id: try? c.decodeIfPresent(UUID.self, forKey: .id))
        }
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: BlockTypeKey.self)
        try c.encode(type, forKey: .type)
        switch self {
        case .sortIntoGroups(let block): try block.encode(to: encoder)
        case .arrangeBoard(let block): try block.encode(to: encoder)
        case .unknown(_, let id): try c.encodeIfPresent(id, forKey: .id)
        }
    }
}

// MARK: - Learn blocks

/// Learn: tap each group; each group has a sentence and example foods (Discoverer Learn screen).
public struct ExploreGroups: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    public let prompt: Spoken
    public let groups: [ExploreGroup]
    /// `"all_seen"` in v1.
    public let completeWhen: String

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case prompt, groups
        case completeWhen = "complete_when"
    }
}

public struct ExploreGroup: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken
    public let color: ColorToken
    public let sentence: Spoken
    public let image: ContentImage?
    public let examples: [Spoken]
    /// SK-070 "Bé có biết?": one surprising, true line about the group (Explorer), printed under
    /// the mascot's bubble and read after the sentence instead of the examples. Optional: content
    /// without it decodes as before (no key, never `null`).
    public let fact: Spoken?
}

/// Learn: one sentence with a picture.
public struct SentenceCard: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    public let text: Spoken
    public let image: ContentImage?

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case text, image
    }
}

/// Learn: the New words box; `termKeys` point into `lesson.vocab`.
public struct WordList: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    public let title: Spoken?
    public let termKeys: [Key]

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case title
        case termKeys = "term_keys"
    }
}

// MARK: - sort_into_groups (SK-071)

/// Play, Explorer (SK-071, Duy 25/11): sort each card into its basket. A wrong card never goes in,
/// a card in a basket never comes out, baskets have no limit, there are no trap cards.
///
/// Shape from the ticket's proposal ("Hình dạng đề xuất"), written before `block.schema.json` has
/// the block (dev, SK-074 round 2): to be checked again against the schema. The app reads loosely:
/// `image` and `feedback` are optional here even though `validate` requires them in Explorer.
public struct SortIntoGroups: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    /// One short line (≤ 8 words EN), for example "Put each animal in its home."
    public let prompt: Spoken
    /// 2–3 baskets, in screen order.
    public let groups: [SortGroup]
    /// 4–6 cards.
    public let items: [SortItem]
    public let messages: SortMessages

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case prompt, groups, items, messages
    }

    public init(id: UUID, key: Key, version: Int, minAppVersion: String? = nil, prompt: Spoken,
                groups: [SortGroup], items: [SortItem], messages: SortMessages) {
        self.id = id
        self.key = key
        self.version = version
        self.minAppVersion = minAppVersion
        self.prompt = prompt
        self.groups = groups
        self.items = items
        self.messages = messages
    }

    public func group(_ key: Key) -> SortGroup? {
        groups.first { $0.key == key }
    }

    public func item(_ key: Key) -> SortItem? {
        items.first { $0.key == key }
    }
}

/// A basket: its name, colour and a sample picture (from the Học page, never one of the cards).
public struct SortGroup: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken
    public let color: ColorToken
    public let image: ContentImage?

    public init(key: Key, label: Spoken, color: ColorToken, image: ContentImage?) {
        self.key = key
        self.label = label
        self.color = color
        self.image = image
    }
}

/// A card: its name, its basket, its picture and the mascot's hint when it goes to a wrong
/// basket (≤ 8 words EN, never the answer).
public struct SortItem: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken
    /// Key of a basket in `SortIntoGroups.groups`.
    public let group: Key
    public let image: ContentImage?
    public let feedback: Spoken?

    public init(key: Key, label: Spoken, group: Key, image: ContentImage?, feedback: Spoken?) {
        self.key = key
        self.label = label
        self.group = group
        self.image = image
        self.feedback = feedback
    }
}

public struct SortMessages: Codable, Hashable, Sendable {
    /// The opening line: how to play (the baskets say their own names).
    public let start: Spoken
    /// Praise when every card is in.
    public let done: Spoken

    public init(start: Spoken, done: Spoken) {
        self.start = start
        self.done = done
    }
}
