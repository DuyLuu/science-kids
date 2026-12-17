#if DEBUG
import Foundation
import Sync

/// SK-185 (B6): `get_parent_report` of `FakeAccountServer`, worked out the way the contract says
/// (ticket A5) from the fake's attempts, its usage rows and a seed. Debug builds only.
///
/// Seed of `family@example.com` (relative to the child's today, so the UI tests always see it):
/// - Lan: minutes on 8 of the last 14 days (`usage_since` = today − 13, so 7 days compare their
///   minutes with the 7 before and 30 days do not); five lessons over the
///   last 20 days, one of them in a topic the bundle does not carry ("Why we breathe"), so the
///   report reads its text from `report-index.json`; wrong answers with and without a
///   misconception.
/// - Bin: nothing (the empty state).
/// Attempts and usage the app sends are added on top (usage: `GREATEST` per install, as the RPC).
struct FakeReportBuilder {
    struct Attempt {
        var lessonId: UUID
        var localDate: String
        var completedAt: String
        var stars: Int
        var score: Int
        /// item id (lower case) → points (1 right the first time, 0 not).
        var answers: [(String, Int)]
    }

    /// Lan, `b1a2c3d4-…a001` in the seed.
    static let lan = UUID(uuidString: "b1a2c3d4-0000-4000-8000-00000000a001")!

    // Real lessons of the syllabus (Discoverer): two bundled topics, one downloaded on demand.
    static let landAndWater = UUID(uuidString: "87429abc-33e3-403c-a228-4d4510da6e53")!
    static let continents = UUID(uuidString: "547449b6-09ca-4800-82fd-3c943a13c8ba")!
    static let longAgo = UUID(uuidString: "9a489ced-a28a-42dd-adb4-ad3eaf43d638")!
    static let whyWeBreathe = UUID(uuidString: "41512052-e9f3-4050-9660-f5b3e2c09f4c")!

    /// Minutes of Lan's seeded usage by days before today.
    static let seededMinutes: [Int: Int] = [0: 20, 1: 15, 3: 25, 4: 18, 6: 12, 9: 10, 12: 22, 13: 16]

    let timezone: String
    let now: Date

    var calendar: Calendar {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: timezone) ?? .current
        return calendar
    }

    func date(daysAgo: Int) -> String {
        let day = calendar.date(byAdding: .day, value: -daysAgo, to: now) ?? now
        return UsageTracker.localDate(day, timeZone: timezone)
    }

    func timestamp(daysAgo: Int, hour: Int) -> String {
        let start = calendar.startOfDay(for: calendar.date(byAdding: .day, value: -daysAgo, to: now) ?? now)
        return AttemptPayload.timestamp(start.addingTimeInterval(TimeInterval(hour * 3600)))
    }

    /// Lan's seeded attempts.
    func seededAttempts(for childId: UUID) -> [Attempt] {
        guard childId == Self.lan else { return [] }
        func attempt(_ lesson: UUID, _ daysAgo: Int, stars: Int, _ answers: [(String, Int)]) -> Attempt {
            Attempt(lessonId: lesson, localDate: date(daysAgo: daysAgo), completedAt: timestamp(daysAgo: daysAgo, hour: 17), stars: stars, score: stars * 2, answers: answers)
        }
        return [
            attempt(Self.continents, 20, stars: 2, [("9ede6140-e425-4c0d-a407-9cc789d9eec2", 1), ("ca5cbe59-83d8-4ec3-b96e-f1970789e99d", 0)]),
            attempt(Self.longAgo, 10, stars: 1, [("1b59bdbc-0e18-4a8f-8a85-eb9f4baa02d9", 0), ("c78bb220-e6d8-4e44-a7a2-8519c9132610", 0)]),
            attempt(Self.longAgo, 3, stars: 2, [
                ("1b59bdbc-0e18-4a8f-8a85-eb9f4baa02d9", 0), ("5263d37b-4c43-4e5f-8992-0c16b71cec66", 1),
                ("28c3c10f-53fd-49a5-9a61-78f36f5426ad", 1), ("c78bb220-e6d8-4e44-a7a2-8519c9132610", 0),
            ]),
            attempt(Self.whyWeBreathe, 1, stars: 3, [
                ("998e34f7-a385-4083-ae1a-2cb38afd6408", 1), ("4cec5284-21cc-4004-a4af-cdf02510a810", 1),
                ("4226a0c7-edbc-487e-b0df-c581f34d0363", 0),
            ]),
            attempt(Self.landAndWater, 0, stars: 2, [
                ("512b4dbe-0da7-4a9b-ada8-54d130e0d6b5", 1), ("838568dd-ddad-48c1-8f1e-20175fdf1d8d", 0),
                ("9385dd6a-e4fa-4829-897c-5f6e0ef06274", 1), ("5ac973ca-8407-46ce-834e-48fbcc1c4a46", 0),
            ]),
        ]
    }

    /// Lan's seeded usage seconds by local date.
    func seededSeconds(for childId: UUID) -> [String: (total: Int, lesson: Int)] {
        guard childId == Self.lan else { return [:] }
        var seconds: [String: (Int, Int)] = [:]
        for (daysAgo, minutes) in Self.seededMinutes { seconds[date(daysAgo: daysAgo)] = (minutes * 60, minutes * 30) }
        return seconds
    }

    /// The report: `days` from `from` to `today`, totals, the range before, streak, lessons, items.
    /// `usage`: seconds per local date summed over installs (seed included).
    func report(child: ServerChildProfile, range: ReportRange, attempts: [Attempt], usage: [String: (total: Int, lesson: Int)], gate: String) -> ParentReport {
        let length = range.days
        let today = date(daysAgo: 0)
        let from = date(daysAgo: length - 1)
        let previousFrom = date(daysAgo: 2 * length - 1)
        let previousTo = date(daysAgo: length)
        let inRange = attempts.filter { $0.localDate >= from && $0.localDate <= today }
        let before = attempts.filter { $0.localDate >= previousFrom && $0.localDate <= previousTo }

        func minutes(_ seconds: Int) -> Int { min(Int((Double(seconds) / 60).rounded(.up)), 1440) }
        let days = (0..<length).reversed().map { offset -> ParentReport.Day in
            let day = date(daysAgo: offset)
            let seconds = usage[day] ?? (0, 0)
            let screen = minutes(seconds.total)
            return ParentReport.Day(
                date: day, screenMinutes: screen, lessonMinutes: min(minutes(seconds.lesson), screen),
                lessonAttempts: inRange.filter { $0.localDate == day }.count
            )
        }
        let previousScreen = usage.filter { $0.key >= previousFrom && $0.key <= previousTo }.map { minutes($0.value.total) }.reduce(0, +)

        func quiz(_ list: [Attempt]) -> (answers: Int, right: Int) {
            let answers = list.flatMap(\.answers)
            return (answers.count, answers.filter { $0.1 > 0 }.count)
        }
        let current = quiz(inRange)
        let earlier = quiz(before)
        let firstEver = Dictionary(attempts.map { ($0.lessonId, $0.localDate) }, uniquingKeysWith: { min($0, $1) })
        var lessons: [ParentReport.Lesson] = []
        for lessonId in Set(inRange.map(\.lessonId)) {
            let own = attempts.filter { $0.lessonId == lessonId }
            let ranged = inRange.filter { $0.lessonId == lessonId }
            lessons.append(ParentReport.Lesson(
                lessonId: lessonId, stars: own.map(\.stars).max() ?? 0, bestScore: own.map(\.score).max(),
                attemptsInRange: ranged.count, lastCompletedAt: ranged.map(\.completedAt).max(),
                firstCompletedInRange: (firstEver[lessonId] ?? today) >= from
            ))
        }
        lessons.sort { ($0.lastCompletedAt ?? "") > ($1.lastCompletedAt ?? "") }

        var items: [String: ParentReport.Item] = [:]
        for attempt in inRange.sorted(by: { $0.completedAt < $1.completedAt }) {
            for (itemId, points) in attempt.answers {
                let old = items[itemId]
                items[itemId] = ParentReport.Item(
                    itemId: itemId, lessonId: attempt.lessonId, answered: (old?.answered ?? 0) + 1,
                    firstTryCorrect: (old?.firstTryCorrect ?? 0) + (points > 0 ? 1 : 0), lastPoints: points,
                    lastAnsweredAt: attempt.completedAt
                )
            }
        }

        let studied = Set(attempts.map(\.localDate))
        var streak = 0
        var offset = studied.contains(today) ? 0 : 1
        while studied.contains(date(daysAgo: offset)) {
            streak += 1
            offset += 1
        }
        let distinct = Set(inRange.map(\.lessonId)).count
        return ParentReport(
            gate: gate, child: child, range: range, today: today, from: from, to: today, days: days,
            totals: .init(
                screenMinutes: days.map(\.screenMinutes).reduce(0, +), lessonMinutes: days.map(\.lessonMinutes).reduce(0, +),
                lessonAttempts: inRange.count, distinctLessons: distinct, activeDays: Set(inRange.map(\.localDate)).count,
                quizAnswers: current.answers, quizFirstTryCorrect: current.right
            ),
            previous: .init(
                from: previousFrom, to: previousTo, screenMinutes: previousScreen, lessonAttempts: before.count,
                distinctLessons: Set(before.map(\.lessonId)).count, activeDays: Set(before.map(\.localDate)).count,
                quizAnswers: earlier.answers, quizFirstTryCorrect: earlier.right
            ),
            streak: .init(studiedDays: streak, studiedToday: studied.contains(today)),
            lessons: Array(lessons.prefix(100)),
            items: Array(items.values.sorted { ($0.lastAnsweredAt ?? "", $0.itemId) > ($1.lastAnsweredAt ?? "", $1.itemId) }.prefix(400)),
            usageSince: usage.filter { $0.value.total > 0 }.keys.min()
        )
    }

    /// An attempt the app sent, as the server keeps it (`local_date` from `completed_at` in the
    /// child's time zone; quiz slots only).
    func attempt(from payload: AttemptPayload) -> Attempt? {
        guard let completed = payload.completedAt, let at = ISO8601DateFormatter().date(from: completed) else { return nil }
        return Attempt(
            lessonId: payload.lessonId, localDate: UsageTracker.localDate(at, timeZone: timezone), completedAt: completed,
            stars: payload.score * 3 >= payload.maxScore * 2 ? 2 : 1, score: payload.score,
            answers: payload.answers.map { ($0.itemId.lowercased(), $0.points) }
        )
    }
}
#endif
