import AudioKit
import ContentModel
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

/// SK-076 mục C: Discoverer's Học shows and reads `fact` ("Bé có biết?") like Explorer; a group
/// without one reads its examples as before; Scientist does not change.
@MainActor
struct LearnFactDiscovererTests {
    static func discovererLesson(facts: Bool) throws -> Lesson {
        try Repo.lesson { object in
            if facts { LearnListenGateTests.addFacts(&object) }
            object = LessonSpeechTests.voice(object, vietnamese: true) as? [String: Any] ?? object
        }
    }

    func session(_ lesson: Lesson, voice: VoiceMode, mode: LanguageMode, ageGroup: String = "discoverer") throws -> LessonSession {
        LessonSession(
            lesson: lesson, rules: try Repo.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: mode,
                           voiceMode: voice, presentation: .discoverer, ageGroup: ageGroup),
            store: nil
        )
    }

    @Test func switchIsOnForExplorerAndDiscoverer() {
        #expect(LearnFact.isOn(forAgeGroup: "explorer"))
        #expect(LearnFact.isOn(forAgeGroup: "discoverer"))
        #expect(!LearnFact.isOn(forAgeGroup: "scientist"))
        #expect(!LearnFact.isOn(forAgeGroup: "martian"))
    }

    @Test func groupSpokenWithAndWithoutFact() throws {
        let with = try Self.discovererLesson(facts: true)
        let without = try Self.discovererLesson(facts: false)
        guard case .exploreGroups(let a) = try #require(with.learn.first),
              case .exploreGroups(let b) = try #require(without.learn.first) else {
            Issue.record("no explore_groups")
            return
        }
        let group = a.groups[0]
        let fact = try #require(group.fact)
        #expect(LessonSession.groupSpoken(group, readsFact: true) == [group.label, group.sentence, fact])
        #expect(LessonSession.groupSpoken(group, readsFact: false) == [group.label, group.sentence] + group.examples)
        let plain = b.groups[0]
        #expect(plain.fact == nil)
        #expect(LessonSession.groupSpoken(plain, readsFact: true) == [plain.label, plain.sentence] + plain.examples)
    }

    /// The three language modes (with their usual voice): the fact's clips follow the voice like
    /// every other line; the examples are never read when a fact is there.
    @Test(arguments: [(LanguageMode.bilingual, VoiceMode.both), (.enFirst, .en), (.viFirst, .vi)])
    func discovererReadsTheFact(mode: LanguageMode, voice: VoiceMode) throws {
        let with = try session(Self.discovererLesson(facts: true), voice: voice, mode: mode)
        let group = try #require(with.exploreBlock?.groups.first)
        let fact = try #require(group.fact)
        #expect(with.showsLearnFact)
        let utterance = with.explorerGroupUtterance(group)
        #expect(utterance == with.utterance("learn.explore.\(group.key)", list: [group.label, group.sentence, fact]))
        let texts = utterance.clips.map(\.text)
        if voice != .vi { #expect(texts.contains(fact.en)) }
        if voice != .en { #expect(texts.contains(fact.vi)) }
        #expect(!texts.contains { text in group.examples.contains { $0.en == text || $0.vi == text } })
        #expect(with.spokenShown(on: .learn).contains(fact))

        let without = try session(Self.discovererLesson(facts: false), voice: voice, mode: mode)
        let plain = try #require(without.exploreBlock?.groups.first)
        #expect(without.explorerGroupUtterance(plain) == without.utterance("learn.explore.\(plain.key)", list: [plain.label, plain.sentence] + plain.examples))
    }

    @Test func scientistKeepsTheExamples() throws {
        let scientist = try session(Self.discovererLesson(facts: true), voice: .both, mode: .bilingual, ageGroup: "scientist")
        let group = try #require(scientist.exploreBlock?.groups.first)
        #expect(!scientist.showsLearnFact)
        #expect(scientist.explorerGroupUtterance(group) == scientist.utterance("learn.explore.\(group.key)", list: [group.label, group.sentence] + group.examples))
    }
}
