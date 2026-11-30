import DesignSystem
import Foundation
import LessonEngine

/// SK-084: the hint ladder of one Explorer question (Discoverer and Scientist keep their button,
/// SK-026), without SwiftUI so it is unit-tested.
///
/// 1. The question plays when it opens (`LessonPlayerView`).
/// 2. No touch for `idleHintSeconds` while nothing is said: the question again, then `hint`.
///    Words only, once per question.
/// 3. A wrong try with a try left: `feedback` + `hint` (as before); once those words are over the
///    right answer bounces softly (bậc 1).
/// 4. Out of tries (wrong twice; true / false once): the right answer lifts and bounces (bậc 2),
///    the app says its name, then `explanation_wrong`. A tap on it goes on, not scored; a tap on
///    another card only says its name.
/// 5. Right (any try): as before, no hint.
/// The right answer comes from the question's `correct` (no content field).
struct ExplorerHintLadder: Equatable, Sendable {
    /// Seconds without a touch, while the mascot is silent, before the idle hint (đ: 8).
    static let idleHintSeconds: TimeInterval = 8
    /// The soft bounce waits for the words after a wrong try; when nothing is heard (no clip,
    /// VoiceOver) it starts after this much (designer §5: 1.6 s, as the canvas).
    static let softFallbackSeconds: TimeInterval = 1.6
    /// The longest wait for those words, so a clip that never ends cannot hold the hint back.
    static let softMaxWaitSeconds: TimeInterval = 20

    /// The idle hint was said on this question.
    private(set) var idleSaid = false
    /// The number of tries when the words after the last wrong try ended: bậc 1 shows while the
    /// tries are still that many.
    private(set) var softAfterTries: Int?

    /// Whether the idle clock runs: the question is not done, no card is being named, the mascot
    /// is silent, the child is not dragging, the app is in front, and the idle hint is not used.
    func idleClockRuns(status: QuestionStatus, naming: Bool, speaking: Bool, dragging: Bool, active: Bool) -> Bool {
        !idleSaid && !status.isDone && !naming && !speaking && !dragging && active
    }

    /// The idle clock ran out: `true` when the question and the hint are to be said now (once).
    mutating func idleRanOut(status: QuestionStatus) -> Bool {
        guard !idleSaid, !status.isDone else { return false }
        idleSaid = true
        return true
    }

    /// The words after the wrong try that made `tries` tries are over (or the fallback passed).
    mutating func wrongTryWordsEnded(tries: Int, status: QuestionStatus) {
        guard case .retry = status else { return }
        softAfterTries = tries
    }

    /// How loud the hint on the right answer is now. While a tapped card is being named the
    /// cards keep their look (no hint).
    func level(status: QuestionStatus, tries: Int, naming: Bool) -> ChoiceHintLevel {
        if naming { return .off }
        switch status {
        case .open: return .off
        case .retry: return softAfterTries == tries ? .soft : .off
        case .done(let correct, _, _): return correct ? .off : .strong
        }
    }

    /// What a tap on a card does.
    enum Tap: Equatable, Sendable {
        /// A try, scored (the question is open or has a try left).
        case answer
        /// Out of tries, the right answer: go on to the next step, not scored.
        case goOn
        /// Out of tries, another card: its name only, no wrong feedback.
        case nameOnly
        /// Nothing (a card already tried while a try is left, a question answered right).
        case none
    }

    static func tap(isCorrect: Bool, alreadyTried: Bool, status: QuestionStatus) -> Tap {
        switch status {
        case .open, .retry: alreadyTried ? .none : .answer
        case .done(let correct, _, _):
            if correct { .none } else { isCorrect ? .goOn : .nameOnly }
        }
    }
}
