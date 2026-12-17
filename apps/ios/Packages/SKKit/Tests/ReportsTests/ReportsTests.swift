import ContentModel
import Foundation
@testable import Reports
import Sync
import Testing

// SK-185 B4 (app side): `report-index.json` read loosely, and the parent report put together from
// the server's numbers, the syllabus and the index: the DOK kinds, "Nên ôn cùng con", new words,
// a lesson missing from the index, days without minutes, the neutral comparison.

enum ReportFixtures {
    static func indexData() throws -> Data {
        let url = try #require(Bundle.module.url(forResource: "report-index", withExtension: "json", subdirectory: "Fixtures"))
        return try Data(contentsOf: url)
    }

    static func index() throws -> ReportIndex { try ReportIndex.decode(from: indexData()) }

    static let earth = UUID(uuidString: "87429abc-33e3-403c-a228-4d4510da6e53")!
    static let dino = UUID(uuidString: "9a489ced-a28a-42dd-adb4-ad3eaf43d638")!
    /// "Why we breathe": in the syllabus, not in the index (a topic of an older bundle).
    static let breathing = UUID(uuidString: "41512052-e9f3-4050-9660-f5b3e2c09f4c")!
    /// In neither (a newer pack than the app).
    static let unknown = UUID(uuidString: "aaaaaaaa-0000-4000-8000-0000000000ff")!

    static let syllabus = Syllabus(syllabusVersion: "2026-11-09", groups: [
        .init(ageGroup: .discoverer, topics: [
            .init(key: "new-earth-surface", number: 1, title: .init(en: "Earth's surface", vi: "Bề mặt Trái Đất"), strand: .earthSky, level: 1,
                  lessons: [.init(number: 1, title: .init(en: "Land and water on Earth", vi: "Đất và nước trên Trái Đất"), lessonId: earth)]),
            .init(key: "new-dinosaurs", number: 2, title: .init(en: "Dinosaurs", vi: "Khủng long"), strand: .plantsAnimals, level: 1,
                  lessons: [.init(number: 1, title: .init(en: "Earth long, long ago", vi: nil), lessonId: dino)]),
            .init(key: "new-breathing", number: 3, title: .init(en: "Breathing", vi: "Hô hấp"), strand: .humansHealth, level: 2,
                  lessons: [.init(number: 1, title: .init(en: "Why we breathe", vi: "Vì sao ta thở"), lessonId: breathing)]),
        ]),
    ])

    static func item(_ id: String, _ lesson: UUID, answered: Int = 1, right: Int = 0, last: Int = 0, at: String? = nil) -> ParentReport.Item {
        ParentReport.Item(itemId: id, lessonId: lesson, answered: answered, firstTryCorrect: right, lastPoints: last, lastAnsweredAt: at)
    }

    /// Lan's 7 days: minutes counted from the 13th, four lessons, five wrong answers.
    static func week() -> ParentReport {
        let dates = (11...17).map { "2026-12-\($0)" }
        let minutes = [0, 0, 10, 0, 25, 15, 20]
        return ParentReport(
            range: .week, today: "2026-12-17", from: "2026-12-11", to: "2026-12-17",
            days: zip(dates, minutes).map { ParentReport.Day(date: $0, screenMinutes: $1, lessonMinutes: $1 / 2, lessonAttempts: $1 > 0 ? 1 : 0) },
            totals: .init(screenMinutes: 70, lessonMinutes: 35, lessonAttempts: 4, distinctLessons: 4, activeDays: 4, quizAnswers: 7, quizFirstTryCorrect: 2),
            previous: .init(from: "2026-12-04", to: "2026-12-10", screenMinutes: 0, lessonAttempts: 1, distinctLessons: 1, activeDays: 1),
            streak: .init(studiedDays: 4, studiedToday: true),
            lessons: [
                .init(lessonId: earth, stars: 2, attemptsInRange: 1, lastCompletedAt: "2026-12-17T03:00:00Z", firstCompletedInRange: true),
                .init(lessonId: breathing, stars: 3, attemptsInRange: 1, lastCompletedAt: "2026-12-16T03:00:00Z", firstCompletedInRange: true),
                .init(lessonId: dino, stars: 1, attemptsInRange: 1, lastCompletedAt: "2026-12-15T03:00:00Z", firstCompletedInRange: false),
                .init(lessonId: unknown, stars: 2, attemptsInRange: 1, lastCompletedAt: "2026-12-13T03:00:00Z", firstCompletedInRange: true),
            ],
            items: [
                item("512b4dbe-0da7-4a9b-ada8-54d130e0d6b5", earth, right: 1, last: 1, at: "2026-12-17T03:00:00Z"),
                item("838568dd-ddad-48c1-8f1e-20175fdf1d8d", earth, answered: 2, right: 1, at: "2026-12-17T03:01:00Z"),
                item("5ac973ca-8407-46ce-834e-48fbcc1c4a46", earth, at: "2026-12-14T03:00:00Z"),
                item("1b59bdbc-0e18-4a8f-8a85-eb9f4baa02d9", dino, at: "2026-12-17T04:00:00Z"),
                item("c78bb220-e6d8-4e44-a7a2-8519c9132610", dino, at: "2026-12-15T03:00:00Z"),
                item("998e34f7-a385-4083-ae1a-2cb38afd6408", breathing, at: "2026-12-16T03:00:00Z"),
            ],
            usageSince: "2026-12-13"
        )
    }
}

@Suite struct ReportIndexTests {
    /// A lesson whose entry does not decode is skipped and counted; keys that are not UUIDs are
    /// ignored; item ids are lower case; a DOK outside 1–3 reads as none; a bad word is dropped.
    @Test func readsLoosely() throws {
        let index = try ReportFixtures.index()
        #expect(index.lessons.count == 2)
        #expect(index.skipped == 1)
        let earth = try #require(index.lesson(ReportFixtures.earth))
        #expect(earth.topic == "new-earth-surface")
        #expect(earth.objective?.vi.hasPrefix("Con có thể") == true)
        #expect(earth.vocab.map(\.en) == ["ocean", "land"])
        #expect(earth.items["5ac973ca-8407-46ce-834e-48fbcc1c4a46"]?.misconception?.right.en.hasPrefix("About seven") == true)
        #expect(earth.items["512b4dbe-0da7-4a9b-ada8-54d130e0d6b5"]?.misconception == nil)
        let dino = try #require(index.lesson(ReportFixtures.dino))
        #expect(dino.vocab.map(\.en) == ["Ocean", "fossil"])
        #expect(dino.items["28c3c10f-53fd-49a5-9a61-78f36f5426ad"]?.dok == nil)
        #expect(dino.items["28c3c10f-53fd-49a5-9a61-78f36f5426ad"]?.prompt?.en == "Odd item")
    }

    /// The lessons may sit under `lessons` with other keys beside it; the device's own lessons
    /// fill what the bundled index lacks, the bundled one wins.
    @Test func wrappedFormAndMerging() throws {
        let wrapped = Data(#"{"schema_version":1,"generated_at":"2026-12-17","lessons":{"87429abc-33e3-403c-a228-4d4510da6e53":{"objective":{"en":"New","vi":"Mới"},"vocab":[],"items":{}}}}"#.utf8)
        let small = try ReportIndex.decode(from: wrapped)
        #expect(small.lessons.count == 1)
        #expect(small.lesson(ReportFixtures.earth)?.objective?.en == "New")
        let merged = small.merging(try ReportFixtures.index())
        #expect(merged.lessons.count == 2)
        #expect(merged.lesson(ReportFixtures.earth)?.objective?.en == "New")
        #expect(throws: (any Error).self) { try ReportIndex.decode(from: Data("[]".utf8)) }
    }

    /// Decision 23 is the object form; the array form (`items: [{id, …}]`) and a misconception in
    /// the topic's own words (`statement` / `correction`) read the same.
    @Test func arrayItemsAndTopicWords() throws {
        let json = #"""
        {"schema_version":1,"lessons":{"87429abc-33e3-403c-a228-4d4510da6e53":{"topic":"505bb78f-0480-4213-9fe2-9d1604859e60",
          "objective":{"en":"I can find land and water on Earth.","vi":"Em chỉ ra được phần đất và phần nước trên Trái Đất."},
          "vocab":[{"en":"land","vi":"đất liền"}],
          "items":[{"id":"5AC973CA-8407-46CE-834E-48FBCC1C4A46","dok":3,"prompt":{"en":"Is Na right?","vi":"Na nói đúng không?"},
                    "misconception":{"statement":{"en":"More land","vi":"Nhiều đất hơn"},"correction":{"en":"More water","vi":"Nhiều nước hơn"}}},
                   {"dok":1,"prompt":{"en":"No id","vi":"Không id"}},
                   {"id":"838568dd-ddad-48c1-8f1e-20175fdf1d8d","dok":2,"prompt":{"en":"Touch the land","vi":"Chạm vào đất"},"misconception":null}]}}}
        """#
        let index = try ReportIndex.decode(from: Data(json.utf8))
        let lesson = try #require(index.lesson(ReportFixtures.earth))
        #expect(lesson.topic == "505bb78f-0480-4213-9fe2-9d1604859e60")
        #expect(lesson.items.count == 2)
        let item = try #require(lesson.items["5ac973ca-8407-46ce-834e-48fbcc1c4a46"])
        #expect(item.misconception?.wrong.en == "More land")
        #expect(item.misconception?.right.vi == "Nhiều nước hơn")
        #expect(lesson.items["838568dd-ddad-48c1-8f1e-20175fdf1d8d"]?.misconception == nil)
    }

    /// The file `content-cli build` writes, when this checkout has one (`content/.build`, not in
    /// git): it decodes whole, nothing skipped, every lesson with an objective and items.
    @Test func builtIndexDecodes() throws {
        let root = try Self.fixtures().deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        let url = root.appendingPathComponent("content/.build/pack-split/bundle/catalog/v1/report-index.json")
        guard FileManager.default.fileExists(atPath: url.path) else { return }
        let index = try ReportIndex.decode(from: Data(contentsOf: url))
        #expect(index.skipped == 0)
        #expect(index.lessons.count > 200)
        #expect(index.lessons.values.allSatisfy { $0.objective != nil && !$0.items.isEmpty })
        let shown = index.lessons.values.compactMap(\.objective).filter {
            ParentReportSummary.parentObjective($0, language: "vi") != nil && ParentReportSummary.parentObjective($0, language: "en") != nil
        }
        #expect(shown.count == index.lessons.count, "every objective takes the person change (strings mục 7)")
    }

    /// From a lesson on the device and its topic (`packages/content-schema/fixtures/valid`): the
    /// objective, the core words only, each item's DOK and prompt, the topic's misconception.
    @Test func entryFromDeviceContent() throws {
        let root = try Self.fixtures()
        let folder = root.appendingPathComponent("valid/discoverer/an-uong-lanh-manh")
        let decoder = ContentDecoder()
        let topic = try decoder.decodeTopic(from: Data(contentsOf: folder.appendingPathComponent("topic.json")))
        let lesson = try decoder.decodeLesson(from: Data(contentsOf: folder.appendingPathComponent("01-thuc-an-cho-ta-nhung-gi.json")))
        let entry = ReportIndex.Lesson(lesson: lesson, topic: topic)
        #expect(entry.topic == topic.id.uuidString.lowercased())
        #expect(entry.objective?.en == lesson.objective.en)
        #expect(entry.vocab.count == lesson.vocab.filter { $0.tier == .core }.count)
        #expect(entry.items.count == lesson.quiz.count)
        let checked = try #require(lesson.quiz.first { $0.misconceptionId != nil })
        let item = try #require(entry.items[checked.id.uuidString.lowercased()])
        #expect(item.dok == checked.dok)
        #expect(item.misconception?.wrong == topic.misconceptions.first { $0.id == checked.misconceptionId }?.statement)
    }

    /// `packages/content-schema/fixtures`, found above this file (no copy in apps/ios).
    static func fixtures() throws -> URL {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("packages/content-schema/fixtures")
            if FileManager.default.fileExists(atPath: candidate.path) { return candidate }
            dir.deleteLastPathComponent()
        }
        throw CocoaError(.fileNoSuchFile)
    }
}

@Suite struct ParentReportSummaryTests {
    /// Strings file mục 7: "Em" → "Con", "I can" → "Your child can", "I know" → "Your child
    /// knows"; any other start is hidden, not guessed.
    @Test func objectiveForTheParent() {
        let can = BilingualText(en: "I can say what soil is made of.", vi: "Em kể được đất gồm những gì.")
        #expect(ParentReportSummary.parentObjective(can, language: "vi") == "Con kể được đất gồm những gì.")
        #expect(ParentReportSummary.parentObjective(can, language: "en") == "Your child can say what soil is made of.")
        let know = BilingualText(en: "I know a year has twelve months.", vi: "Em biết một năm có mười hai tháng.")
        #expect(ParentReportSummary.parentObjective(know, language: "en") == "Your child knows a year has twelve months.")
        #expect(ParentReportSummary.parentObjective(know, language: "vi-VN") == "Con biết một năm có mười hai tháng.")
        let odd = BilingualText(en: "Name the planets.", vi: "Kể tên các hành tinh.")
        #expect(ParentReportSummary.parentObjective(odd, language: "en") == nil)
        #expect(ParentReportSummary.parentObjective(odd, language: "vi") == nil)
        #expect(ParentReportSummary.parentObjective(BilingualText(en: "I cannot", vi: "Emma"), language: "vi") == nil)
    }

    /// Overview, chart and comparison: the average over the days counted (13th–17th), days before
    /// `usage_since` without a figure, minutes not compared when the range before was not counted.
    @Test func overviewChartAndComparison() throws {
        let summary = ParentReportSummary(report: ReportFixtures.week(), syllabus: ReportFixtures.syllabus, index: try ReportFixtures.index())
        #expect(summary.overview.screenMinutes == 70)
        #expect(summary.overview.averageScreenMinutes == 14)
        #expect(summary.overview.lessonMinutes == 35)
        #expect(summary.overview.distinctLessons == 4)
        #expect(summary.overview.activeDays == 4)
        #expect(summary.overview.streakDays == 4)
        #expect(summary.chart.count == 7)
        #expect(summary.chart.map(\.hasData) == [false, false, true, true, true, true, true])
        #expect(summary.chart[3].screenMinutes == 0, "a counted day with 0 minutes is not \"no figure\"")
        #expect(summary.hasDaysWithoutUsage)
        #expect(!summary.isEmpty)
        #expect(summary.comparison.screenTime == .unknown)
        #expect(summary.comparison.activeDays == .more)
        #expect(summary.comparison.distinctLessons == .more)
    }

    /// Lessons with their syllabus name, topic and goal; the lesson missing from the index keeps
    /// its name only; the one the syllabus does not list has none. Topics in the order of their
    /// latest lesson. New words: core words of the lessons first finished in the range, once each.
    @Test func lessonsTopicsAndWords() throws {
        let summary = ParentReportSummary(report: ReportFixtures.week(), syllabus: ReportFixtures.syllabus, index: try ReportFixtures.index())
        #expect(summary.lessons.map(\.lessonId) == [ReportFixtures.earth, ReportFixtures.breathing, ReportFixtures.dino, ReportFixtures.unknown])
        let earth = summary.lessons[0]
        #expect(earth.title?.en == "Land and water on Earth")
        #expect(earth.topic?.strand == .earthSky)
        #expect(earth.topic?.lessonCount == 1)
        #expect(earth.objective?.en.hasPrefix("I can say") == true)
        #expect(earth.isNew && earth.isIndexed)
        let breathing = summary.lessons[1]
        #expect(breathing.title?.vi == "Vì sao ta thở")
        #expect(breathing.objective == nil && !breathing.isIndexed)
        #expect(summary.lessons[3].title == nil && summary.lessons[3].topic == nil)
        #expect(summary.topics.map { $0.topic?.key } == ["new-earth-surface", "new-breathing", "new-dinosaurs", nil])
        #expect(summary.newWords.map(\.en) == ["ocean", "land"], "the dinosaur lesson was finished before the range")

        var report = ReportFixtures.week()
        report = ParentReport(
            range: report.range, today: report.today, from: report.from, to: report.to, days: report.days, totals: report.totals,
            previous: report.previous, lessons: report.lessons.map {
                .init(lessonId: $0.lessonId, stars: $0.stars, attemptsInRange: 1, lastCompletedAt: $0.lastCompletedAt, firstCompletedInRange: true)
            }, items: report.items, usageSince: report.usageSince
        )
        let all = ParentReportSummary(report: report, syllabus: ReportFixtures.syllabus, index: try ReportFixtures.index())
        #expect(all.newWords.map(\.en) == ["ocean", "land", "fossil"], "\"Ocean\" again is not listed twice")
    }

    /// "Nên ôn cùng con": at most 3, misconceptions first (latest first), then questions; an item
    /// the index does not know is skipped; an item right the last time is not listed.
    @Test func reviewPicksMisconceptionsFirst() throws {
        let summary = ParentReportSummary(report: ReportFixtures.week(), syllabus: ReportFixtures.syllabus, index: try ReportFixtures.index())
        #expect(summary.review.map(\.itemId) == [
            "c78bb220-e6d8-4e44-a7a2-8519c9132610",
            "5ac973ca-8407-46ce-834e-48fbcc1c4a46",
            "1b59bdbc-0e18-4a8f-8a85-eb9f4baa02d9",
        ])
        guard case .misconception(let wrong, let right) = summary.review[0].kind else {
            Issue.record("first point is not a misconception")
            return
        }
        #expect(wrong.en.hasPrefix("People lived"))
        #expect(right.vi.hasPrefix("Khủng long"))
        #expect(summary.review[2].kind == .question(BilingualText(en: "How old is the Earth?", vi: "Trái Đất bao nhiêu tuổi?")))
    }

    /// "Cách con trả lời": first-try share per DOK kind from the index; a kind without answers
    /// (Explorer: no DOK 3) is left out; items the index does not know do not count.
    @Test func answerStylesByKind() throws {
        let index = try ReportFixtures.index()
        let summary = ParentReportSummary(report: ReportFixtures.week(), syllabus: ReportFixtures.syllabus, index: index)
        #expect(summary.answerStyles.map(\.kind) == [.recall, .understand, .reason])
        #expect(summary.answerStyles.map(\.answered) == [2, 2, 2])
        #expect(summary.answerStyles.map(\.firstTryCorrect) == [1, 1, 0])
        #expect(summary.answerStyles.map(\.percent) == [50, 50, 0])

        let base = ReportFixtures.week()
        let recallOnly = ParentReport(
            range: .week, today: base.today, from: base.from, to: base.to, days: base.days, totals: base.totals, previous: base.previous,
            lessons: base.lessons, items: [ReportFixtures.item("512b4dbe-0da7-4a9b-ada8-54d130e0d6b5", ReportFixtures.earth, answered: 3, right: 2, last: 1)],
            usageSince: base.usageSince
        )
        let explorer = ParentReportSummary(report: recallOnly, syllabus: ReportFixtures.syllabus, index: index)
        #expect(explorer.answerStyles.map(\.kind) == [.recall])
        #expect(explorer.answerStyles.first?.percent == 67)
        #expect(explorer.review.isEmpty)
    }

    /// Nothing in the range → empty; no minute ever counted → every day without a figure, no
    /// average; minutes compared only when the range before is counted, within 5 min / 10 %.
    @Test func emptyNoUsageAndTrends() {
        let dates = (11...17).map { "2026-12-\($0)" }
        let empty = ParentReport(
            range: .week, today: "2026-12-17", from: "2026-12-11", to: "2026-12-17",
            days: dates.map { ParentReport.Day(date: $0, screenMinutes: 0, lessonMinutes: 0, lessonAttempts: 0) },
            totals: .init(), previous: .init(from: "2026-12-04", to: "2026-12-10")
        )
        let summary = ParentReportSummary(report: empty, syllabus: nil, index: nil)
        #expect(summary.isEmpty)
        #expect(summary.overview.averageScreenMinutes == nil)
        #expect(summary.chart.allSatisfy { !$0.hasData })
        #expect(summary.comparison.screenTime == .unknown)
        #expect(summary.comparison.activeDays == .same)

        let counted = ParentReport(
            range: .week, today: "2026-12-17", from: "2026-12-11", to: "2026-12-17", days: [],
            totals: .init(screenMinutes: 100), previous: .init(from: "2026-12-04", to: "2026-12-10", screenMinutes: 95),
            usageSince: "2026-11-30"
        )
        let countedSummary = ParentReportSummary(report: counted, syllabus: nil, index: nil)
        #expect(countedSummary.comparison.screenTime == .same)
        #expect(countedSummary.previousScreenMinutes == 95)
        #expect(summary.previousScreenMinutes == nil)
        #expect(summary.hasNoUsage)
        #expect(summary.busiestDay == nil)
        #expect(ParentReportSummary.minutesTrend(120, 100) == .more)
        #expect(ParentReportSummary.minutesTrend(3, 10) == .less)
        #expect(ParentReportSummary.minutesTrend(0, 0) == .same)
        #expect(ParentReportSummary.minutesTrend(14, 10) == .same)
    }
}
