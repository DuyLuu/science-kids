import ContentModel
import Foundation
import Testing
@testable import ContentKit

/// SK-034: the stages of the journey map ("Chặng n") and the 0–3 stars of a topic (Duy 10/11: the
/// mean of its lessons' stars, rounded down). SK-064 (Duy 22/11, option B): stages of 4–5 topics,
/// cut by count alone (`JourneySegment.sizes`), no longer by Oak year.
@Suite struct JourneySegmentTests {
    /// SK-064, the table of the ticket: k = ⌈N / 5⌉ stages, ⌊N / k⌋ topics each, the remainder to
    /// the first stages.
    static let sizeTable: [Int: [Int]] = [
        0: [], 1: [1], 2: [2], 3: [3], 4: [4], 5: [5], 6: [3, 3], 7: [4, 3], 8: [4, 4], 9: [5, 4],
        10: [5, 5], 11: [4, 4, 3], 12: [4, 4, 4], 13: [5, 4, 4], 14: [5, 5, 4], 15: [5, 5, 5],
        16: [4, 4, 4, 4], 17: [5, 4, 4, 4],
    ]

    /// N = 0…17: the sizes of the table; and for every N up to 60, at most 5 a stage, the fewest
    /// stages, larger ones first, apart by at most one, adding up to N.
    @Test func stageSizesByTopicCount() {
        for (count, sizes) in Self.sizeTable {
            #expect(JourneySegment.sizes(forTopicCount: count) == sizes, "N = \(count)")
        }
        for count in 0...60 {
            let sizes = JourneySegment.sizes(forTopicCount: count)
            #expect(sizes.reduce(0, +) == count, "N = \(count)")
            #expect(sizes.count == (count + 4) / 5, "N = \(count): the fewest stages of at most 5")
            #expect(sizes.allSatisfy { $0 >= 1 && $0 <= JourneySegment.maxTopics }, "N = \(count): \(sizes)")
            #expect(zip(sizes, sizes.dropFirst()).allSatisfy { $0 >= $1 }, "N = \(count): larger stages first")
            #expect((sizes.max() ?? 0) - (sizes.min() ?? 0) <= 1, "N = \(count): \(sizes)")
        }
    }

    /// The stages of a journey of N topics: numbered 1…k, their ranges join up and cover 0..<N,
    /// whatever the topics' years (every topic here has another year).
    @Test func stagesCoverTheJourney() throws {
        let base = try JourneyProgressTests.topics()
        for count in 0...17 {
            let topics = (0..<count).map { index in
                Self.copy(base[index % base.count], key: "t\(index)", year: index % 3 == 0 ? nil : 3 + index % 2)
            }
            let segments = JourneyProgress(topics: topics, progress: .empty).segments
            #expect(segments.map(\.topicCount) == Self.sizeTable[count], "N = \(count)")
            #expect(segments.map(\.number) == Array(1..<segments.count + 1), "N = \(count)")
            #expect(segments.first?.stopRange.lowerBound ?? 0 == 0, "N = \(count)")
            #expect(segments.last?.stopRange.upperBound ?? 0 == count, "N = \(count)")
            #expect(zip(segments, segments.dropFirst()).allSatisfy { $0.stopRange.upperBound == $1.stopRange.lowerBound }, "N = \(count)")
        }
    }

    /// The real syllabus (SK-064): Discoverer 14 → 5 · 5 · 4, Explorer 10 → 5 · 5, Scientist 9 →
    /// 5 · 4 (SK-100, 02/12; 16 → 4 · 4 · 4 · 4 before).
    ///
    /// History, by Oak year until SK-064: Discoverer 1–5 (new), 6–11 (Year 3), 12–17 (Year 4) and,
    /// after SK-062 (22/11), seven stages `[5, 1, 2, 1, 1, 2, 2]`; Explorer six stages `[1, 2, 2, 2, 1, 2]`
    /// after SK-061 (Duy 14/11 to 20/11: SK-048, SK-050, SK-051, SK-057, SK-061); Scientist 3 · 6 · 7.
    @Test func stagesOfTheSyllabus() throws {
        let syllabus = try JourneyTests.syllabus()
        func stages(_ group: Topic.AgeGroup) -> [JourneySegment] {
            JourneyProgress(topics: Journey.topics(for: group, syllabus: syllabus, library: .empty), progress: .empty).segments
        }
        let discoverer = stages(.discoverer)
        #expect(discoverer.map(\.stopRange) == [0..<5, 5..<10, 10..<14])
        #expect(discoverer.map(\.number) == [1, 2, 3])
        #expect(discoverer.map(\.topicCount) == [5, 5, 4])
        let explorer = stages(.explorer)
        #expect(explorer.map(\.stopRange) == [0..<5, 5..<10])
        #expect(explorer.map(\.topicCount) == [5, 5])
        let scientist = stages(.scientist)
        #expect(scientist.map(\.stopRange) == [0..<5, 5..<9])
        #expect(scientist.map(\.topicCount) == [5, 4])
    }

    /// The year of each topic comes from the syllabus (`source.year`; data, no longer used for the
    /// stages); a topic only the content has gets none (SK-062: the fixture topic, no longer listed,
    /// after #14). It counts like any topic: 15 Discoverer topics → 5 · 5 · 5.
    @Test func yearOfEachTopic() throws {
        let topics = Journey.topics(for: .discoverer, syllabus: try JourneyTests.syllabus(), library: JourneyTests.fixtures())
        #expect(topics.first { $0.key == "new-earth-surface" }?.oakYear == nil)
        #expect(topics.first { $0.key == "rocks-and-soils" }?.oakYear == 3)
        #expect(topics.first { $0.key == "introduction-to-states-of-matter-and-changing-states" }?.oakYear == 4)
        #expect(topics.first { $0.key == "new-rivers-and-lakes" }?.oakYear == nil)
        #expect(topics.first { $0.key == "living-things-and-the-environment" }?.oakYear == 4)
        let unlisted = try #require(topics.last)
        #expect(unlisted.key == "an-uong-lanh-manh" && unlisted.oakYear == nil)
        let segments = JourneyProgress(topics: topics, progress: .empty).segments
        #expect(segments.map(\.stopRange) == [0..<5, 5..<10, 10..<15])
        #expect(Journey.topics(for: .discoverer, syllabus: nil, library: JourneyTests.fixtures()).allSatisfy { $0.oakYear == nil })
    }

    /// Stages count the topics done in them; a journey with no topic has no stage. SK-064: years
    /// no longer cut stages: four topics of Year 3, 3, 4, 3 are one stage.
    @Test func doneCountAndBreaks() throws {
        let base = try JourneyProgressTests.topics()
        // a, b: Year 3; c: Year 4; d: Year 3 again.
        let topics = [Self.copy(base[0], year: 3), Self.copy(base[1], year: 3), Self.copy(base[2], year: 4), Self.copy(base[3], year: 3)]
        // A's two written lessons done, but its lesson 3 is not written: A is not done (SK-035).
        let progress = LessonProgressSnapshot(bestStars: [
            JourneyProgressTests.a1: 3, JourneyProgressTests.a2: 2, JourneyProgressTests.b1: 2,
            JourneyProgressTests.d1: 1, JourneyProgressTests.d2: 1,
        ])
        let journey = JourneyProgress(topics: topics, progress: progress)
        let segments = journey.segments
        #expect(segments.map(\.stopRange) == [0..<4])
        #expect(segments.map(\.doneCount) == [2], "B and D done, A not")
        #expect(journey.doneTopicCount == 2)
        #expect(JourneyProgress(topics: [], progress: .empty).segments.isEmpty)
        // Seven topics (4 · 3): B done in the first stage, a copy of D done in the second.
        let seven = (0..<7).map { Self.copy(base[$0 % 4], key: "t\($0)") }
        let split = JourneyProgress(topics: seven, progress: progress).segments
        #expect(split.map(\.stopRange) == [0..<4, 4..<7])
        #expect(split.map(\.doneCount) == [2, 1], "t1 (B), t3 (D) | t5 (B); t4 (A) not done")
    }

    /// A journey topic with another key or Oak year.
    static func copy(_ topic: JourneyTopic, key: String? = nil, year: Int? = nil) -> JourneyTopic {
        JourneyTopic(
            ageGroup: topic.ageGroup, key: key ?? topic.key, number: topic.number, title: topic.title, strand: topic.strand,
            level: topic.level, content: topic.content, lessons: topic.lessons, oakYear: year
        )
    }

    /// Stars of a topic: the mean of its written lessons' best stars, rounded down; a lesson not
    /// done counts 0; nothing written, 0.
    @Test func topicStarsRoundDown() throws {
        let topics = try JourneyProgressTests.topics()
        func stars(_ best: [UUID: Int], topic index: Int = 0) -> Int {
            JourneyStop(topic: topics[index], progress: LessonProgressSnapshot(bestStars: best)).stars
        }
        let a1 = JourneyProgressTests.a1, a2 = JourneyProgressTests.a2
        #expect(stars([a1: 3, a2: 3]) == 3)
        #expect(stars([a1: 3, a2: 2]) == 2, "2.5 → 2")
        #expect(stars([a1: 2, a2: 1]) == 1, "1.5 → 1")
        #expect(stars([a1: 1, a2: 1]) == 1)
        #expect(stars([a1: 1]) == 0, "lesson 2 not done counts 0: 0.5 → 0")
        #expect(stars([:]) == 0)
        #expect(stars([a1: 3], topic: 2) == 0, "nothing written")
        #expect(stars([JourneyProgressTests.b1: 3], topic: 1) == 3)
        // Five lessons 3, 3, 3, 3, 2 (the canvas's dinosaurs): 2.8 → 2.
        let five = try (1...5).map { number in
            JourneyLesson(
                number: number, title: Syllabus.Title(en: "L\(number)", vi: nil),
                lesson: try JourneyTests.copyOfLessonOne(id: UUID(), order: number)
            )
        }
        let dinosaurs = JourneyTopic(
            ageGroup: .discoverer, key: "new-dinosaurs", number: 2, title: Syllabus.Title(en: "Dinosaurs", vi: nil),
            strand: .earthSky, level: 4, content: nil, lessons: five
        )
        let best = Dictionary(uniqueKeysWithValues: five.enumerated().map { ($0.element.lesson!.id, $0.offset == 4 ? 2 : 3) })
        let stop = JourneyStop(topic: dinosaurs, progress: LessonProgressSnapshot(bestStars: best))
        #expect(stop.state == .done)
        #expect(stop.stars == 2)
    }
}
