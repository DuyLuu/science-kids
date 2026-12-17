import Foundation

/// `report-index.json` (SK-185 A7, made by `content-cli build`): for every written lesson, the text
/// the parent report needs, so a lesson of a topic not downloaded on this device still shows its
/// goal, its words and what to go over (the server sends ids only).
///
/// Shape (ticket, decision 23; the file of `content/.build`): `{schema_version: 1, lessons:
/// {lesson_id → {topic (topic UUID), objective {en, vi}, vocab [{en, vi}], items {item_id → {dok,
/// prompt {en, vi}, misconception {wrong {en, vi}, right {en, vi}} | null}}}}}`.
/// Read loosely, like the content files: the lessons may sit at the top level or under a
/// `lessons` key (with other keys such as `schema_version` beside it); `items` may also be an
/// array of objects with an `id`, and a misconception may say `statement` / `correction` (the
/// topic's own words) instead of `wrong` / `right`. A lesson or an item that does not decode is
/// skipped (`skipped` counts the lessons), a key that is not a UUID is ignored. Item ids are kept
/// lower case (they match `quiz_answers.item_id`).
public struct ReportIndex: Hashable, Sendable {
    public struct Word: Codable, Hashable, Sendable {
        public let en: String
        public let vi: String

        public init(en: String, vi: String) {
            self.en = en
            self.vi = vi
        }
    }

    /// What the child got wrong and what is right, short, for the parent.
    public struct Misconception: Codable, Hashable, Sendable {
        public let wrong: BilingualText
        public let right: BilingualText

        public init(wrong: BilingualText, right: BilingualText) {
            self.wrong = wrong
            self.right = right
        }

        enum CodingKeys: String, CodingKey { case wrong, right, statement, correction }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            if let wrong = try c.decodeIfPresent(BilingualText.self, forKey: .wrong) {
                self.wrong = wrong
            } else {
                self.wrong = try c.decode(BilingualText.self, forKey: .statement)
            }
            if let right = try c.decodeIfPresent(BilingualText.self, forKey: .right) {
                self.right = right
            } else {
                self.right = try c.decode(BilingualText.self, forKey: .correction)
            }
        }

        public func encode(to encoder: any Encoder) throws {
            var c = encoder.container(keyedBy: CodingKeys.self)
            try c.encode(wrong, forKey: .wrong)
            try c.encode(right, forKey: .right)
        }
    }

    public struct Item: Hashable, Sendable {
        /// 1 recall, 2 understand and explain, 3 reason (`nil` when the index has none).
        public let dok: Int?
        public let prompt: BilingualText?
        public let misconception: Misconception?

        public init(dok: Int?, prompt: BilingualText?, misconception: Misconception?) {
            self.dok = dok
            self.prompt = prompt
            self.misconception = misconception
        }
    }

    public struct Lesson: Hashable, Sendable {
        /// The topic's id (UUID, lower case) as the index names it; the syllabus is asked first.
        public let topic: String?
        /// "I can…" of the lesson: the parent reads "Con đã có thể…".
        public let objective: BilingualText?
        public let vocab: [Word]
        /// Item id (lower case) → item.
        public let items: [String: Item]

        public init(topic: String? = nil, objective: BilingualText?, vocab: [Word], items: [String: Item]) {
            self.topic = topic
            self.objective = objective
            self.vocab = vocab
            self.items = Dictionary(items.map { ($0.key.lowercased(), $0.value) }, uniquingKeysWith: { first, _ in first })
        }
    }

    public let lessons: [UUID: Lesson]
    /// Lessons that were in the file but did not decode.
    public let skipped: Int

    public init(lessons: [UUID: Lesson], skipped: Int = 0) {
        self.lessons = lessons
        self.skipped = skipped
    }

    public static let empty = ReportIndex(lessons: [:])

    public func lesson(_ id: UUID) -> Lesson? { lessons[id] }

    /// This index, with the lessons only `other` has (a newer download, the device's own packs).
    public func merging(_ other: ReportIndex) -> ReportIndex {
        ReportIndex(lessons: lessons.merging(other.lessons) { mine, _ in mine }, skipped: skipped)
    }

    /// Decodes the file; throws only when it is not a JSON object at all.
    public static func decode(from data: Data) throws -> ReportIndex {
        let root = try JSONDecoder().decode(Root.self, from: data)
        return ReportIndex(lessons: root.lessons, skipped: root.skipped)
    }

    // MARK: Decoding

    private struct AnyKey: CodingKey {
        let stringValue: String
        let intValue: Int? = nil
        init(stringValue: String) { self.stringValue = stringValue }
        init?(intValue: Int) { nil }
    }

    private struct Root: Decodable {
        var lessons: [UUID: Lesson] = [:]
        var skipped = 0

        init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: AnyKey.self)
            let lessonsKey = AnyKey(stringValue: "lessons")
            if c.contains(lessonsKey), let nested = try? c.nestedContainer(keyedBy: AnyKey.self, forKey: lessonsKey) {
                read(nested)
            } else {
                read(c)
            }
        }

        private mutating func read(_ c: KeyedDecodingContainer<AnyKey>) {
            for key in c.allKeys {
                guard let id = UUID(uuidString: key.stringValue) else { continue }
                if let entry = try? c.decode(LessonEntry.self, forKey: key) {
                    lessons[id] = entry.lesson
                } else {
                    skipped += 1
                }
            }
        }
    }

    private struct LessonEntry: Decodable {
        let lesson: Lesson

        enum CodingKeys: String, CodingKey { case topic, objective, vocab, items }

        init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            let topic = try? c.decodeIfPresent(String.self, forKey: .topic)
            let objective = try? c.decodeIfPresent(BilingualText.self, forKey: .objective)
            let vocab = ((try? c.decodeIfPresent([Lossy<Word>].self, forKey: .vocab)) ?? []).compactMap(\.value)
            var items: [String: Item] = [:]
            if let nested = try? c.nestedContainer(keyedBy: AnyKey.self, forKey: .items) {
                for key in nested.allKeys {
                    if let item = try? nested.decode(ItemEntry.self, forKey: key) {
                        items[key.stringValue.lowercased()] = item.item
                    }
                }
            } else if let list = try? c.decodeIfPresent([Lossy<ItemEntry>].self, forKey: .items) {
                for entry in list.compactMap(\.value) {
                    guard let id = entry.id else { continue }
                    items[id.lowercased()] = entry.item
                }
            }
            lesson = Lesson(topic: topic ?? nil, objective: objective ?? nil, vocab: vocab, items: items)
        }
    }

    private struct ItemEntry: Decodable {
        let item: Item
        /// Only in the array form.
        let id: String?

        enum CodingKeys: String, CodingKey { case id, dok, prompt, misconception }

        init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            id = (try? c.decodeIfPresent(String.self, forKey: .id)) ?? nil
            let dok = (try? c.decodeIfPresent(Int.self, forKey: .dok)) ?? nil
            let prompt = (try? c.decodeIfPresent(BilingualText.self, forKey: .prompt)) ?? nil
            let misconception = (try? c.decodeIfPresent(Misconception.self, forKey: .misconception)) ?? nil
            item = Item(dok: dok.flatMap { (1...3).contains($0) ? $0 : nil }, prompt: prompt, misconception: misconception)
        }
    }

    private struct Lossy<T: Decodable>: Decodable {
        let value: T?
        init(from decoder: any Decoder) throws {
            value = try? T(from: decoder)
        }
    }
}

extension ReportIndex.Lesson {
    /// The same text read from a lesson on the device and its topic, for a lesson the bundled
    /// index does not have yet (an older bundle, a newer download): the objective, the core words,
    /// each quiz item's DOK and prompt, and the misconception it checks (the topic's statement and
    /// correction).
    public init(lesson: ContentModel.Lesson, topic: Topic) {
        let misconceptions = Dictionary(topic.misconceptions.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
        var items: [String: ReportIndex.Item] = [:]
        for item in lesson.quiz {
            let misconception = item.misconceptionId.flatMap { misconceptions[$0] }.map {
                ReportIndex.Misconception(wrong: $0.statement, right: $0.correction)
            }
            items[item.id.uuidString.lowercased()] = ReportIndex.Item(
                dok: (1...3).contains(item.dok) ? item.dok : nil,
                prompt: BilingualText(en: item.prompt.en, vi: item.prompt.vi),
                misconception: misconception
            )
        }
        self.init(
            topic: topic.id.uuidString.lowercased(),
            objective: BilingualText(en: lesson.objective.en, vi: lesson.objective.vi),
            vocab: lesson.vocab.filter { $0.tier == .core }.map { ReportIndex.Word(en: $0.term.en, vi: $0.term.vi) },
            items: items
        )
    }
}
