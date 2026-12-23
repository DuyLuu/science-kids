import ContentKit
import ContentModel
import Foundation
import Profiles
import Testing
@testable import LessonPlayer

/// SK-214: the rule printed under a multi choice (iPad) is the question's own `instruction`, the
/// words its voice says first, in the language of the lesson.
@MainActor
@Suite struct MultiInstructionTests {
    static func fixture() throws -> Lesson {
        try ContentDecoder().decodeLesson(from: Data(contentsOf: Repo.find(
            "apps/ios/TestContent/discoverer/fixture-discoverer-multi/01-fixture-discoverer-multi-lesson.json"
        )))
    }

    @Test func theQuestionsWordsInTheLessonsLanguage() throws {
        let lesson = try Self.fixture()
        let own = lesson.warmup[0]
        #expect(LanguageMode.bilingual.instruction(of: own) == "Pick the right answer or answers.")
        #expect(LanguageMode.enFirst.instruction(of: own) == "Pick the right answer or answers.")
        #expect(LanguageMode.viFirst.instruction(of: own) == "Chọn đáp án đúng, có thể hơn một.")
        for mode in LanguageMode.allCases {
            #expect(mode.instruction(of: lesson.warmup[1]) == nil, "no instruction: the app's line")
        }
    }

    /// Every multi choice of the built pack prints what its voice says first.
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func everyPackQuestionPrintsWhatIsRead() async throws {
        let library = try await EmbeddedPack.library()
        var seen: [String: Int] = [:]
        var without: [String] = []
        for topic in library.topics {
            for lesson in topic.lessons {
                for item in lesson.warmup + lesson.quiz where item.format == "multi_choice" {
                    let read = try #require(LessonSession.questionSpoken(item).first)
                    for mode in LanguageMode.allCases {
                        guard let printed = mode.instruction(of: item) else {
                            without.append("\(lesson.slug)/\(item.key)")
                            continue
                        }
                        #expect(printed == mode.sentence(read), "\(lesson.slug)/\(item.key), \(mode.rawValue)")
                        seen["\(topic.topic.ageGroup): \(printed)", default: 0] += 1
                    }
                }
            }
        }
        print("SK-214 multi_choice instructions: \(seen.sorted { $0.key < $1.key }); without: \(without)")
        #expect(!seen.isEmpty)
    }
}
