import ContentModel
import LessonEngine

// Content → engine: the engine has its own types with keys only (SK-010); text stays in the content.

extension QuizItem.Answer {
    /// The answer as `scoreItem` reads it; `nil` for a format this app cannot show or score.
    public var scoringItem: ScoringItem? {
        switch self {
        case .singleChoice(let choice):
            return .singleChoice(options: choice.options.map { ScoringOption(key: $0.key, correct: $0.correct) })
        case .multiChoice(let choice):
            return .multiChoice(options: choice.options.map { ScoringOption(key: $0.key, correct: $0.correct) })
        case .trueFalse(let item):
            return .trueFalse(answer: item.answer)
        case .fillBlankBank(let item):
            return .fillBlankBank(bank: item.bank.map(\.key), answers: item.answers)
        case .orderSequence(let item):
            return .orderSequence(items: item.items.map(\.key), answer: item.answer)
        case .pictureBarChart(let item):
            return .pictureBarChart(options: item.options.map { ScoringOption(key: $0.key, correct: $0.correct) })
        case .arrangeBoard(let board):
            return .arrangeBoard(answer: board.answerBoard)
        case .unknown:
            return nil
        }
    }

    /// Formats with a renderer in this build for the Discoverer screens (SK-012; SK-043 A2 adds
    /// `order_sequence` and `picture_bar_chart`, whose `options[i]` answers `chart.bars[i]`, dev
    /// 14/11). A format of a later schema is left out.
    public var hasRenderer: Bool {
        hasRenderer(for: .discoverer)
    }

    /// Formats each presentation can show (SK-040). Explorer shows the three formats of
    /// `rules.explorer.authoring.quiz_formats` (`single_choice`, `true_false`, `order_sequence`);
    /// any other format in an Explorer lesson is left out like an unknown one.
    public func hasRenderer(for presentation: LessonPresentation) -> Bool {
        switch (presentation, self) {
        case (.discoverer, .singleChoice), (.discoverer, .multiChoice), (.discoverer, .trueFalse), (.discoverer, .fillBlankBank), (.discoverer, .orderSequence), (.discoverer, .pictureBarChart):
            true
        case (.explorer, .singleChoice), (.explorer, .trueFalse), (.explorer, .orderSequence):
            true
        // SK-080 đợt 1: the Discoverer question board (ráp rồi chấm). Explorer's question board
        // (one place at a time, scored silently) is not in this build: left out with a log, and
        // `build` keeps the Explorer column of `arrange_board` empty (dev).
        case (.discoverer, .arrangeBoard(let board)):
            board.isPlayable
        default:
            false
        }
    }
}
