import ContentModel
import LessonEngine

/// Whether the check button of a `multi_choice` takes a tap (SK-213), without SwiftUI. Same rule
/// as the web (`apps/web/src/features/quiz/choices.tsx`, decision of SK-205).
///
/// After a wrong try the right cards stay picked, so a second quick tap used to spend the last try.
/// The picks still the very ones checked would be wrong again: the button waits for another
/// choice. Picks that changed (the wrong card was taken out) can be checked as they are, once a
/// double tap is past. Neither tells the child whether the picks are now complete.
enum MultiCheck {
    enum Lock: Hashable {
        case nothingChosen
        /// The picks are those of the last try.
        case sameAsLastTry
        /// Right after a try (`recheck`).
        case settling
    }

    /// How long the button waits after a try (web: `RECHECK_MS`).
    static let recheck: Duration = .milliseconds(800)

    /// Why the button takes no tap, `nil` when it does. `settling`: a try was made less than
    /// `recheck` ago.
    static func lock(chosen: [String], tries: [Try], settling: Bool) -> Lock? {
        if chosen.isEmpty { return .nothingChosen }
        if case .selectedSet(let last)? = tries.last, Set(last) == Set(chosen) { return .sameAsLastTry }
        return settling ? .settling : nil
    }

    /// The cards still chosen while a try is left: the right ones of the last try (web:
    /// `keptRight`). Same after the wrong try and when the lesson is opened again (SK-215): the
    /// tries are in the progress file, the picks are not. Nothing before a try or once done.
    static func kept(_ item: QuizItem, status: QuestionStatus) -> [String] {
        guard case .multiChoice(let choice) = item.answer, case .retry(last: .selectedSet(let last)) = status else { return [] }
        let right = Set(choice.options.filter(\.correct).map(\.key))
        return last.filter(right.contains)
    }

    /// What VoiceOver says of the locked button: the question's rule, after "Not yet" once a try
    /// was wrong; `nil` when the button is open.
    static func hint(_ lock: Lock?, tried: Bool, wrong: String, rule: String) -> String? {
        guard lock != nil else { return nil }
        return tried ? "\(wrong). \(rule)" : rule
    }
}
