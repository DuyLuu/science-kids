import ContentModel
import Foundation
import Sync

/// The parent report of one child as the screen shows it (SK-185 B4): the server's numbers and
/// ids (`ParentReport`) with the syllabus (names, topics, strands) and `report-index.json` (goal,
/// words, kind of question, misconception) laid over them. Pure: no I/O, nothing kept on disk.
///
/// Rules written in the ticket ("Quyết định đã ghi", ios-dev):
/// - Average per day: the range's minutes over the days from `max(from, usage_since)` to `to`
///   (days before `usage_since` are not known; the server sends no average, decision 22); `nil`
///   when no minute was ever counted.
/// - The objective is shown to the parent with the person changed (strings file mục 7): VI
///   "Em …" → "Con …", EN "I can …" → "Your child can …", "I know …" → "Your child knows …"; any
///   other start hides the sentence (`parentObjective`).
/// - Compared with the range before: minutes within 5 min or 10 % of the earlier figure are "the
///   same"; counts must be equal. Minutes are `unknown` when the range before is not wholly
///   counted (`usage_since` after its first day, or none).
/// - "Nên ôn cùng con": items whose last answer had 0 points, a misconception first, the most
///   recent first, at most 3, one per misconception; an item the index does not know is skipped.
/// - "Cách con trả lời": per DOK 1 / 2 / 3 from the index, answers right the first time over
///   answers; a kind without answers is left out (Explorer has no DOK 3).
/// - New words: the core words of the lessons first finished in the range, once each.
/// - A lesson the index does not have (an older bundle) shows its syllabus name only; one the
///   syllabus does not have either (a newer pack) has no name and is grouped under no topic.
public struct ParentReportSummary: Hashable, Sendable {
    public enum Trend: Hashable, Sendable {
        case more
        case less
        case same
        /// Not comparable (the minutes of the range before are not all known).
        case unknown
    }

    public struct Overview: Hashable, Sendable {
        public let screenMinutes: Int
        /// Rounded; `nil` when no minute was counted on or before the last day.
        public let averageScreenMinutes: Int?
        public let lessonMinutes: Int
        public let lessonAttempts: Int
        public let distinctLessons: Int
        /// Days with at least one finished lesson.
        public let activeDays: Int
        public let streakDays: Int
        public let studiedToday: Bool
    }

    /// One column of the chart.
    public struct Bar: Hashable, Sendable {
        public let date: String
        public let screenMinutes: Int
        public let lessonMinutes: Int
        /// `false` before `usage_since` (or when nothing was ever counted): drawn as "no figure",
        /// not as 0 minutes.
        public let hasData: Bool
    }

    public struct Comparison: Hashable, Sendable {
        public let screenTime: Trend
        public let activeDays: Trend
        public let distinctLessons: Trend
    }

    /// A topic as the syllabus names it.
    public struct TopicRef: Hashable, Sendable {
        public let key: String
        public let title: Syllabus.Title
        public let strand: Topic.Strand
        public let ageGroup: Topic.AgeGroup
        /// Written lessons of the topic (those with an id in the syllabus).
        public let lessonCount: Int
    }

    public struct LessonLine: Hashable, Sendable, Identifiable {
        public var id: UUID { lessonId }
        public let lessonId: UUID
        /// From the syllabus; `nil` for a lesson it does not list.
        public let title: Syllabus.Title?
        public let topic: TopicRef?
        public let stars: Int
        public let attemptsInRange: Int
        public let lastCompletedAt: String?
        /// First finished in the range ("new" this time).
        public let isNew: Bool
        /// "Con đã có thể…" (from the index).
        public let objective: BilingualText?
        /// The index knows the lesson.
        public let isIndexed: Bool
    }

    public struct TopicGroup: Hashable, Sendable {
        /// `nil` for lessons the syllabus does not list.
        public let topic: TopicRef?
        public let lessonIds: [UUID]
    }

    public struct ReviewPoint: Hashable, Sendable {
        public enum Kind: Hashable, Sendable {
            /// "Ý con còn nhầm → ý đúng".
            case misconception(wrong: BilingualText, right: BilingualText)
            /// No misconception in the index: the question itself.
            case question(BilingualText)
        }

        public let lessonId: UUID
        public let itemId: String
        public let kind: Kind
    }

    /// DOK 1 / 2 / 3 as the parent reads them.
    public enum AnswerKind: Int, Hashable, Sendable, CaseIterable {
        case recall = 1
        case understand = 2
        case reason = 3
    }

    public struct AnswerStyle: Hashable, Sendable {
        public let kind: AnswerKind
        public let answered: Int
        public let firstTryCorrect: Int
        /// 0…1.
        public var share: Double { answered > 0 ? Double(firstTryCorrect) / Double(answered) : 0 }
        /// Whole percent, rounded.
        public var percent: Int { Int((share * 100).rounded()) }
    }

    public let range: ReportRange
    public let today: String
    public let from: String
    public let to: String
    public let usageSince: String?
    public let overview: Overview
    public let chart: [Bar]
    public let comparison: Comparison
    public let lessons: [LessonLine]
    public let topics: [TopicGroup]
    public let newWords: [ReportIndex.Word]
    public let review: [ReviewPoint]
    public let answerStyles: [AnswerStyle]
    /// Minutes of the range before, `nil` when they are not all known (`usage_since` after its
    /// first day, or none): then minutes are not compared.
    public let previousScreenMinutes: Int?
    public let previousDistinctLessons: Int
    /// Quiz items answered in the range, and whether every last answer got its point (the
    /// "Nên ôn" block then says the recent questions were right the first time).
    public let answeredItemCount: Int
    public let allLastAnswersRight: Bool

    /// Nothing in the range: no lesson finished, no minute counted (the empty state).
    public var isEmpty: Bool { lessons.isEmpty && overview.screenMinutes == 0 }
    /// Some days of the range have no figure (before `usage_since`, or never counted): the chart
    /// says "chưa có số phút trước ngày …".
    public var hasDaysWithoutUsage: Bool { chart.contains { !$0.hasData } }
    /// No day of the range has a figure (no usage yet, or only after the range).
    public var hasNoUsage: Bool { !chart.contains(where: \.hasData) }
    /// Day with the most minutes (the first of equal days), for the chart's one VoiceOver line.
    public var busiestDay: Bar? {
        chart.filter(\.hasData).reduce(nil) { best, bar in
            guard bar.screenMinutes > 0 else { return best }
            return (best?.screenMinutes ?? -1) < bar.screenMinutes ? bar : best
        }
    }

    public static let reviewLimit = 3
    /// Minutes within this many, or within `sameShare` of the earlier figure, are "the same".
    public static let sameMinutes = 5
    public static let sameShare = 0.10

    public init(report: ParentReport, syllabus: Syllabus?, index: ReportIndex?) {
        let catalog = Catalog(syllabus)
        let index = index ?? .empty
        range = report.range
        today = report.today
        from = report.from
        to = report.to
        usageSince = report.usageSince

        let since = report.usageSince
        let bars = report.days.map { day in
            Bar(
                date: day.date, screenMinutes: day.screenMinutes, lessonMinutes: min(day.lessonMinutes, day.screenMinutes),
                hasData: since.map { day.date >= $0 } ?? false
            )
        }
        chart = bars
        let counted = bars.filter(\.hasData).count
        overview = Overview(
            screenMinutes: report.totals.screenMinutes,
            averageScreenMinutes: counted > 0 ? Int((Double(report.totals.screenMinutes) / Double(counted)).rounded()) : nil,
            lessonMinutes: min(report.totals.lessonMinutes, report.totals.screenMinutes),
            lessonAttempts: report.totals.lessonAttempts,
            distinctLessons: report.totals.distinctLessons,
            activeDays: report.totals.activeDays,
            streakDays: report.streak?.studiedDays ?? 0,
            studiedToday: report.streak?.studiedToday ?? false
        )

        let previousCounted: Bool = {
            guard let since, let earlier = report.previous.from else { return false }
            return since <= earlier
        }()
        previousScreenMinutes = previousCounted ? report.previous.screenMinutes : nil
        previousDistinctLessons = report.previous.distinctLessons
        answeredItemCount = report.items.count
        allLastAnswersRight = !report.items.isEmpty && !report.items.contains { $0.lastPoints == 0 }
        comparison = Comparison(
            screenTime: previousCounted ? Self.minutesTrend(report.totals.screenMinutes, report.previous.screenMinutes) : .unknown,
            activeDays: Self.countTrend(report.totals.activeDays, report.previous.activeDays),
            distinctLessons: Self.countTrend(report.totals.distinctLessons, report.previous.distinctLessons)
        )

        let lines = report.lessons.map { lesson -> LessonLine in
            let place = catalog.lessons[lesson.lessonId]
            let indexed = index.lesson(lesson.lessonId)
            return LessonLine(
                lessonId: lesson.lessonId, title: place?.title, topic: place?.topic, stars: lesson.stars,
                attemptsInRange: lesson.attemptsInRange, lastCompletedAt: lesson.lastCompletedAt,
                isNew: lesson.firstCompletedInRange, objective: indexed?.objective, isIndexed: indexed != nil
            )
        }
        lessons = lines
        topics = Self.groups(lines)
        newWords = Self.words(lines, index: index)
        review = Self.review(report.items, index: index)
        answerStyles = Self.answerStyles(report.items, index: index)
    }

    // MARK: Pieces

    /// The lesson's objective as the parent reads it, in `language` (`"vi"` or `"en"`): the child's
    /// "Em …" / "I can …" / "I know …" turned to "Con …" / "Your child can …" / "Your child
    /// knows …"; `nil` for a sentence that starts otherwise (it is then not shown, never guessed).
    public static func parentObjective(_ text: BilingualText, language: String) -> String? {
        if language.hasPrefix("vi") {
            let sentence = text.vi.trimmingCharacters(in: .whitespacesAndNewlines)
            guard sentence.hasPrefix("Em ") else { return nil }
            return "Con " + sentence.dropFirst(3)
        }
        let sentence = text.en.trimmingCharacters(in: .whitespacesAndNewlines)
        if sentence.hasPrefix("I can ") { return "Your child can " + sentence.dropFirst(6) }
        if sentence.hasPrefix("I know ") { return "Your child knows " + sentence.dropFirst(7) }
        return nil
    }

    static func minutesTrend(_ now: Int, _ before: Int) -> Trend {
        let margin = max(Double(sameMinutes), Double(before) * sameShare)
        if abs(Double(now - before)) <= margin { return .same }
        return now > before ? .more : .less
    }

    static func countTrend(_ now: Int, _ before: Int) -> Trend {
        now == before ? .same : (now > before ? .more : .less)
    }

    /// Lessons grouped by topic, topics in the order their latest lesson comes.
    static func groups(_ lines: [LessonLine]) -> [TopicGroup] {
        var order: [String?] = []
        var members: [String?: [UUID]] = [:]
        var refs: [String: TopicRef] = [:]
        for line in lines {
            let key = line.topic?.key
            if members[key] == nil { order.append(key) }
            members[key, default: []].append(line.lessonId)
            if let topic = line.topic { refs[topic.key] = topic }
        }
        return order.map { key in TopicGroup(topic: key.flatMap { refs[$0] }, lessonIds: members[key] ?? []) }
    }

    static func words(_ lines: [LessonLine], index: ReportIndex) -> [ReportIndex.Word] {
        var seen: Set<String> = []
        var list: [ReportIndex.Word] = []
        for line in lines where line.isNew {
            for word in index.lesson(line.lessonId)?.vocab ?? [] {
                let key = word.en.trimmingCharacters(in: .whitespaces).lowercased()
                guard !key.isEmpty, seen.insert(key).inserted else { continue }
                list.append(word)
            }
        }
        return list
    }

    static func review(_ items: [ParentReport.Item], index: ReportIndex) -> [ReviewPoint] {
        var candidates: [(point: ReviewPoint, misconception: Bool, at: String)] = []
        var seenItems: Set<String> = []
        for item in items where item.lastPoints == 0 {
            guard seenItems.insert(item.itemId).inserted,
                  let entry = index.lesson(item.lessonId)?.items[item.itemId] else { continue }
            if let misconception = entry.misconception {
                candidates.append((ReviewPoint(lessonId: item.lessonId, itemId: item.itemId, kind: .misconception(wrong: misconception.wrong, right: misconception.right)), true, item.lastAnsweredAt ?? ""))
            } else if let prompt = entry.prompt {
                candidates.append((ReviewPoint(lessonId: item.lessonId, itemId: item.itemId, kind: .question(prompt)), false, item.lastAnsweredAt ?? ""))
            }
        }
        candidates.sort { a, b in
            if a.misconception != b.misconception { return a.misconception }
            if a.at != b.at { return a.at > b.at }
            return a.point.itemId < b.point.itemId
        }
        var picked: [ReviewPoint] = []
        var seenWrong: Set<String> = []
        for candidate in candidates {
            if case .misconception(let wrong, _) = candidate.point.kind {
                guard seenWrong.insert(wrong.en.lowercased()).inserted else { continue }
            }
            picked.append(candidate.point)
            if picked.count == reviewLimit { break }
        }
        return picked
    }

    static func answerStyles(_ items: [ParentReport.Item], index: ReportIndex) -> [AnswerStyle] {
        var answered: [Int: Int] = [:]
        var right: [Int: Int] = [:]
        for item in items {
            guard let dok = index.lesson(item.lessonId)?.items[item.itemId]?.dok else { continue }
            answered[dok, default: 0] += max(item.answered, 0)
            right[dok, default: 0] += min(max(item.firstTryCorrect, 0), max(item.answered, 0))
        }
        return AnswerKind.allCases.compactMap { kind in
            guard let count = answered[kind.rawValue], count > 0 else { return nil }
            return AnswerStyle(kind: kind, answered: count, firstTryCorrect: right[kind.rawValue] ?? 0)
        }
    }

    /// Lesson id → its name and topic in the syllabus.
    struct Catalog {
        struct Place {
            let title: Syllabus.Title
            let topic: TopicRef
        }

        var lessons: [UUID: Place] = [:]

        init(_ syllabus: Syllabus?) {
            for group in syllabus?.groups ?? [] {
                for topic in group.topics {
                    let ref = TopicRef(
                        key: topic.key, title: topic.title, strand: topic.strand, ageGroup: group.ageGroup,
                        lessonCount: topic.lessons.filter { $0.lessonId != nil }.count
                    )
                    for lesson in topic.lessons {
                        guard let id = lesson.lessonId, lessons[id] == nil else { continue }
                        lessons[id] = Place(title: lesson.title, topic: ref)
                    }
                }
            }
        }
    }
}
