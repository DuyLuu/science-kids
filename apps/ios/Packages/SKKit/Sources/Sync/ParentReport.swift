import Foundation

// SK-185 (A5): `get_parent_report(p_child_id, p_range)`. The server sends numbers and ids only
// (it has no catalogue of lessons, B8.0); the app lays the syllabus and `report-index.json` over
// them (`Reports.ParentReportSummary`). Decoded loosely: a key missing in a server older or newer
// than the contract gets an empty value rather than failing the whole report.

/// `p_range`: the last 7 or 30 days up to today in the child's time zone (rolling, decision 9).
public enum ReportRange: String, Codable, Hashable, Sendable, CaseIterable {
    case week = "7d"
    case month = "30d"

    /// Days in the range (and in the range before it).
    public var days: Int {
        switch self {
        case .week: 7
        case .month: 30
        }
    }
}

/// `data` of `get_parent_report`.
public struct ParentReport: Decodable, Hashable, Sendable {
    /// `app_config.parent_report_gate` when the report was read: `open` or `premium`.
    public let gate: String
    public let child: ServerChildProfile?
    public let range: ReportRange
    /// `YYYY-MM-DD` in the child's time zone.
    public let today: String
    public let from: String
    public let to: String
    /// Every day from `from` to `to`, oldest first (empty days with 0).
    public let days: [Day]
    public let totals: Totals
    public let previous: Previous
    public let streak: Streak?
    /// Lessons with a finished attempt in the range, last finished first (≤ 100).
    public let lessons: [Lesson]
    /// Quiz items answered in the range's finished attempts (≤ 400).
    public let items: [Item]
    /// The earliest day with a usage row of the child; `nil` when there is none (minutes before
    /// it are not known, not 0).
    public let usageSince: String?

    public init(
        gate: String = "open", child: ServerChildProfile? = nil, range: ReportRange, today: String, from: String, to: String,
        days: [Day], totals: Totals, previous: Previous, streak: Streak? = nil, lessons: [Lesson] = [], items: [Item] = [],
        usageSince: String? = nil
    ) {
        self.gate = gate
        self.child = child
        self.range = range
        self.today = today
        self.from = from
        self.to = to
        self.days = days
        self.totals = totals
        self.previous = previous
        self.streak = streak
        self.lessons = lessons
        self.items = items
        self.usageSince = usageSince
    }

    enum CodingKeys: String, CodingKey {
        case gate, child, range, today, from, to, days, totals, previous, streak, lessons, items
        case usageSince = "usage_since"
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        gate = try c.decodeIfPresent(String.self, forKey: .gate) ?? "open"
        child = try? c.decodeIfPresent(ServerChildProfile.self, forKey: .child)
        range = (try? c.decodeIfPresent(ReportRange.self, forKey: .range)) ?? .week
        today = try c.decode(String.self, forKey: .today)
        from = try c.decode(String.self, forKey: .from)
        to = try c.decode(String.self, forKey: .to)
        days = try c.decodeIfPresent([Day].self, forKey: .days) ?? []
        totals = try c.decodeIfPresent(Totals.self, forKey: .totals) ?? Totals()
        previous = try c.decodeIfPresent(Previous.self, forKey: .previous) ?? Previous()
        streak = try? c.decodeIfPresent(Streak.self, forKey: .streak)
        lessons = try c.decodeIfPresent([Lesson].self, forKey: .lessons) ?? []
        items = try c.decodeIfPresent([Item].self, forKey: .items) ?? []
        usageSince = try c.decodeIfPresent(String.self, forKey: .usageSince)
    }

    public struct Day: Codable, Hashable, Sendable {
        public let date: String
        /// ceil(seconds of every install / 60), at most 1440.
        public let screenMinutes: Int
        /// ceil(lesson seconds / 60), never above `screenMinutes`.
        public let lessonMinutes: Int
        public let lessonAttempts: Int

        public init(date: String, screenMinutes: Int, lessonMinutes: Int, lessonAttempts: Int) {
            self.date = date
            self.screenMinutes = screenMinutes
            self.lessonMinutes = lessonMinutes
            self.lessonAttempts = lessonAttempts
        }

        enum CodingKeys: String, CodingKey {
            case date
            case screenMinutes = "screen_minutes"
            case lessonMinutes = "lesson_minutes"
            case lessonAttempts = "lesson_attempts"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            date = try c.decode(String.self, forKey: .date)
            screenMinutes = try c.decodeIfPresent(Int.self, forKey: .screenMinutes) ?? 0
            lessonMinutes = try c.decodeIfPresent(Int.self, forKey: .lessonMinutes) ?? 0
            lessonAttempts = try c.decodeIfPresent(Int.self, forKey: .lessonAttempts) ?? 0
        }
    }

    public struct Totals: Codable, Hashable, Sendable {
        public let screenMinutes: Int
        public let lessonMinutes: Int
        public let lessonAttempts: Int
        public let distinctLessons: Int
        /// Days with at least one finished lesson.
        public let activeDays: Int
        public let quizAnswers: Int
        public let quizFirstTryCorrect: Int

        public init(
            screenMinutes: Int = 0, lessonMinutes: Int = 0, lessonAttempts: Int = 0, distinctLessons: Int = 0,
            activeDays: Int = 0, quizAnswers: Int = 0, quizFirstTryCorrect: Int = 0
        ) {
            self.screenMinutes = screenMinutes
            self.lessonMinutes = lessonMinutes
            self.lessonAttempts = lessonAttempts
            self.distinctLessons = distinctLessons
            self.activeDays = activeDays
            self.quizAnswers = quizAnswers
            self.quizFirstTryCorrect = quizFirstTryCorrect
        }

        enum CodingKeys: String, CodingKey {
            case screenMinutes = "screen_minutes"
            case lessonMinutes = "lesson_minutes"
            case lessonAttempts = "lesson_attempts"
            case distinctLessons = "distinct_lessons"
            case activeDays = "active_days"
            case quizAnswers = "quiz_answers"
            case quizFirstTryCorrect = "quiz_first_try_correct"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            screenMinutes = try c.decodeIfPresent(Int.self, forKey: .screenMinutes) ?? 0
            lessonMinutes = try c.decodeIfPresent(Int.self, forKey: .lessonMinutes) ?? 0
            lessonAttempts = try c.decodeIfPresent(Int.self, forKey: .lessonAttempts) ?? 0
            distinctLessons = try c.decodeIfPresent(Int.self, forKey: .distinctLessons) ?? 0
            activeDays = try c.decodeIfPresent(Int.self, forKey: .activeDays) ?? 0
            quizAnswers = try c.decodeIfPresent(Int.self, forKey: .quizAnswers) ?? 0
            quizFirstTryCorrect = try c.decodeIfPresent(Int.self, forKey: .quizFirstTryCorrect) ?? 0
        }
    }

    /// The range of the same length just before (for the neutral "more / less / the same").
    public struct Previous: Codable, Hashable, Sendable {
        public let from: String?
        public let to: String?
        public let screenMinutes: Int
        public let lessonAttempts: Int
        public let distinctLessons: Int
        public let activeDays: Int
        public let quizAnswers: Int
        public let quizFirstTryCorrect: Int

        public init(
            from: String? = nil, to: String? = nil, screenMinutes: Int = 0, lessonAttempts: Int = 0, distinctLessons: Int = 0,
            activeDays: Int = 0, quizAnswers: Int = 0, quizFirstTryCorrect: Int = 0
        ) {
            self.from = from
            self.to = to
            self.screenMinutes = screenMinutes
            self.lessonAttempts = lessonAttempts
            self.distinctLessons = distinctLessons
            self.activeDays = activeDays
            self.quizAnswers = quizAnswers
            self.quizFirstTryCorrect = quizFirstTryCorrect
        }

        enum CodingKeys: String, CodingKey {
            case from, to
            case screenMinutes = "screen_minutes"
            case lessonAttempts = "lesson_attempts"
            case distinctLessons = "distinct_lessons"
            case activeDays = "active_days"
            case quizAnswers = "quiz_answers"
            case quizFirstTryCorrect = "quiz_first_try_correct"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            from = try c.decodeIfPresent(String.self, forKey: .from)
            to = try c.decodeIfPresent(String.self, forKey: .to)
            screenMinutes = try c.decodeIfPresent(Int.self, forKey: .screenMinutes) ?? 0
            lessonAttempts = try c.decodeIfPresent(Int.self, forKey: .lessonAttempts) ?? 0
            distinctLessons = try c.decodeIfPresent(Int.self, forKey: .distinctLessons) ?? 0
            activeDays = try c.decodeIfPresent(Int.self, forKey: .activeDays) ?? 0
            quizAnswers = try c.decodeIfPresent(Int.self, forKey: .quizAnswers) ?? 0
            quizFirstTryCorrect = try c.decodeIfPresent(Int.self, forKey: .quizFirstTryCorrect) ?? 0
        }
    }

    /// As `get_home`'s streak (`compute_streak` + `studied_today`).
    public struct Streak: Codable, Hashable, Sendable {
        public let studiedDays: Int
        public let studiedToday: Bool

        public init(studiedDays: Int, studiedToday: Bool) {
            self.studiedDays = studiedDays
            self.studiedToday = studiedToday
        }

        enum CodingKeys: String, CodingKey {
            case studiedDays = "studied_days"
            case studiedToday = "studied_today"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            studiedDays = try c.decodeIfPresent(Int.self, forKey: .studiedDays) ?? 0
            studiedToday = try c.decodeIfPresent(Bool.self, forKey: .studiedToday) ?? false
        }
    }

    public struct Lesson: Codable, Hashable, Sendable {
        public let lessonId: UUID
        public let stars: Int
        public let bestScore: Int?
        public let attemptsInRange: Int
        public let lastCompletedAt: String?
        /// The lesson's first finished attempt ever falls in the range (its words are "new").
        public let firstCompletedInRange: Bool

        public init(lessonId: UUID, stars: Int, bestScore: Int? = nil, attemptsInRange: Int, lastCompletedAt: String?, firstCompletedInRange: Bool) {
            self.lessonId = lessonId
            self.stars = stars
            self.bestScore = bestScore
            self.attemptsInRange = attemptsInRange
            self.lastCompletedAt = lastCompletedAt
            self.firstCompletedInRange = firstCompletedInRange
        }

        enum CodingKeys: String, CodingKey {
            case stars
            case lessonId = "lesson_id"
            case bestScore = "best_score"
            case attemptsInRange = "attempts_in_range"
            case lastCompletedAt = "last_completed_at"
            case firstCompletedInRange = "first_completed_in_range"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            lessonId = try c.decode(UUID.self, forKey: .lessonId)
            stars = try c.decodeIfPresent(Int.self, forKey: .stars) ?? 0
            bestScore = try c.decodeIfPresent(Int.self, forKey: .bestScore)
            attemptsInRange = try c.decodeIfPresent(Int.self, forKey: .attemptsInRange) ?? 0
            lastCompletedAt = try c.decodeIfPresent(String.self, forKey: .lastCompletedAt)
            firstCompletedInRange = try c.decodeIfPresent(Bool.self, forKey: .firstCompletedInRange) ?? false
        }
    }

    /// A quiz item answered in the range. `answered` and `firstTryCorrect` are counts; a server
    /// that sends them as booleans reads as 1 / 0.
    public struct Item: Codable, Hashable, Sendable {
        public let itemId: String
        public let lessonId: UUID
        public let answered: Int
        public let firstTryCorrect: Int
        /// `points` of the last answer: 0 → the child did not get it right the first time.
        public let lastPoints: Int
        public let lastAnsweredAt: String?

        public init(itemId: String, lessonId: UUID, answered: Int, firstTryCorrect: Int, lastPoints: Int, lastAnsweredAt: String?) {
            self.itemId = itemId
            self.lessonId = lessonId
            self.answered = answered
            self.firstTryCorrect = firstTryCorrect
            self.lastPoints = lastPoints
            self.lastAnsweredAt = lastAnsweredAt
        }

        enum CodingKeys: String, CodingKey {
            case answered
            case itemId = "item_id"
            case lessonId = "lesson_id"
            case firstTryCorrect = "first_try_correct"
            case lastPoints = "last_points"
            case lastAnsweredAt = "last_answered_at"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            itemId = try c.decode(String.self, forKey: .itemId).lowercased()
            lessonId = try c.decode(UUID.self, forKey: .lessonId)
            answered = Self.count(c, .answered) ?? 1
            firstTryCorrect = Self.count(c, .firstTryCorrect) ?? 0
            lastPoints = try c.decodeIfPresent(Int.self, forKey: .lastPoints) ?? 0
            lastAnsweredAt = try c.decodeIfPresent(String.self, forKey: .lastAnsweredAt)
        }

        private static func count(_ c: KeyedDecodingContainer<CodingKeys>, _ key: CodingKeys) -> Int? {
            if let value = try? c.decodeIfPresent(Int.self, forKey: key) { return value }
            if let value = try? c.decodeIfPresent(Bool.self, forKey: key) { return value ? 1 : 0 }
            return nil
        }
    }
}
