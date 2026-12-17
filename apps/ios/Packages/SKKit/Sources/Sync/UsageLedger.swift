import Foundation

// SK-185 (B1, B2): the usage totals of this install, per child and local date, and the RPC
// `submit_usage` (contract in the ticket, A4). Each row sent is the running total of this install
// (`install_id`) for that child and day; the server keeps `GREATEST(old, new)`, so sending again,
// twice or out of order never counts twice.

/// `sync/usage.json`: running totals per (device child id, local date), with what the server has
/// confirmed. Kept `retentionDays` (35) days; removed with the sync state (sign-out, deletion,
/// `account_not_found`, another account signing in).
public struct UsageLedger: Codable, Hashable, Sendable {
    public struct Day: Codable, Hashable, Sendable {
        /// Seconds in the foreground (fractions kept so nothing is lost to rounding).
        public var seconds: Double
        /// The part of `seconds` in a lesson.
        public var lessonSeconds: Double
        /// What the server confirmed (`stored` or `unchanged`): sent again only when it grew.
        public var sentSeconds: Int
        public var sentLessonSeconds: Int

        public init(seconds: Double = 0, lessonSeconds: Double = 0, sentSeconds: Int = 0, sentLessonSeconds: Int = 0) {
            self.seconds = seconds
            self.lessonSeconds = lessonSeconds
            self.sentSeconds = sentSeconds
            self.sentLessonSeconds = sentLessonSeconds
        }

        /// Whole seconds as sent: at most a day, the lesson part at most the total.
        public var totalToSend: Int { min(Int(seconds.rounded(.down)), UsageLedger.maxSecondsPerDay) }
        public var lessonToSend: Int { min(Int(lessonSeconds.rounded(.down)), totalToSend) }
        public var isPending: Bool { totalToSend > sentSeconds || lessonToSend > sentLessonSeconds }

        enum CodingKeys: String, CodingKey {
            case seconds
            case lessonSeconds = "lesson_seconds"
            case sentSeconds = "sent_seconds"
            case sentLessonSeconds = "sent_lesson_seconds"
        }
    }

    /// A day waiting for the server.
    public struct Pending: Hashable, Sendable {
        public let childId: UUID
        public let localDate: String
        public let seconds: Int
        public let lessonSeconds: Int
    }

    public static let maxSecondsPerDay = 86_400
    /// Days kept on the device (the server takes `local_date` ≥ today − 35).
    public static let retentionDays = 35
    /// Rows per `submit_usage` call (A4: 1…62).
    public static let batchSize = 62

    /// Device child id (lower case) → local date → day.
    public var children: [String: [String: Day]]

    public init(children: [String: [String: Day]] = [:]) {
        self.children = children
    }

    public var isEmpty: Bool { children.values.allSatisfy(\.isEmpty) }

    public func day(childId: UUID, date: String) -> Day? {
        children[Self.key(childId)]?[date]
    }

    /// Adds counted seconds (the tracker's entries).
    public mutating func add(_ entry: UsageEntry) {
        guard entry.seconds > 0 || entry.lessonSeconds > 0 else { return }
        let key = Self.key(entry.childId)
        var day = children[key]?[entry.localDate] ?? Day()
        day.seconds = min(day.seconds + max(entry.seconds, 0), Double(Self.maxSecondsPerDay))
        day.lessonSeconds = min(day.lessonSeconds + max(entry.lessonSeconds, 0), day.seconds)
        children[key, default: [:]][entry.localDate] = day
    }

    /// Days whose totals grew past what the server confirmed, oldest first.
    public func pending() -> [Pending] {
        var list: [Pending] = []
        for (key, days) in children {
            guard let childId = UUID(uuidString: key) else { continue }
            for (date, day) in days where day.isPending {
                list.append(Pending(childId: childId, localDate: date, seconds: day.totalToSend, lessonSeconds: day.lessonToSend))
            }
        }
        return list.sorted { ($0.localDate, $0.childId.uuidString) < ($1.localDate, $1.childId.uuidString) }
    }

    /// The server holds at least these totals for the day.
    public mutating func confirm(childId: UUID, date: String, seconds: Int, lessonSeconds: Int) {
        let key = Self.key(childId)
        guard var day = children[key]?[date] else { return }
        day.sentSeconds = max(day.sentSeconds, seconds)
        day.sentLessonSeconds = max(day.sentLessonSeconds, lessonSeconds)
        children[key]?[date] = day
    }

    /// Drops one day (the server will never take it: `date_out_of_range`).
    public mutating func removeDay(childId: UUID, date: String) {
        children[Self.key(childId)]?[date] = nil
        if children[Self.key(childId)]?.isEmpty == true { children[Self.key(childId)] = nil }
    }

    /// Drops a child (the profile left the device).
    public mutating func remove(childId: UUID) {
        children[Self.key(childId)] = nil
    }

    /// Drops days before `retentionDays` + 1 days before `now` (UTC date: a day of margin for any
    /// time zone). Returns whether anything went.
    @discardableResult
    public mutating func prune(now: Date) -> Bool {
        let cutoff = UsageTracker.localDate(now.addingTimeInterval(-Double(Self.retentionDays + 1) * 86_400), timeZone: "UTC")
        var changed = false
        for (key, days) in children {
            let kept = days.filter { $0.key >= cutoff }
            if kept.count != days.count {
                changed = true
                children[key] = kept.isEmpty ? nil : kept
            }
        }
        return changed
    }

    static func key(_ id: UUID) -> String { id.uuidString.lowercased() }
}

// MARK: - submit_usage

/// One row of `submit_usage(p_usage)`: the running total of this install for a child and day.
public struct UsagePayload: Codable, Hashable, Sendable {
    public var childId: UUID
    public var localDate: String
    public var installId: UUID
    public var secondsTotal: Int
    public var secondsLesson: Int

    public init(childId: UUID, localDate: String, installId: UUID, secondsTotal: Int, secondsLesson: Int) {
        self.childId = childId
        self.localDate = localDate
        self.installId = installId
        self.secondsTotal = secondsTotal
        self.secondsLesson = secondsLesson
    }

    enum CodingKeys: String, CodingKey {
        case childId = "child_id"
        case localDate = "local_date"
        case installId = "install_id"
        case secondsTotal = "seconds_total"
        case secondsLesson = "seconds_lesson"
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(childId.uuidString.lowercased(), forKey: .childId)
        try c.encode(localDate, forKey: .localDate)
        try c.encode(installId.uuidString.lowercased(), forKey: .installId)
        try c.encode(secondsTotal, forKey: .secondsTotal)
        try c.encode(secondsLesson, forKey: .secondsLesson)
    }
}

/// `data` of `submit_usage`: `{results: [{index, status, error_code?}]}`.
public struct UsageSubmitResult: Decodable, Hashable, Sendable {
    public struct Item: Decodable, Hashable, Sendable {
        public enum Status: Hashable, Sendable {
            /// A new row, or a total that grew.
            case stored
            /// The server already had as much (sent again, or an older total).
            case unchanged
            /// Not stored: `error_code` says why (`child_not_found`, `invalid_item`, `date_out_of_range`).
            case rejected
            /// A status this app does not know (kept for the log; the row is sent again later).
            case other(String)

            init(_ raw: String) {
                switch raw {
                case "stored": self = .stored
                case "unchanged": self = .unchanged
                case "rejected": self = .rejected
                default: self = .other(raw)
                }
            }
        }

        public let index: Int
        public let status: Status
        public let errorCode: String?

        public init(index: Int, status: Status, errorCode: String? = nil) {
            self.index = index
            self.status = status
            self.errorCode = errorCode
        }

        enum CodingKeys: String, CodingKey {
            case index, status
            case errorCode = "error_code"
        }

        public init(from decoder: any Decoder) throws {
            let c = try decoder.container(keyedBy: CodingKeys.self)
            index = try c.decode(Int.self, forKey: .index)
            status = Status(try c.decode(String.self, forKey: .status))
            errorCode = try c.decodeIfPresent(String.self, forKey: .errorCode)
        }
    }

    public let results: [Item]

    public init(results: [Item]) {
        self.results = results
    }
}
