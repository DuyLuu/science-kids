/// Scoring parameters (`rules` of the manifest; `default_rules` of the vectors).
///
/// Decodes from the same flat JSON object as `content/rules.json`; keys the engine does not use
/// yet (`rest_days_per_week`, `warmup`) are ignored.
public struct Rules: Hashable, Sendable, Decodable {
    /// Total tries per item, the first one included (D1). Default content value: 2.
    public var maxTries: Int
    /// `order_sequence` gets 1 point when try 1 has at least this many items in place (D2). `nil` = off.
    public var partialOrderMin: Int?
    /// Pass when `correct * den >= num * max` (D3).
    public var passThreshold: Fraction
    /// Calendar days between the first pass and a later pass for ⭐⭐⭐ (D4).
    public var masteryGapDays: Int
    /// How the baskets of `sort_into_groups` open (`play_mode` of the age group, SK-071 step 2).
    /// Missing: every basket at once.
    public var playMode: SortPlayMode
    /// How an `arrange_board` is played (`arrange_mode` of the age group, SK-080; Duy 29/11 sáng:
    /// flat, beside `max_tries`). Missing: `check_all`.
    public var arrangeMode: ArrangeMode
    /// The rules had no `arrange_mode` (a manifest built before SK-080): the app picks the age
    /// group's mode (Explorer: one place at a time, decision 11).
    public var arrangeModeMissing: Bool

    public init(maxTries: Int, partialOrderMin: Int?, passThreshold: Fraction, masteryGapDays: Int,
                playMode: SortPlayMode = .allAtOnce, arrangeMode: ArrangeMode = .checkAll, arrangeModeMissing: Bool = false) {
        self.maxTries = maxTries
        self.partialOrderMin = partialOrderMin
        self.passThreshold = passThreshold
        self.masteryGapDays = masteryGapDays
        self.playMode = playMode
        self.arrangeMode = arrangeMode
        self.arrangeModeMissing = arrangeModeMissing
    }

    enum CodingKeys: String, CodingKey {
        case maxTries = "max_tries"
        case partialOrderMin = "partial_order_min"
        case passThreshold = "pass_threshold"
        case masteryGapDays = "mastery_gap_days"
        case playMode = "play_mode"
        case arrangeMode = "arrange_mode"
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        maxTries = try c.decode(Int.self, forKey: .maxTries)
        partialOrderMin = try c.decodeIfPresent(Int.self, forKey: .partialOrderMin)
        passThreshold = try c.decode(Fraction.self, forKey: .passThreshold)
        masteryGapDays = try c.decode(Int.self, forKey: .masteryGapDays)
        playMode = SortPlayMode(rawValue: try c.decodeIfPresent(String.self, forKey: .playMode))
        let mode = try c.decodeIfPresent(String.self, forKey: .arrangeMode)
        arrangeMode = ArrangeMode(rawValue: mode)
        arrangeModeMissing = mode == nil
    }
}

/// `rules.play_mode` (SK-071 step 2, Duy 28/11; `rules.schema.json`: `one_group_at_a_time` |
/// `all_at_once`, the default). Every value but `one_group_at_a_time`, or no key, is "every
/// basket at once", so a new value never breaks an older app.
public enum SortPlayMode: String, Hashable, Sendable {
    /// Every basket open: lift a card, then pick its basket (cases 001–027).
    case allAtOnce = "all_at_once"
    /// One basket open at a time, in the block's order; a tap on a card puts it in the open
    /// basket (cases 028–034).
    case oneGroupAtATime = "one_group_at_a_time"

    public init(rawValue: String?) {
        self = rawValue == Self.oneGroupAtATime.rawValue ? .oneGroupAtATime : .allAtOnce
    }

    /// One of the two spellings exactly, else `nil` (a debug flag with a typo must not quietly
    /// play the other screen; SK-071 tester 29/11).
    public static func exactly(_ text: String) -> SortPlayMode? {
        [SortPlayMode.allAtOnce, .oneGroupAtATime].first { $0.rawValue == text }
    }
}

/// `rules.arrange_mode` (SK-080): how an `arrange_board` is played. Every value but
/// `one_slot_at_a_time`, or no key, is `check_all` (the vectors' default), so a new value never
/// breaks an older app.
public enum ArrangeMode: String, Hashable, Sendable {
    /// Discoverer, Scientist: place and swap freely, then check (cases 020–037).
    case checkAll = "check_all"
    /// Explorer: the places light one at a time; a tap on a card is the answer (cases 001–019).
    case oneSlotAtATime = "one_slot_at_a_time"

    public init(rawValue: String?) {
        self = rawValue == Self.oneSlotAtATime.rawValue ? .oneSlotAtATime : .checkAll
    }
}

/// A threshold written as a fraction `{num, den}` and compared with integers only (D3),
/// so Swift, Kotlin and SQL never differ by rounding.
public struct Fraction: Hashable, Sendable, Decodable {
    public var num: Int
    public var den: Int

    public init(num: Int, den: Int) {
        self.num = num
        self.den = den
    }

    /// `correct / max >= num / den`, as `correct * den >= num * max`.
    public func isReached(correct: Int, max: Int) -> Bool {
        correct * den >= num * max
    }
}

/// XP parameters of technical-plan B4.4 (`xp_per_correct`, `xp_lesson_complete`, `xp_game_complete`)
/// and SK-101's effort XP (`xp_open_response`, `xp_experiment`).
///
/// Separate from `Rules` because the vectors' `default_rules` do not carry XP keys yet
/// (SK-003 leaves XP out until B18 #13). Decodes from the same flat rules object.
public struct XPRules: Hashable, Sendable, Decodable {
    public var perCorrect: Int
    public var lessonComplete: Int
    public var gameComplete: Int
    /// SK-101 D6: fixed effort XP once the child opens the model answer of the open question
    /// (`xp_open_response`, Scientist only). Missing key: 0.
    public var openResponse: Int
    /// SK-101 Q2 (pm 02/12): fixed effort XP once the child reaches Giải thích of the home
    /// experiment (`xp_experiment`); "Làm sau" earns 0. Missing key: 0 (lesson-xp-014).
    public var experiment: Int

    public init(perCorrect: Int, lessonComplete: Int, gameComplete: Int, openResponse: Int = 0, experiment: Int = 0) {
        self.perCorrect = perCorrect
        self.lessonComplete = lessonComplete
        self.gameComplete = gameComplete
        self.openResponse = openResponse
        self.experiment = experiment
    }

    enum CodingKeys: String, CodingKey {
        case perCorrect = "xp_per_correct"
        case lessonComplete = "xp_lesson_complete"
        case gameComplete = "xp_game_complete"
        case openResponse = "xp_open_response"
        case experiment = "xp_experiment"
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        perCorrect = try c.decode(Int.self, forKey: .perCorrect)
        lessonComplete = try c.decode(Int.self, forKey: .lessonComplete)
        gameComplete = try c.decode(Int.self, forKey: .gameComplete)
        openResponse = try c.decodeIfPresent(Int.self, forKey: .openResponse) ?? 0
        experiment = try c.decodeIfPresent(Int.self, forKey: .experiment) ?? 0
    }
}
