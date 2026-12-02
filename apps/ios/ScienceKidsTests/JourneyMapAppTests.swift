import ContentKit
import ContentModel
import DesignSystem
import Foundation
import Testing
import UIKit
@testable import ScienceKids

/// SK-034, app side of the journey map: the topic icons in the asset catalog, the icon picked for
/// a topic, the items of the map for each group, the seals stamped once.
@MainActor
@Suite struct JourneyMapAppTests {
    /// The designer's icons are in the catalog as `Topic-<key>`, one for every topic of the bundled
    /// syllabus (no more "•••" on the journey): 33 topics since SK-100 (40 after SK-062). The
    /// syllabus alone: the fixture topic is no longer listed (SK-062) and has no icon of its own.
    /// All nine Scientist topics use their own icon since SK-100 (02/12).
    @Test func everySyllabusTopicHasItsIcon() throws {
        let syllabus = try #require(BundledContent.bundledSyllabus())
        let topics = Topic.AgeGroup.known.flatMap { Journey.topics(for: $0, syllabus: syllabus, library: .empty) }
        #expect(topics.count == 33)
        for topic in topics {
            #expect(UIImage(named: TopicIcon.assetName(key: topic.key)) != nil, "Topic-\(topic.key)")
            #expect(TopicIcon.name(key: topic.key, strand: topic.strand) == "Topic-\(topic.key)", "\(topic.key) uses its own icon")
        }
        for name in TopicIcon.strandIcons.values {
            #expect(UIImage(named: TopicIcon.assetName(key: name)) != nil, "strand icon \(name)")
        }
    }

    /// The icon of a topic: its own when the catalog has it, else its strand's, else none.
    @Test func iconFallsBackToTheStrand() {
        let catalog: Set<String> = ["Topic-new-dinosaurs", "Topic-human-body-parts", "Topic-earth-sun-and-moon"]
        let exists = { (name: String) in catalog.contains(name) }
        #expect(TopicIcon.name(key: "new-dinosaurs", strand: .earthSky, exists: exists) == "Topic-new-dinosaurs")
        #expect(TopicIcon.name(key: "a-topic-only-the-content-has", strand: .humansHealth, exists: exists) == "Topic-human-body-parts")
        #expect(TopicIcon.name(key: "another", strand: .earthSky, exists: exists) == "Topic-earth-sun-and-moon")
        #expect(TopicIcon.name(key: "another", strand: .materials, exists: exists) == nil, "strand icon missing")
        #expect(TopicIcon.name(key: "another", strand: Topic.Strand(rawValue: "future"), exists: exists) == nil, "unknown strand")
        #expect(TopicIcon.strandIcons.count == Topic.Strand.known.count)
    }

    /// The map of each group: a post per stage then its topics, the flag at the end; ids unique,
    /// topics in journey order. SK-064 (stages of 4–5 topics): Discoverer 3 stages (5 + 5 + 4),
    /// Explorer 2 (5 + 5), Scientist 2 (5 + 4, SK-100; 4 × 4 before); until SK-064 they were cut by Oak year (Discoverer
    /// 7 stages after SK-062, Explorer 6, Scientist 3). The fixture grafted on Discoverer #6
    /// (`fixturesOnTheSyllabus`): 14 topics, nothing appended.
    @Test func mapItemsOfEachGroup() throws {
        let content = BundledContentTests.fixturesOnTheSyllabus()
        func entries(_ group: Topic.AgeGroup) -> [JourneyMapEntry] {
            JourneyMapEntry.entries(JourneyProgress(topics: content.journey(for: group), progress: .empty))
        }
        let discoverer = entries(.discoverer)
        #expect(discoverer.count == 3 + 14 + 1)
        #expect(discoverer.map(\.index) == Array(0..<18))
        #expect(Set(discoverer.map(\.id)).count == 18)
        let posts: [Int] = discoverer.enumerated().compactMap { offset, entry in
            if case .milestone = entry.kind { return offset }
            return nil
        }
        #expect(posts == [0, 6, 12])
        if case .flag(let topics, let done) = try #require(discoverer.last).kind {
            #expect(topics == 14 && done == 0)
        } else {
            Issue.record("the map ends on the flag")
        }
        let keys: [String] = discoverer.compactMap { entry in
            if case .stop(let stop, _) = entry.kind { return stop.topic.key }
            return nil
        }
        #expect(keys == content.journey(for: .discoverer).map(\.key))
        // On a new profile the first written topic is the one of "Học tiếp" (the grafted fixture: #6).
        let current: [String] = discoverer.compactMap { entry in
            if case .stop(let stop, _) = entry.kind, stop.isCurrent { return stop.topic.key }
            return nil
        }
        let firstWritten = content.journey(for: .discoverer).first { $0.firstPlayable != nil }?.key
        #expect(firstWritten != nil)
        #expect(current == [firstWritten].compactMap { $0 })
        // SK-064: Explorer two stages of 5, 10 stops, the flag; Scientist (SK-100) stages of 5 and 4.
        #expect(entries(.explorer).count == 2 + 10 + 1)
        #expect(entries(.scientist).count == 2 + 9 + 1)
        #expect(JourneyMapEntry.entries(JourneyProgress(topics: [], progress: .empty)).isEmpty)
        #expect(firstWritten == BundledContentTests.graftKey)
        // Laid out on a 390 phone with the rows at their minimum (spec 6): 34 to the first post,
        // per stage 96 to its first stop then 124 per stop, 104 from a stage's last stop to the
        // next post, 110 to the flag, 54 under it. The canvas's 3 stages (5 + 6 + 6) were 2430;
        // SK-064's 3 stages (5 + 5 + 4): 34 + (592 + 592 + 468) + 2 × 104 + 110 + 54 = 2058.
        let map = JourneyMapGeometry.layout(discoverer.map(\.item), width: 390)
        #expect(map.size.height == 2058)
    }

    /// The map's VoiceOver label is the topic's name then its state: ". " between them, but no
    /// extra full stop after a name that ends a sentence (22/11: "Cây sống thế nào?. Sắp có").
    @Test func spokenNameTakesNoSecondMark() {
        #expect(SpokenJoin.sentence("Đá và đất") == "Đá và đất. ")
        #expect(SpokenJoin.sentence("Cây sống thế nào?") == "Cây sống thế nào? ")
        #expect(SpokenJoin.sentence("How plants live?") == "How plants live? ")
        #expect(SpokenJoin.sentence("Wow!") == "Wow! ")
        #expect(SpokenJoin.sentence("The end.") == "The end. ")
        #expect(SpokenJoin.sentence("Và rồi…") == "Và rồi… ")
        #expect(SpokenJoin.sentence("Is Na right?\u{201D}") == "Is Na right?\u{201D} ", "a closing quote after the mark")
        #expect(SpokenJoin.sentence("Đá và đất  ") == "Đá và đất. ", "trailing spaces dropped")
        #expect(SpokenJoin.sentence("Earth's surface: volcanoes, earthquakes and oceans") == "Earth's surface: volcanoes, earthquakes and oceans. ")
        #expect(SpokenJoin.sentence("") == "")
        // Every Discoverer title of the syllabus that ends with "?" takes no second mark.
        let syllabus = BundledContent.bundledSyllabus()
        for topic in syllabus?.topics(for: .discoverer) ?? [] {
            for title in [topic.title.en, topic.title.vi].compactMap({ $0 }) {
                #expect(!SpokenJoin.sentence(title).contains("?."), "\(topic.key): \(title)")
            }
        }
    }

    /// A topic's seal is stamped in only the first time Home shows it done: nothing at the first
    /// look (launch), a topic done since then once, and not again after Home has shown it.
    @Test func sealStampsOnce() throws {
        let app = AppModel(store: nil, library: .empty)
        let a1 = UUID(), a2 = UUID(), b1 = UUID()
        func topic(_ key: String, _ number: Int, _ ids: [UUID]) throws -> JourneyTopic {
            let lessons = try ids.enumerated().map { index, id in
                JourneyLesson(
                    number: index + 1, title: Syllabus.Title(en: "Lesson \(index + 1)", vi: nil),
                    lesson: try JourneyProgressAppTests.copyOfLessonOne(id: id)
                )
            }
            return JourneyTopic(
                ageGroup: .discoverer, key: key, number: number, title: Syllabus.Title(en: key, vi: nil),
                strand: .earthSky, level: 3, content: nil, lessons: lessons
            )
        }
        let topics = [try topic("a", 1, [a1, a2]), try topic("b", 2, [b1])]
        let aDone = JourneyProgress(topics: topics, progress: LessonProgressSnapshot(bestStars: [a1: 3, a2: 3]))
        #expect(app.freshlyDoneTopics(in: aDone).isEmpty, "first look: what is done is taken as seen")
        let bDone = JourneyProgress(topics: topics, progress: LessonProgressSnapshot(bestStars: [a1: 3, a2: 3, b1: 2]))
        #expect(app.freshlyDoneTopics(in: bDone) == ["b"], "B done since")
        #expect(app.freshlyDoneTopics(in: bDone) == ["b"], "stable until Home leaves")
        app.markDoneShown(bDone)
        #expect(app.freshlyDoneTopics(in: bDone).isEmpty)
    }
}
