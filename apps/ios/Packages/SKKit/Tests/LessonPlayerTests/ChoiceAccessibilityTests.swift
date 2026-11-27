import ContentModel
import Foundation
import Profiles
import Testing
@testable import LessonPlayer

/// SK-054 (phương án A): the VoiceOver words of an Explorer picture choice, and the question
/// picture that is never drawn (nor read) when every choice has a picture.
@MainActor
struct ChoiceAccessibilityTests {
    // "Which plant is old?" of *Lớn lên* bài 1 q5 (SK-053): the label gives the answer away, the alt does not.
    let label = Spoken(en: "old tree", vi: "cây già")
    let alt = BilingualText(en: "A big tree with many roots", vi: "Cây to có nhiều rễ")

    @Test(arguments: [LanguageMode.bilingual, .enFirst, .viFirst])
    func altBeforeTheAnswerLabelAfter(mode: LanguageMode) {
        let before = ChoiceAccessibility.label(label: label, alt: alt, answered: false, mode: mode)
        let after = ChoiceAccessibility.label(label: label, alt: alt, answered: true, mode: mode)
        #expect(before == mode.sentence(Spoken(en: alt.en, vi: alt.vi)))
        #expect(after == mode.sentence(label))
        #expect(!before.contains("old"), "no answer word before the answer: \(before)")
        #expect(!before.contains("già"))
        switch mode {
        case .viFirst: #expect(before == alt.vi)
        case .bilingual, .enFirst: #expect(before == alt.en, "Cả hai reads English, like the label (Quyết định 4)")
        }
    }

    @Test func noAltFallsBackToTheLabel() {
        #expect(ChoiceAccessibility.label(label: label, alt: nil, answered: false, mode: .bilingual) == "old tree")
    }

    static func options(allPictures: Bool) throws -> [QuizItem.ChoiceOption] {
        let json = """
        [{"key": "a", "label": {"en": "a", "vi": "a"}, "correct": true, "image": {"alt": {"en": "A", "vi": "A"}}},
         {"key": "b", "label": {"en": "b", "vi": "b"}, "correct": false\(allPictures ? #", "image": {"alt": {"en": "B", "vi": "B"}}"# : "")}]
        """
        return try JSONDecoder().decode([QuizItem.ChoiceOption].self, from: Data(json.utf8))
    }

    static func single(allPictures: Bool) throws -> QuizItem.Answer {
        let options = try options(allPictures: allPictures)
        let data = try JSONEncoder().encode(["options": options])
        return .singleChoice(try JSONDecoder().decode(QuizItem.SingleChoice.self, from: data))
    }

    /// Every choice has a picture: the question picture (the "bamboo fence" stand-in) is not
    /// drawn, so VoiceOver cannot read its `alt`, in Explorer and Discoverer.
    @Test func questionPictureHiddenWhenEveryChoiceHasOne() throws {
        let all = try Self.single(allPictures: true)
        let some = try Self.single(allPictures: false)
        #expect(!QuestionPicture.explorerShows(all))
        #expect(QuestionPicture.explorerShows(some))
        #expect(QuestionPicture.discoverer(all) == nil)
        #expect(QuestionPicture.discoverer(some) == .withCards)
    }

    /// The real Explorer lessons of the iOS fixture: each single choice with every picture hides
    /// the question picture.
    @Test func fixtureQuestions() throws {
        let lesson = try ExplorerTests.lesson()
        for item in lesson.warmup + lesson.quiz {
            guard case .singleChoice(let choice) = item.answer else { continue }
            let every = choice.options.allSatisfy { $0.image != nil }
            #expect(QuestionPicture.explorerShows(item.answer) == !every, "\(item.key)")
        }
    }
}

/// SK-071 tester đợt 2: a content name inside a VoiceOver label (basket, "Put in…", tray
/// "Remove…"): English first, then the name shown when it is another language. Never only the
/// Vietnamese name inside an English frame ("Biết đi, has con mèo").
struct SpokenNameTests {
    let walks = Spoken(en: "Walks", vi: "Biết đi")

    @Test func bilingualAndVietnameseReadEnglishThenTheShownName() {
        #expect(LanguageMode.bilingual.spokenName(walks) == "Walks, Biết đi")
        #expect(LanguageMode.viFirst.spokenName(walks) == "Walks, Biết đi")
    }

    @Test func englishReadsTheNameOnce() {
        #expect(LanguageMode.enFirst.spokenName(walks) == "Walks")
        #expect(LanguageMode.bilingual.spokenName(Spoken(en: "Rice", vi: "Rice")) == "Rice")
    }
}
