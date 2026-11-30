import ContentModel
import DesignSystem
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

/// SK-084: the hint ladder of an Explorer question (`ExplorerHintLadder`), on the statuses the
/// session gives for the iOS Explorer fixture with `content/rules.json › explorer`
/// (`max_tries` 2, true / false 1).
@MainActor
struct ExplorerHintTests {
    let directory = FileManager.default.temporaryDirectory.appendingPathComponent("ExplorerHintTests-\(UUID().uuidString)")

    func session(_ presentation: LessonPresentation = .explorer) throws -> LessonSession {
        LessonSession(
            lesson: try ExplorerTests.lesson(), rules: try ExplorerTests.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: .bilingual, voiceMode: .both, presentation: presentation),
            store: AttemptStore(directory: directory)
        )
    }

    private func item(_ session: LessonSession, _ format: String) throws -> QuizItem {
        try #require(session.quizItems.first { $0.format == format })
    }

    private func choice(_ item: QuizItem) throws -> (right: String, wrong: [String]) {
        guard case .singleChoice(let choice) = item.answer else { throw Failure("not a single choice") }
        let right = try #require(choice.options.first { $0.correct }?.key)
        return (right, choice.options.filter { !$0.correct }.map(\.key))
    }

    struct Failure: Error, CustomStringConvertible {
        let description: String
        init(_ description: String) { self.description = description }
    }

    // MARK: Idle (bậc 0)

    @Test func idleSaysTheHintOncePerQuestionWordsOnly() {
        var ladder = ExplorerHintLadder()
        #expect(ExplorerHintLadder.idleHintSeconds == 8)
        #expect(ladder.idleClockRuns(status: .open, naming: false, speaking: false, dragging: false, active: true))
        let first = ladder.idleRanOut(status: .open)
        #expect(first)
        // Words only: the cards do not move.
        #expect(ladder.level(status: .open, tries: 0, naming: false) == .off)
        // Once per question.
        #expect(!ladder.idleClockRuns(status: .open, naming: false, speaking: false, dragging: false, active: true))
        let second = ladder.idleRanOut(status: .open)
        #expect(!second)
    }

    @Test func idleClockStopsWhileSpeakingDraggingInTheBackgroundOrDone() {
        let ladder = ExplorerHintLadder()
        #expect(!ladder.idleClockRuns(status: .open, naming: false, speaking: true, dragging: false, active: true))
        #expect(!ladder.idleClockRuns(status: .open, naming: false, speaking: false, dragging: true, active: true))
        #expect(!ladder.idleClockRuns(status: .open, naming: false, speaking: false, dragging: false, active: false))
        #expect(!ladder.idleClockRuns(status: .open, naming: true, speaking: false, dragging: false, active: true))
        let done = QuestionStatus.done(correct: true, firstTry: true, last: .selected("a"))
        #expect(!ladder.idleClockRuns(status: done, naming: false, speaking: false, dragging: false, active: true))
        var fresh = ExplorerHintLadder()
        let fired = fresh.idleRanOut(status: done)
        #expect(!fired)
    }

    // MARK: Ladder on a real question

    @Test func singleChoiceWrongOnceIsSoftAfterTheWordsWrongTwiceIsStrongRightIsOff() throws {
        let session = try session()
        let item = try item(session, "single_choice")
        let keys = try choice(item)
        var ladder = ExplorerHintLadder()

        let afterOne = session.submit(.selected(keys.wrong[0]), for: item, in: .quiz)
        #expect(afterOne.isRetry)
        // While the name is read, and before the words are over: no hint yet.
        #expect(ladder.level(status: afterOne, tries: 1, naming: true) == .off)
        #expect(ladder.level(status: afterOne, tries: 1, naming: false) == .off)
        ladder.wrongTryWordsEnded(tries: 1, status: afterOne)
        #expect(ladder.level(status: afterOne, tries: 1, naming: false) == .soft)

        let afterTwo = session.submit(.selected(keys.wrong[1]), for: item, in: .quiz)
        #expect(afterTwo == .done(correct: false, firstTry: false, last: .selected(keys.wrong[1])))
        #expect(ladder.level(status: afterTwo, tries: 2, naming: false) == .strong)

        // Right on the second try: no hint.
        let other = try self.session()
        let second = try self.item(other, "single_choice")
        var fresh = ExplorerHintLadder()
        let retry = other.submit(.selected(keys.wrong[0]), for: second, in: .quiz)
        fresh.wrongTryWordsEnded(tries: 1, status: retry)
        let right = other.submit(.selected(keys.right), for: second, in: .quiz)
        #expect(right == .done(correct: true, firstTry: false, last: .selected(keys.right)))
        #expect(fresh.level(status: right, tries: 2, naming: false) == .off)
    }

    @Test func trueFalseWrongOnceGoesStraightToStrong() throws {
        let session = try session()
        let item = try item(session, "true_false")
        guard case .trueFalse(let tf) = item.answer else { Issue.record("not true / false"); return }
        let ladder = ExplorerHintLadder()
        let after = session.submit(.value(!tf.answer), for: item, in: .quiz)
        #expect(after == .done(correct: false, firstTry: false, last: .value(!tf.answer)))
        #expect(ladder.level(status: after, tries: 1, naming: false) == .strong)
    }

    @Test func softHintOnlyForTheTryWhoseWordsEnded() {
        var ladder = ExplorerHintLadder()
        let retry = QuestionStatus.retry(last: .selected("a"))
        ladder.wrongTryWordsEnded(tries: 1, status: retry)
        #expect(ladder.level(status: retry, tries: 1, naming: false) == .soft)
        // A later wrong try (three tries allowed) waits for its own words.
        #expect(ladder.level(status: retry, tries: 2, naming: false) == .off)
        // Words "ending" outside a retry change nothing.
        var other = ExplorerHintLadder()
        other.wrongTryWordsEnded(tries: 0, status: .open)
        #expect(other.softAfterTries == nil)
    }

    // MARK: Taps out of tries

    @Test func outOfTriesTheRightCardGoesOnOthersOnlySayTheirName() throws {
        let session = try session()
        let item = try item(session, "single_choice")
        let keys = try choice(item)
        session.submit(.selected(keys.wrong[0]), for: item, in: .quiz)
        let done = session.submit(.selected(keys.wrong[1]), for: item, in: .quiz)
        #expect(ExplorerHintLadder.tap(isCorrect: true, alreadyTried: false, status: done) == .goOn)
        #expect(ExplorerHintLadder.tap(isCorrect: false, alreadyTried: true, status: done) == .nameOnly)
        // Open and retry: a try; a card already tried takes no tap; right: nothing.
        #expect(ExplorerHintLadder.tap(isCorrect: false, alreadyTried: false, status: .open) == .answer)
        #expect(ExplorerHintLadder.tap(isCorrect: false, alreadyTried: true, status: .retry(last: .selected(keys.wrong[0]))) == .none)
        #expect(ExplorerHintLadder.tap(isCorrect: true, alreadyTried: true, status: .done(correct: true, firstTry: true, last: .selected(keys.right))) == .none)
    }

    /// Going on from bậc 2 is not a try: the question stays wrong, the stars do not change.
    @Test func goingOnOutOfTriesScoresNothing() throws {
        let session = try session()
        let item = try item(session, "single_choice")
        let keys = try choice(item)
        session.submit(.selected(keys.wrong[0]), for: item, in: .quiz)
        session.submit(.selected(keys.wrong[1]), for: item, in: .quiz)
        let triesBefore = session.tries(for: item, in: .quiz)
        let scoreBefore = session.itemScore(of: item, in: .quiz)
        // What the screen does on `.goOn`: the next step, no `submit`.
        session.advance()
        #expect(session.tries(for: item, in: .quiz) == triesBefore)
        #expect(session.itemScore(of: item, in: .quiz) == scoreBefore)
        #expect(session.itemScore(of: item, in: .quiz)?.finalCorrect == false)
        // A late tap the engine sees after done changes nothing either.
        #expect(session.submit(.selected(keys.right), for: item, in: .quiz).isDone)
        #expect(session.tries(for: item, in: .quiz) == triesBefore)
    }

    // MARK: Words

    @Test func outOfTriesTheExplorerNamesTheRightAnswerBeforeTheExplanation() throws {
        let session = try session()
        let item = try item(session, "single_choice")
        let keys = try choice(item)
        guard case .singleChoice(let choice) = item.answer else { return }
        let rightLabel = try #require(choice.options.first { $0.correct }?.label)
        let wrongFeedback = choice.options.first { $0.key == keys.wrong[1] }?.feedback
        let done = QuestionStatus.done(correct: false, firstTry: false, last: .selected(keys.wrong[1]))
        let lines = LessonSession.explorerLine(item, status: done, namesAnswer: true)
        #expect(lines == [wrongFeedback, rightLabel, item.explanationWrong].compactMap { $0 })
        // Discoverer (and the default) keep the lines of SK-044.
        #expect(LessonSession.explorerLine(item, status: done) == LessonSession.resultLines(item, correct: false, last: .selected(keys.wrong[1])))
        // The utterance after the last wrong tap carries the right name too.
        let words = session.explorerAnswerUtterance(item, name: nil, status: done, namesAnswer: true)
        #expect(words == session.utterance(words.id, list: lines))
    }

    @Test func idleLinesAreTheQuestionThenTheHint() throws {
        let session = try session()
        let item = try item(session, "single_choice")
        #expect(LessonSession.explorerIdleLines(item) == LessonSession.questionSpoken(item) + [item.hint])
        #expect(session.explorerIdleUtterance(item).id == "explorer.\(item.key).idle")
    }

    @Test func rightAnswerNameByFormat() throws {
        let session = try session()
        let tfItem = try item(session, "true_false")
        guard case .trueFalse(let tf) = tfItem.answer else { return }
        #expect(LessonSession.rightAnswerName(tfItem) == LessonSession.answerName(tfItem, value: tf.answer))
        #expect(LessonSession.rightAnswerName(try item(session, "order_sequence")) == nil)
    }

    // MARK: Order board

    @Test func orderHintGoesToTheCardOfTheNextEmptyPlace() {
        let answer = ["egg", "chick", "hen"]
        #expect(ExplorerOrderBoard.hintedCard(answer: answer, slots: [nil, nil, nil]) == "egg")
        #expect(ExplorerOrderBoard.hintedCard(answer: answer, slots: ["egg", nil, nil]) == "chick")
        #expect(ExplorerOrderBoard.hintedCard(answer: answer, slots: ["egg", "chick", "hen"]) == nil)
        #expect(ExplorerOrderBoard.firstWrongPlace(answer: answer, lastTry: ["egg", "hen", "chick"]) == 1)
        #expect(ExplorerOrderBoard.firstWrongPlace(answer: answer, lastTry: ["hen", "egg", "chick"]) == 0)
        #expect(ExplorerOrderBoard.firstWrongPlace(answer: answer, lastTry: answer) == nil)
    }

    // MARK: Design system numbers

    @Test func hintMotionNumbersAreTheDesignersTable() {
        #expect(abs(ChoiceHintMotion.seriesDuration(.soft) - 0.75) < 0.0001)
        #expect(abs(ChoiceHintMotion.seriesDuration(.strong) - 1.0) < 0.0001)
        #expect(ChoiceHintMotion.softScale == 1.06)
        #expect(ChoiceHintMotion.strongScale == 1.10)
        #expect(ChoiceHintMotion.strongRepeat == 4)
        #expect(ChoiceHintMotion.lift == 6)
        // Reduce Motion: bậc 1 only changes the paper; bậc 2 the paper and the lower layer.
        #expect(ChoiceHintLook.fill(.soft, reduced: false) == nil)
        #expect(ChoiceHintLook.fill(.soft, reduced: true) != nil)
        #expect(ChoiceHintLook.fill(.strong, reduced: false) == ChoiceHintLook.fill(.strong, reduced: true))
        #expect(ChoiceHintLook.shadow(.soft) == nil)
        #expect(ChoiceHintLook.shadow(.strong)?.layers.first?.y == 7)
    }

    @Test func stillHandFingertipSitsWhereTheDesignerPutIt() throws {
        let card = CGSize(width: 345, height: 128)
        let place = try #require(ChoiceHintMotion.handPlacement(in: card, hand: .trailing, scale: 1))
        #expect(place.fingertip == CGPoint(x: 345 - 76, y: 64 + 3))
        // The image's centre puts its fingertip (26, 5) on that point.
        #expect(place.center.x - 34 + 26 == place.fingertip.x)
        #expect(place.center.y - 44.5 + 5 == place.fingertip.y)
        #expect(ChoiceHintMotion.handPlacement(in: card, hand: .none, scale: 1) == nil)
        let ipad = try #require(ChoiceHintMotion.handPlacement(in: card, hand: .trailing, scale: 1.33))
        #expect(abs(ipad.fingertip.x - (345 - 76 * 1.33)) < 0.001)
    }

    /// SK-084 tester 29/11 finding 3: on an `order_sequence` place (≈ 96) the still hand is
    /// sized to the place and stays inside it; on a card `.fitted` is never bigger than `.trailing`.
    /// Designer SK-080 29/11 A4: 44 % of the shorter side, bottom right corner, 6 inside.
    @Test func fittedHandStaysInsideASmallPlace() throws {
        let place = CGSize(width: 96, height: 96)
        let scale = ChoiceHintMotion.handScale(in: place, hand: .fitted, scale: 1)
        #expect(scale < 1)
        #expect(abs(ChoiceHintMotion.handSize.height * scale - 96 * 0.44) < 0.001, "hand 42 high on a 96 place")
        let spot = try #require(ChoiceHintMotion.handPlacement(in: place, hand: .fitted, scale: 1))
        let half = CGSize(width: ChoiceHintMotion.handSize.width * scale / 2, height: ChoiceHintMotion.handSize.height * scale / 2)
        #expect(spot.center.x - half.width >= 0 && spot.center.x + half.width <= place.width + 0.001)
        #expect(spot.center.y - half.height >= 0 && spot.center.y + half.height <= place.height + 0.001)
        #expect(abs(spot.center.x + half.width - 90) < 0.001 && abs(spot.center.y + half.height - 90) < 0.001, "bottom right, 6 inside")
        #expect(abs(spot.fingertip.x - 70) < 0.5 && abs(spot.fingertip.y - 50) < 0.5, "designer: fingertip (70, 50)")
        // Never under 36 high, never over the full hand.
        #expect(abs(ChoiceHintMotion.handSize.height * ChoiceHintMotion.handScale(in: CGSize(width: 60, height: 60), hand: .fitted, scale: 1) - 36) < 0.001)
        let card = CGSize(width: 345, height: 300)
        #expect(ChoiceHintMotion.handScale(in: card, hand: .fitted, scale: 1) == 1)
        #expect(ChoiceHintMotion.handScale(in: card, hand: .trailing, scale: 1.33) == 1.33)
    }
}
