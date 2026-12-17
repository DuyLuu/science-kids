import Foundation

// SK-185 (B1): how long the app is on screen for a child, per day in the child's time zone.
// Only totals per (child, local date): no session, no start or end time is kept anywhere
// (ticket decision 3).

/// Where the app is, as the usage count sees it.
public enum UsageActivity: Hashable, Sendable {
    /// Not the child's time: no profile in use (onboarding, Welcome), "Ai đang học?", the parent
    /// gate, Góc phụ huynh and every Account screen (ticket decision 4).
    case excluded
    /// The child's own screens outside a lesson (Home, Topic, Bộ thẻ, Từ vựng, Huy hiệu…).
    case app
    /// In the lesson player, warm-up to reward: counted in `seconds_lesson` too.
    case lesson
}

/// Seconds counted for one child on one local date (part of a day; added to the ledger).
public struct UsageEntry: Hashable, Sendable {
    public let childId: UUID
    /// `YYYY-MM-DD` in the child's time zone.
    public let localDate: String
    public var seconds: Double
    public var lessonSeconds: Double

    public init(childId: UUID, localDate: String, seconds: Double, lessonSeconds: Double) {
        self.childId = childId
        self.localDate = localDate
        self.seconds = seconds
        self.lessonSeconds = lessonSeconds
    }
}

/// Counts the seconds the app is in the foreground for the profile in use (SK-185 B1).
///
/// - Counts while a profile is set, the scene is active (`setForeground(true)`) and the activity
///   is not `.excluded`; `.lesson` time also counts as lesson time.
/// - Idle: with no touch for `idleLimit` (5 min) the count stops and only runs to the last touch +
///   `idleGrace` (1 min); the next touch starts it again. Time after a touch is held back until
///   the next event says whether it counts: a touch, a change of screen or the app leaving the
///   foreground within 5 min of the last touch count it all; a passive `flush()` only commits up
///   to the last touch + 1 min.
/// - Days are cut at midnight in the profile's time zone (the device's when the name is unknown),
///   not the device's.
/// - Committed seconds are buffered and handed to `sink` on a change of screen, profile or
///   foreground, on `flush()`, and at a touch at most once every `sinkInterval` (60 s), so a file
///   is not written on every touch.
/// - The clock is injected for the tests.
@MainActor
public final class UsageTracker {
    public static let idleLimit: TimeInterval = 5 * 60
    public static let idleGrace: TimeInterval = 60
    public static let sinkInterval: TimeInterval = 60

    /// The profile counted: its id and time zone (`child_profiles.timezone`).
    public struct Profile: Hashable, Sendable {
        public let childId: UUID
        public let timezone: String

        public init(childId: UUID, timezone: String) {
            self.childId = childId
            self.timezone = timezone
        }
    }

    public private(set) var profile: Profile?
    public private(set) var activity: UsageActivity = .excluded
    public private(set) var isForeground = false
    /// Receives the committed seconds (the app hands them to `SyncEngine.addUsage`).
    public var sink: (@MainActor ([UsageEntry]) -> Void)?

    /// Start of the time not counted yet while counting; `nil` when not counting.
    private var cursor: Date?
    private var lastTouch: Date?
    private var lastSink: Date?
    private var buffer: [String: UsageEntry] = [:]
    private let now: @Sendable () -> Date

    public init(now: @escaping @Sendable () -> Date = { Date() }) {
        self.now = now
    }

    /// Whether time counts right now.
    public var isCounting: Bool { profile != nil && isForeground && activity != .excluded }

    // MARK: Inputs

    /// The profile in use changed (or none: Welcome, sign-out).
    public func setProfile(_ profile: Profile?) {
        guard profile != self.profile else { return }
        change { self.profile = profile }
    }

    /// The screen changed between the child's screens, a lesson, and the grown-up screens.
    public func setActivity(_ activity: UsageActivity) {
        guard activity != self.activity else { return }
        change { self.activity = activity }
    }

    /// Both at once (one settle, one hand-off).
    public func update(profile: Profile?, activity: UsageActivity) {
        guard profile != self.profile || activity != self.activity else { return }
        change {
            self.profile = profile
            self.activity = activity
        }
    }

    /// The scene became active (`true`) or left it (inactive, background).
    public func setForeground(_ foreground: Bool) {
        guard foreground != isForeground else { return }
        change { self.isForeground = foreground }
    }

    /// A touch anywhere in the window.
    public func touch() {
        let t = now()
        settle(at: t, confirmed: true)
        if isCounting, cursor == nil { cursor = t }
        lastTouch = t
        if let lastSink, t.timeIntervalSince(lastSink) < Self.sinkInterval { return }
        handOff(at: t)
    }

    /// Commits what is sure (up to the last touch + 1 min when no touch came since) and hands it
    /// to `sink`. Before saving or sending.
    public func flush() {
        let t = now()
        settle(at: t, confirmed: false)
        handOff(at: t)
    }

    /// Forgets everything held, without handing it off (sign-out, the account's data removed).
    public func reset() {
        buffer = [:]
        cursor = isCounting ? now() : nil
        lastTouch = cursor
    }

    /// Drops what is held for `childId` (the profile left the device).
    public func drop(childId: UUID) {
        buffer = buffer.filter { $0.value.childId != childId }
    }

    // MARK: Counting

    private func change(_ apply: () -> Void) {
        let t = now()
        settle(at: t, confirmed: true)
        let wasCounting = isCounting
        apply()
        if isCounting {
            if !wasCounting {
                // Starting to count is the child's doing (back in the app, out of the grown-up
                // screens): it counts as a touch.
                cursor = t
                lastTouch = t
            }
        } else {
            cursor = nil
        }
        handOff(at: t)
    }

    /// Counts from `cursor` to the end allowed at `t` (see the type's notes), cut by local day,
    /// to the current profile and activity.
    private func settle(at t: Date, confirmed: Bool) {
        guard let start = cursor, let profile, isCounting else { return }
        let touched = lastTouch ?? start
        let idle = t.timeIntervalSince(touched) >= Self.idleLimit
        let end: Date
        if idle {
            end = touched.addingTimeInterval(Self.idleGrace)
        } else if confirmed {
            end = t
        } else {
            end = min(t, touched.addingTimeInterval(Self.idleGrace))
        }
        if end > start {
            add(from: start, to: end, profile: profile, lesson: activity == .lesson)
            cursor = end
        }
        // Past the idle limit nothing before `t` can count any more.
        if idle { cursor = t }
    }

    private func add(from start: Date, to end: Date, profile: Profile, lesson: Bool) {
        for (date, seconds) in Self.split(from: start, to: end, timeZone: profile.timezone) {
            let key = "\(profile.childId.uuidString.lowercased())|\(date)"
            var entry = buffer[key] ?? UsageEntry(childId: profile.childId, localDate: date, seconds: 0, lessonSeconds: 0)
            entry.seconds += seconds
            if lesson { entry.lessonSeconds += seconds }
            buffer[key] = entry
        }
    }

    private func handOff(at t: Date) {
        lastSink = t
        guard !buffer.isEmpty else { return }
        let entries = buffer.values.sorted { ($0.childId.uuidString, $0.localDate) < ($1.childId.uuidString, $1.localDate) }
        buffer = [:]
        sink?(entries)
    }

    // MARK: Days

    /// `[start, end)` cut at local midnights of `timeZone` (the device's when the name is
    /// unknown): each local date with its seconds, in order.
    public nonisolated static func split(from start: Date, to end: Date, timeZone: String) -> [(String, Double)] {
        guard end > start else { return [] }
        let calendar = calendar(timeZone)
        var parts: [(String, Double)] = []
        var from = start
        while from < end {
            let dayStart = calendar.startOfDay(for: from)
            let next = calendar.date(byAdding: .day, value: 1, to: dayStart) ?? end
            let to = min(end, next)
            parts.append((localDate(from, calendar: calendar), to.timeIntervalSince(from)))
            from = to > from ? to : end
        }
        return parts
    }

    /// The local date (`YYYY-MM-DD`) of `date` in `timeZone`.
    public nonisolated static func localDate(_ date: Date, timeZone: String) -> String {
        localDate(date, calendar: calendar(timeZone))
    }

    nonisolated static func calendar(_ timeZone: String) -> Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: timeZone) ?? .current
        return calendar
    }

    nonisolated static func localDate(_ date: Date, calendar: Calendar) -> String {
        let parts = calendar.dateComponents([.year, .month, .day], from: date)
        return String(format: "%04d-%02d-%02d", parts.year ?? 0, parts.month ?? 0, parts.day ?? 0)
    }
}
