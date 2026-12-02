import Foundation

// SK-101: the three Scientist blocks of block.schema.json (dev 02/12, "Kết quả dev"):
// `read_passage` (in `lesson.learn`), `home_experiment` (`lesson.experiment`) and
// `open_response` (`lesson.open_response`). Nothing here is scored: the choices have no
// `correct`, and the child types, records or photographs nothing (PM D6, prd.md: under 13).

/// A choice with a picture and no right answer: Dừng lại nghĩ, Dự đoán, Quan sát
/// (`PictureChoice` in the schema).
public struct PictureChoice: Codable, Hashable, Sendable {
    public let key: Key
    public let label: Spoken
    public let image: ContentImage?

    public init(key: Key, label: Spoken, image: ContentImage? = nil) {
        self.key = key
        self.label = label
        self.image = image
    }
}

// MARK: - read_passage

/// Đọc (Scientist): 3–5 paragraphs read one page at a time, an optional Dừng lại nghĩ page
/// between two of them, then the lesson's `word_list` as the last page (designer D1, D2).
public struct ReadPassage: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    /// 1–6 in the schema (3–5 by `rules.json › scientist`), in reading order.
    public let paragraphs: [ReadParagraph]
    /// 0–1 per lesson, shown after paragraph `afterParagraph` (1-based).
    public let stopAndThink: StopAndThink?

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case paragraphs
        case stopAndThink = "stop_and_think"
    }

    public init(id: UUID, key: Key, version: Int, minAppVersion: String? = nil,
                paragraphs: [ReadParagraph], stopAndThink: StopAndThink? = nil) {
        self.id = id
        self.key = key
        self.version = version
        self.minAppVersion = minAppVersion
        self.paragraphs = paragraphs
        self.stopAndThink = stopAndThink
    }
}

/// One paragraph: its English text (bold words already taken out into `terms`), the Vietnamese
/// subtitle, a picture and an optional "Did you know?".
public struct ReadParagraph: Codable, Hashable, Sendable {
    public let key: Key
    public let text: Spoken
    /// The vocabulary words in `text.en`, by UTF-16 offset (`NSRange(location: start, length:)`).
    public let terms: [ReadTerm]
    public let image: ContentImage?
    public let fact: Spoken?

    enum CodingKeys: String, CodingKey {
        case key, text, terms, image, fact
    }

    public init(key: Key, text: Spoken, terms: [ReadTerm] = [], image: ContentImage? = nil, fact: Spoken? = nil) {
        self.key = key
        self.text = text
        self.terms = terms
        self.image = image
        self.fact = fact
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        key = try c.decode(Key.self, forKey: .key)
        text = try c.decode(Spoken.self, forKey: .text)
        terms = try c.decodeIfPresent([ReadTerm].self, forKey: .terms) ?? []
        image = try c.decodeIfPresent(ContentImage.self, forKey: .image)
        fact = try c.decodeIfPresent(Spoken.self, forKey: .fact)
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(key, forKey: .key)
        try c.encode(text, forKey: .text)
        if !terms.isEmpty { try c.encode(terms, forKey: .terms) }
        try c.encodeIfPresent(image, forKey: .image)
        try c.encodeIfPresent(fact, forKey: .fact)
    }

    /// The terms that fall inside `text.en` (a range outside it is dropped, never a crash),
    /// sorted by place, without overlaps.
    public var validTerms: [ReadTerm] {
        let length = text.en.utf16.count
        var kept: [ReadTerm] = []
        for term in terms.sorted(by: { $0.start < $1.start })
        where term.start >= 0 && term.length > 0 && term.start + term.length <= length {
            if let last = kept.last, term.start < last.start + last.length { continue }
            kept.append(term)
        }
        return kept
    }
}

/// A bold word of a paragraph: the vocab key it points at and where it is in `text.en`.
public struct ReadTerm: Codable, Hashable, Sendable {
    public let termKey: Key
    /// UTF-16 offset in `text.en`.
    public let start: Int
    /// UTF-16 length.
    public let length: Int

    enum CodingKeys: String, CodingKey {
        case termKey = "term_key"
        case start, length
    }

    public init(termKey: Key, start: Int, length: Int) {
        self.termKey = termKey
        self.start = start
        self.length = length
    }

    public var range: NSRange { NSRange(location: start, length: length) }
}

/// Dừng lại nghĩ: a quick choice between two paragraphs, not scored, not kept.
public struct StopAndThink: Codable, Hashable, Sendable {
    /// 1-based: the page comes after this paragraph (1 … paragraphs − 1).
    public let afterParagraph: Int
    public let question: Spoken
    /// 2–3.
    public let options: [PictureChoice]

    enum CodingKeys: String, CodingKey {
        case afterParagraph = "after_paragraph"
        case question, options
    }

    public init(afterParagraph: Int, question: Spoken, options: [PictureChoice]) {
        self.afterParagraph = afterParagraph
        self.question = question
        self.options = options
    }
}

// MARK: - home_experiment

/// Thí nghiệm tại nhà (`lesson.experiment`): Chuẩn bị → Dự đoán → Làm (one page per step) →
/// Quan sát → Giải thích. "Làm sau" skips it without losing anything.
public struct HomeExperiment: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    public let minutes: Int
    public let title: Spoken
    public let goal: Spoken
    public let safety: Spoken
    /// 1–6 (≤ 4 recommended), icons from the shared `material_id` library.
    public let materials: [ExperimentMaterial]
    public let predict: ChoicePrompt
    /// 3–6, in order.
    public let steps: [ExperimentStep]
    public let observe: ChoicePrompt
    public let explanation: Spoken

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case minutes, title, goal, safety, materials, predict, steps, observe, explanation
    }

    /// The block's `type` in a lesson file.
    public static let type = "home_experiment"
}

public struct ExperimentMaterial: Codable, Hashable, Sendable {
    public let key: Key
    /// Id in `rules.json › scientist.authoring.home_experiment.material_ids` (icon library).
    public let materialId: String
    public let label: Spoken

    enum CodingKeys: String, CodingKey {
        case key
        case materialId = "material_id"
        case label
    }
}

public struct ExperimentStep: Codable, Hashable, Sendable {
    public let key: Key
    public let text: Spoken
    /// What the grown-up does in this step, if anything.
    public let adult: Spoken?
    public let image: ContentImage?
}

/// A question with 2–3 picture choices and no right answer (Dự đoán, Quan sát).
public struct ChoicePrompt: Codable, Hashable, Sendable {
    public let question: Spoken
    public let options: [PictureChoice]
}

// MARK: - open_response

/// Câu hỏi mở (`lesson.open_response`), shown after the 6 quiz questions: the child thinks (or
/// says the answer to a grown-up), opens the model answer and marks the ideas they thought of.
/// No text box, nothing recorded or sent; not in the stars.
public struct OpenResponse: ContentBlock, Codable, Hashable {
    public let id: UUID
    public let key: Key
    public let version: Int
    public let minAppVersion: String?
    /// Always 3.
    public let dok: Int
    public let prompt: Spoken
    public let image: ContentImage?
    /// Gợi ý nghĩ, 1–3.
    public let hints: [Spoken]
    public let sampleAnswer: Spoken
    /// 2–3 ideas of the model answer the child may mark.
    public let points: [OpenPoint]

    enum CodingKeys: String, CodingKey {
        case id, key, version
        case minAppVersion = "min_app_version"
        case dok, prompt, image, hints
        case sampleAnswer = "sample_answer"
        case points
    }

    public static let type = "open_response"
}

public struct OpenPoint: Codable, Hashable, Sendable {
    public let key: Key
    public let text: Spoken
}

// MARK: - Lesson keys

/// Decodes `lesson.experiment` / `lesson.open_response` loosely (SK-009 decision 2): a block of
/// another type or a shape this build cannot read is left out (and listed in `skipped`), never a
/// lesson that fails to open.
enum OptionalBlock {
    private enum TypeKey: String, CodingKey { case type, id }

    static func decode<T: Decodable, K: CodingKey>(
        _ type: T.Type, expecting typeName: String, in c: KeyedDecodingContainer<K>, forKey key: K,
        path: String, skipped: inout [SkippedContent]
    ) -> T? {
        guard c.contains(key), (try? c.decodeNil(forKey: key)) == false else { return nil }
        let header = try? c.nestedContainer(keyedBy: TypeKey.self, forKey: key)
        let found = (try? header?.decodeIfPresent(String.self, forKey: .type)) ?? nil
        let id = (try? header?.decodeIfPresent(UUID.self, forKey: .id)) ?? nil
        if found == typeName, let block = try? c.decode(T.self, forKey: key) { return block }
        skipped.append(SkippedContent(path: path, kind: .block(type: found ?? typeName), id: id))
        return nil
    }
}
