import ContentModel
import Foundation
import Testing
@testable import ContentKit

/// SK-030: `Journey` lays the content over the syllabus. The real `content/syllabus.json` and the
/// schema fixtures (lesson 1 of Ăn uống lành mạnh only) are read from the repo through `#filePath`.
///
/// SK-062: Ăn uống lành mạnh left the syllabus (its content is archived); the fixture stays a
/// fixture. To lay it on a topic of the real syllabus, the tests graft it (`syllabusWithFixture`):
/// Đá và đất (Discoverer #6) takes the fixture's topic id and its lesson 2 the fixture lesson's id.
@Suite struct JourneyTests {
    static let syllabusURL: URL = {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("content/syllabus.json")
            if FileManager.default.fileExists(atPath: candidate.path) { return candidate }
            dir.deleteLastPathComponent()
        }
        fatalError("content/syllabus.json not found above \(#filePath)")
    }()

    static let topicID = ContentLibraryTests.topicID
    static let lessonOne = ContentLibraryTests.lessonID
    /// The topic of the real syllabus the fixture is grafted onto, and the slot of its lesson.
    static let graftKey = "rocks-and-soils"
    static let graftNumber = 2
    /// Đá và đất lesson 7 (the merged fossil lesson, SK-062): a real id the fixtures do not have.
    static let fossilLesson = UUID(uuidString: "89838997-a0a7-4e75-a862-a4f2136700df")!

    static func syllabus() throws -> Syllabus {
        try Syllabus.decode(from: Data(contentsOf: syllabusURL))
    }

    static func fixtures() -> ContentLibrary {
        LocalContentLibrary.load(from: ContentLibraryTests.fixturesValid).library
    }

    /// The real syllabus with the fixture grafted on `graftKey`: that topic takes the fixture's
    /// topic id and its lesson `graftNumber` the fixture lesson's id. Its other lessons keep their
    /// ids, lessons the fixtures do not have (unwritten on the journey).
    static func syllabusWithFixture() throws -> Syllabus {
        let syllabus = try syllabus()
        return Syllabus(
            schemaVersion: syllabus.schemaVersion, syllabusVersion: syllabus.syllabusVersion, aiDraft: syllabus.aiDraft,
            groups: syllabus.groups.map { group in
                Syllabus.Group(ageGroup: group.ageGroup, oakYears: group.oakYears, topics: group.topics.map { topic in
                    guard topic.key == Self.graftKey else { return topic }
                    return Syllabus.TopicEntry(
                        key: topic.key, number: topic.number, title: topic.title, strand: topic.strand, level: topic.level,
                        topicId: Self.topicID,
                        lessons: topic.lessons.map { lesson in
                            Syllabus.LessonEntry(
                                number: lesson.number, title: lesson.title, statutory: lesson.statutory, sensitive: lesson.sensitive,
                                lessonId: lesson.number == Self.graftNumber ? Self.lessonOne : lesson.lessonId
                            )
                        },
                        oakYear: topic.oakYear
                    )
                })
            }
        )
    }

    /// Every topic of every group, by number; nothing hidden. SK-062: 40 topics, 317 lessons;
    /// SK-100 (02/12, Scientist 9 topics): 33 topics, 226 lessons; SK-100b: 228 (two microorganism lessons kept).
    @Test func everyTopicOfTheSyllabus() throws {
        let journeys = Journey.all(syllabus: try Self.syllabus(), library: .empty)
        #expect(journeys[.explorer]?.count == 10)
        #expect(journeys[.discoverer]?.count == 14)
        #expect(journeys[.scientist]?.count == 9)
        #expect(journeys.values.flatMap { $0 }.reduce(0) { $0 + $1.lessons.count } == 228, "content/syllabus.json 02/12 (SK-100b)")
        for (group, topics) in journeys {
            #expect(topics.map(\.number) == Array(1..<topics.count + 1), "\(group.rawValue)")
            #expect(topics.allSatisfy { $0.ageGroup == group })
        }
    }

    /// SK-100 (02/12): the nine Scientist topics carry their `topic_id` but no pack has them yet.
    /// Each is on the journey with the syllabus's names and lessons, nothing to play: the topic is
    /// "Sắp có" and every lesson "Chưa có nội dung" (the Topic screen's soon row).
    @Test func scientistTopicsWithAnIdButNoContent() throws {
        let topics = Journey.topics(for: .scientist, syllabus: try Self.syllabus(), library: Self.fixtures())
        #expect(topics.count == 9, "nothing appended: the fixtures have no Scientist topic")
        #expect(topics.map(\.number) == Array(1...9))
        #expect(topics.first?.key == "earth-sun-and-moon")
        #expect(topics.first?.title.vi?.isEmpty == false)
        for topic in topics {
            #expect(topic.content == nil, "\(topic.key)")
            #expect(topic.firstPlayable == nil, "\(topic.key)")
            #expect(!topic.lessons.isEmpty && topic.lessons.allSatisfy { $0.lesson == nil && !$0.title.en.isEmpty }, "\(topic.key)")
            let stop = JourneyStop(topic: topic, progress: .empty)
            #expect(stop.state == .comingSoon, "\(topic.key)")
            #expect(stop.lessonStates.allSatisfy { $0 == .comingSoon }, "\(topic.key)")
            #expect(stop.lessonCount == topic.lessons.count)
        }
        #expect(Journey.continueTarget(in: topics) == nil)
    }

    /// SK-062: the fixture topic is no longer in the syllabus, so with the plain fixtures (the app
    /// without a pack) it is content the syllabus does not list: after the 14 Discoverer topics.
    @Test func fixtureTopicIsNoLongerListed() throws {
        let topics = Journey.topics(for: .discoverer, syllabus: try Self.syllabus(), library: Self.fixtures())
        #expect(topics.count == 15)
        let last = try #require(topics.last)
        #expect(last.key == "an-uong-lanh-manh")
        #expect(last.number == 15)
        #expect(last.content?.id == Self.topicID)
        #expect(last.oakYear == nil)
        #expect(last.lessons.compactMap(\.lesson).map(\.id) == [Self.lessonOne])
        #expect(topics.dropLast().allSatisfy { $0.content == nil }, "no syllabus topic has fixture content")
    }

    /// Discoverer #6 takes the grafted topic; lesson 2 is the written lesson with its content
    /// title; lesson 7 points at a lesson the fixtures do not have, so it stays unwritten.
    @Test func graftedTopicWithTheFixtures() throws {
        let topics = Journey.topics(for: .discoverer, syllabus: try Self.syllabusWithFixture(), library: Self.fixtures())
        #expect(topics.count == 14, "nothing appended: the fixture topic is listed")
        let topic = try #require(topics.first { $0.key == Self.graftKey })
        #expect(topic.number == 6)
        #expect(topic.content?.id == Self.topicID)
        #expect(topic.title == Syllabus.Title(en: "Healthy eating", vi: "Ăn uống lành mạnh"), "the content's title")
        #expect(topic.level == 2, "the content's level")
        #expect(topic.oakYear == 3, "the syllabus's year")
        #expect(topic.lessons.map(\.number) == Array(1...14))
        #expect(topic.lessons.compactMap(\.lesson).map(\.id) == [Self.lessonOne])
        let two = topic.lessons[1]
        #expect(two.lesson?.id == Self.lessonOne)
        #expect(two.title == Syllabus.Title(en: "What does food give us?", vi: "Thức ăn cho ta những gì?"), "the content's title")
        #expect(topic.lessons[6].lesson == nil, "the fossil lesson is not in the fixtures")
        #expect(topic.lessons[6].title.en == "How fossils are formed", "the syllabus title")
        #expect(topic.firstPlayable?.number == 2)
        #expect(topic.wordCount == 8)
        // Every other topic has no content and nothing to play.
        #expect(topics.filter { $0.content != nil }.map(\.key) == [Self.graftKey])
        #expect(topics.filter { $0.key != Self.graftKey }.allSatisfy { $0.firstPlayable == nil && $0.wordCount == 0 })
    }

    /// With two written lessons (2 and 7), both are playable and nothing is appended.
    @Test func bothWrittenLessonsTakeTheirSlots() throws {
        let fixtures = Self.fixtures()
        let topic = try #require(fixtures.topic(id: Self.topicID))
        let one = try #require(topic.lessons.first)
        let fossil = try Self.copyOfLessonOne(id: Self.fossilLesson, order: 2)
        let library = ContentLibrary(topics: [TopicContent(topic: topic.topic, lessons: [one, fossil])])
        let journey = Journey.topics(for: .discoverer, syllabus: try Self.syllabusWithFixture(), library: library)
        let grafted = try #require(journey.first { $0.key == Self.graftKey })
        #expect(grafted.lessons.count == 14)
        #expect(grafted.lessons.filter { $0.lesson != nil }.map(\.number) == [2, 7])
        #expect(journey.count == 14)
    }

    @Test func continueTargetIsTheFirstWrittenLesson() throws {
        let topics = Journey.topics(for: .discoverer, syllabus: try Self.syllabusWithFixture(), library: Self.fixtures())
        let target = try #require(Journey.continueTarget(in: topics))
        #expect(target.topic.key == Self.graftKey)
        #expect(target.lesson.number == 2)
        #expect(target.lesson.lesson?.estMinutes == 8)
        #expect(Journey.continueTarget(in: Journey.topics(for: .explorer, syllabus: try Self.syllabus(), library: Self.fixtures())) == nil)
        #expect(Journey.continueTarget(in: []) == nil)
    }

    /// SK-142: `unwritten` (debug `-SKUnwrittenTopics`) lays a written syllabus topic as if
    /// nothing of it were written: "Sắp có", every lesson "Chưa có nội dung" with the syllabus's
    /// titles, no `topicID` (no download card), its content not appended after the syllabus
    /// topics; the other topics are unchanged. A key the syllabus does not have changes nothing.
    @Test func unwrittenTopicsLayNothingWritten() throws {
        let syllabus = try Self.syllabusWithFixture()
        let plain = Journey.topics(for: .discoverer, syllabus: syllabus, library: Self.fixtures())
        let topics = Journey.topics(for: .discoverer, syllabus: syllabus, library: Self.fixtures(), unwritten: [Self.graftKey])
        #expect(topics.map(\.key) == plain.map(\.key), "same stops, nothing appended")
        #expect(topics.filter { $0.key != Self.graftKey } == plain.filter { $0.key != Self.graftKey })
        let entry = try #require(syllabus.topics(for: .discoverer).first { $0.key == Self.graftKey })
        let entryLessons = entry.lessons.sorted { $0.number < $1.number }
        let topic = try #require(topics.first { $0.key == Self.graftKey })
        #expect(plain.first { $0.key == Self.graftKey }?.content?.id == Self.topicID, "written without the switch")
        #expect(topic.content == nil)
        #expect(topic.topicID == nil, "no download card")
        #expect(topic.title == entry.title, "the syllabus's title, not the content's")
        #expect(topic.number == entry.number)
        #expect(topic.lessons.map(\.number) == entryLessons.map(\.number))
        #expect(topic.lessons.map(\.title) == entryLessons.map(\.title))
        #expect(topic.lessons.allSatisfy { $0.lesson == nil })
        #expect(topic.firstPlayable == nil)
        #expect(topic.wordCount == 0)
        let stop = JourneyStop(topic: topic, progress: .empty)
        #expect(stop.state == .comingSoon)
        #expect(stop.lessonStates.allSatisfy { $0 == .comingSoon })
        #expect(Journey.continueTarget(in: topics) == nil, "the grafted lesson was the only written one")
        #expect(Journey.topics(for: .discoverer, syllabus: syllabus, library: Self.fixtures(), unwritten: ["no-such-topic"]) == plain)
        #expect(Journey.all(syllabus: syllabus, library: Self.fixtures(), unwritten: [Self.graftKey])[.discoverer] == topics)
        #expect(Journey.topics(for: .discoverer, syllabus: nil, library: Self.fixtures(), unwritten: ["an-uong-lanh-manh"])
            == Journey.topics(for: .discoverer, syllabus: nil, library: Self.fixtures()), "no syllabus: nothing to lay")
    }

    /// Untranslated lesson titles stay `vi: nil` (the app shows `en`). Since every Discoverer
    /// topic was rated (content/syllabus.json, 12/11), each has a level 1–5 (SK-040 lượt 2: was
    /// "new topics have no level").
    @Test func syllabusTitlesAndLevels() throws {
        let topics = Journey.topics(for: .discoverer, syllabus: try Self.syllabus(), library: .empty)
        let first = try #require(topics.first)
        #expect(first.content == nil)
        #expect(first.lessons.allSatisfy { $0.lesson == nil })
        #expect(topics.allSatisfy { ($0.level.map { (1...5).contains($0) }) ?? false }, "every Discoverer topic has a level 1–5")
        #expect(topics.flatMap(\.lessons).allSatisfy { !$0.title.en.isEmpty })
    }

    /// Without a syllabus the journey is the library alone, numbered in order.
    @Test func noSyllabusShowsTheContent() throws {
        let topics = Journey.topics(for: .discoverer, syllabus: nil, library: Self.fixtures())
        #expect(topics.map(\.key) == ["an-uong-lanh-manh"])
        #expect(topics.first?.number == 1)
        #expect(topics.first?.lessons.map(\.number) == [1])
        #expect(topics.first?.lessons.first?.lesson?.id == Self.lessonOne)
        #expect(Journey.topics(for: .explorer, syllabus: nil, library: Self.fixtures()).isEmpty)
    }

    /// Content the syllabus does not list is not hidden: an unlisted lesson comes after the
    /// topic's lessons, an unlisted topic after the group's topics. A lesson id the content does
    /// not have leaves its slot unwritten.
    @Test func unlistedContentComesLast() throws {
        let fixtures = Self.fixtures()
        let title = Syllabus.Title(en: "A", vi: nil)
        let listed = Syllabus(syllabusVersion: "test", groups: [
            Syllabus.Group(ageGroup: .discoverer, topics: [
                Syllabus.TopicEntry(key: "b", number: 2, title: title, strand: .materials, level: nil, lessons: []),
                Syllabus.TopicEntry(key: "a", number: 1, title: title, strand: .humansHealth, level: 1, topicId: Self.topicID, lessons: [
                    Syllabus.LessonEntry(number: 2, title: title, lessonId: UUID()),
                    Syllabus.LessonEntry(number: 1, title: title),
                ]),
            ]),
        ])
        let topics = Journey.topics(for: .discoverer, syllabus: listed, library: fixtures)
        #expect(topics.map(\.key) == ["a", "b"], "by number")
        let a = try #require(topics.first)
        #expect(a.lessons.map(\.number) == [1, 2, 3])
        #expect(a.lessons[0].lesson == nil && a.lessons[1].lesson == nil, "unknown lesson id: unwritten")
        #expect(a.lessons[2].lesson?.id == Self.lessonOne, "the unlisted written lesson, after")
        #expect(a.level == 2, "the content's level wins")

        let unlisted = Syllabus(syllabusVersion: "test", groups: [
            Syllabus.Group(ageGroup: .discoverer, topics: [
                Syllabus.TopicEntry(key: "only", number: 1, title: title, strand: .materials, level: 3, lessons: [
                    Syllabus.LessonEntry(number: 1, title: title),
                ]),
            ]),
        ])
        let withExtra = Journey.topics(for: .discoverer, syllabus: unlisted, library: fixtures)
        #expect(withExtra.map(\.key) == ["only", "an-uong-lanh-manh"])
        #expect(withExtra.map(\.number) == [1, 2])
        #expect(withExtra.last?.lessons.first?.lesson?.id == Self.lessonOne)
    }

    /// The fixture lesson with another id and order (a second written lesson for the tests).
    static func copyOfLessonOne(id: UUID, order: Int) throws -> Lesson {
        let url = ContentLibraryTests.fixturesValid.appendingPathComponent("discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json")
        var object = try #require(JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
        object["id"] = id.uuidString.lowercased()
        object["order"] = order
        return try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
    }
}
