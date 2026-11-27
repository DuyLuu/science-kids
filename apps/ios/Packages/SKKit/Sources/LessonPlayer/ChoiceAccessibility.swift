import ContentModel
import Foundation
import Profiles

/// SK-054 (phương án A, PM 27/11): what VoiceOver says on an Explorer picture choice. Before the
/// child answers, the picture's `alt` (written not to give the answer away: "A big tree with many
/// roots", not "old tree"); once the card is answered (tried, or the question is done), its
/// `label`, as before. Both in the sentence language of the mode (Quyết định 4: "Cả hai" reads
/// English, like the label). A choice without `alt` (not in shipped content: SK-033 asks one for
/// every picture) falls back to its label.
public enum ChoiceAccessibility {
    public static func label(label: Spoken, alt: BilingualText?, answered: Bool, mode: LanguageMode) -> String {
        guard !answered, let alt else { return mode.sentence(label) }
        return mode.sentence(Spoken(en: alt.en, vi: alt.vi))
    }
}

/// SK-054 (27/11): the question's own picture is drawn only where the answers have none, so a
/// question whose every choice has a picture shows (and VoiceOver reads) none of it — the
/// "bamboo fence" stand-in of the Explorer lessons included.
public enum QuestionPicture {
    /// Explorer (`ExplorerQuestionStep`): single choice and order cards with every picture hide it;
    /// true / false keeps it.
    public static func explorerShows(_ answer: QuizItem.Answer) -> Bool {
        switch answer {
        case .singleChoice(let choice): choice.options.contains { $0.image == nil }
        case .orderSequence(let order): order.items.contains { $0.image == nil }
        default: true
        }
    }

    /// Discoverer (`DiscovererQuestionStep`): which picture it shows, if any.
    public enum Discoverer: Equatable, Sendable {
        case photo, withCards, chart
    }

    public static func discoverer(_ answer: QuizItem.Answer) -> Discoverer? {
        switch answer {
        case .trueFalse: .photo
        case .singleChoice(let choice) where choice.options.contains { $0.image == nil }: .withCards
        case .multiChoice(let choice) where choice.options.contains { $0.image == nil }: .withCards
        case .orderSequence(let order) where order.items.contains { $0.image == nil }: .withCards
        case .pictureBarChart: .chart
        default: nil
        }
    }
}
