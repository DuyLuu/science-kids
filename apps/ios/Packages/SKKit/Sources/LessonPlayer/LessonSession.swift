import AudioKit
import ContentModel
import Foundation
import LessonEngine
import Observation
import os
import Profiles

/// Which part of the lesson a question belongs to: warmup is never scored, quiz is.
public enum QuestionPhase: String, Hashable, Sendable {
    case warmup
    case quiz
}

/// Where one question stands, derived from its tries with `scoreItem` (B4.4).
public enum QuestionStatus: Hashable, Sendable {
    /// No try yet.
    case open
    /// The last try was wrong and another try is allowed (`max_tries`): show the hint, "Thử lại".
    case retry(last: Try)
    /// Answered: right (on the first try or a later one), or wrong on the last allowed try.
    case done(correct: Bool, firstTry: Bool, last: Try)

    public var isDone: Bool {
        if case .done = self { return true }
        return false
    }

    /// The try to show on the answer cells, if any.
    public var lastTry: Try? {
        switch self {
        case .open: nil
        case .retry(let last): last
        case .done(_, _, let last): last
        }
    }
}

/// How a lesson is shown, from the age group of its topic (SK-026: the content's `age_group`, not
/// the profile's). Explorer (5–7) is the "no reading needed" quiz of SK-026 D1–D4: picture cards
/// with no text, tap to answer, the mascot reads every line, stars and a sticker without the
/// number right or XP. Scientist plays like Discoverer, with its own Đọc, Thí nghiệm and Câu
/// hỏi mở screens when the lesson has those blocks (SK-101).
public enum LessonPresentation: String, Hashable, Sendable {
    case discoverer
    case explorer

    public init(ageGroup: String) {
        self = ageGroup == "explorer" ? .explorer : .discoverer
    }
}

/// What the Reward screen shows, all from the engine.
public struct LessonSummary: Hashable, Sendable {
    public var score: LessonScore
    public var xp: XPAward
    public var stars: StarsResult
    public var record: AttemptRecord
    /// SK-101: the open question, for Tổng kết (`nil` without one).
    public var openResponse: OpenResponseOutcome? = nil
}

/// One lesson attempt from Khởi động to Thưởng (SK-012): the steps, the child's answers, the
/// baskets, the result. Scoring is the engine's (`scoreItem`, `scoreLesson`, `computeStars`,
/// `computeXP`, `sortIntoGroups`), with the parameters of `rules`; nothing is decided here.
///
/// SK-078: a lesson without a game it can play (no `play`, or a type this build does not know,
/// such as the retired meal tray) has no Chơi step: Học goes straight to the quiz,
/// `playCompleted` stays false and the XP has no `xp_game_complete`.
///
/// The progress is written to `store` after every step and every checked answer, so the attempt
/// opens again where it stopped (B4.4). Finishing writes the attempt to the history and removes
/// the progress.
@MainActor
@Observable
public final class LessonSession {
    public struct Context: Hashable, Sendable {
        public var childId: UUID
        public var timeZone: TimeZone
        public var languageMode: LanguageMode
        public var voiceMode: VoiceMode
        /// From the topic's `age_group` (SK-040).
        public var presentation: LessonPresentation
        /// The topic's `age_group` as written (`explorer`, `discoverer`, `scientist`): Scientist
        /// plays as Discoverer but keeps its own switches (SK-070: no listen gate). Defaults to
        /// the presentation's.
        public var ageGroup: String

        public init(
            childId: UUID, timeZone: TimeZone, languageMode: LanguageMode, voiceMode: VoiceMode,
            presentation: LessonPresentation = .discoverer, ageGroup: String? = nil
        ) {
            self.childId = childId
            self.timeZone = timeZone
            self.languageMode = languageMode
            self.voiceMode = voiceMode
            self.presentation = presentation
            self.ageGroup = ageGroup ?? presentation.rawValue
        }
    }

    public typealias Step = AttemptProgress.Step

    public let lesson: Lesson
    public let rules: LessonRules
    public let context: Context
    /// Questions and blocks this build can show, in content order; the rest is left out (SK-009).
    public let warmupItems: [QuizItem]
    public let quizItems: [QuizItem]
    public let exploreBlock: ExploreGroups?
    public let wordList: WordList?
    /// SK-071: the `sort_into_groups` block (Chơi), `nil` when the lesson has no game this build
    /// can play.
    public let sort: SortIntoGroups?
    /// The cards in the order the shelf shows them: shuffled once per attempt (`ShelfOrder`,
    /// SK-031), so the content's order does not give the baskets away.
    public let sortShelfItems: [SortItem]
    /// SK-080: the `arrange_board` block (Chơi), `nil` when the lesson has none this build can play.
    public let arrange: ArrangeBoard?
    /// The cards the child places, in the bank's order: shuffled once per attempt, never in the
    /// answer's order.
    public let arrangeBankCards: [ArrangeCard]
    /// SK-101: Đọc (`read_passage`), the home experiment and the open question (Scientist);
    /// `nil` when the lesson has none.
    public let readPassage: ReadPassage?
    /// SK-188: Học's motion scenes (Discoverer), in content order: the ones this build can play
    /// whose `after_group` is a group of the lesson; each is a page after that group's page.
    public let scenes: [MotionScene]
    public let experiment: HomeExperiment?
    public let openResponse: OpenResponse?
    /// Every step of this lesson, in order.
    public let steps: [Step]

    /// Version of the content pack the lesson came from (`topics[].version`), written on the
    /// finished attempt as `content_version` (B4.3); `nil` with the fixtures.
    public let contentVersion: String?

    public internal(set) var progress: AttemptProgress
    /// SK-071: the baskets now (`sortIntoGroups` over the moves since the screen opened).
    public private(set) var sortState: SortState?
    /// SK-071 step 2: the bubble asks for the open basket again (its name, then `pick_group`)
    /// until the next move: set when the next basket opens and when the open basket is tapped.
    public private(set) var sortAsksOpenBasket = false
    /// SK-080: the board of Chơi now (`arrangeBoard` over the moves since the screen opened).
    public internal(set) var arrangeState: ArrangeState?
    /// SK-080: the moves on an `arrange_board` question since its last check, by question
    /// (`LessonSession.draftKey`); the checks themselves are the question's tries.
    public internal(set) var arrangeQuizDrafts: [String: [ArrangeAction]] = [:]
    public private(set) var summary: LessonSummary?
    /// Tiếng Anh trước: the Vietnamese lines show only after the child asks for them.
    public var showsSecondLanguage: Bool
    /// Học (SK-070): the page shown, whether its arrow waits for the voice, and the pages heard in
    /// this attempt (not saved: leaving the lesson and opening it again waits again).
    public internal(set) var learnGate = LearnListenGate()
    /// SK-073 C6: the big view's Pick button already nudged in this attempt (kept here, not on
    /// the Chơi screen, so going back to Học and into Chơi again does not nudge it once more).
    /// Not saved: an attempt opened again later may nudge once more.
    @ObservationIgnored public var playPickNudged = false
    /// SK-101 (in memory only, D5, D6): the VI subtitle of the Scientist screens (hidden until
    /// asked), the Dừng lại nghĩ pick, the experiment's stage, grown-up box, prediction and
    /// observation, and the open question's marked ideas (their count is saved).
    public var scientistShowsVI = false
    public internal(set) var readThinkChoice: String?
    public internal(set) var experimentStage: ExperimentStage = .prepare
    public internal(set) var experimentAdultChecked = false
    public internal(set) var experimentPrediction: String?
    public internal(set) var experimentObservation: String?
    public internal(set) var openChecked: Set<String> = []
    /// SK-188 (in memory only, ticket decision 3): the guess of each scene by scene key, and the
    /// scenes whose last cue was reached. Never scored, never saved, never sent: the stars, the
    /// XP and `submit_attempts` do not change with them.
    public internal(set) var sceneGuesses: [String: String] = [:]
    public internal(set) var scenesFinished: Set<String> = []

    /// SK-071: the baskets when Chơi opened, and the moves since; the engine replays them, so the
    /// wrong counts start from 0 each time Chơi opens (PM decision 12).
    @ObservationIgnored private var sortStart: [SortPlacement] = []
    @ObservationIgnored private var sortMoves: [SortAction] = []
    /// SK-080: the board when Chơi opened, and the moves since (replayed by the engine).
    @ObservationIgnored var arrangeStart: [String: String] = [:]
    @ObservationIgnored var arrangeMoves: [ArrangeAction] = []

    @ObservationIgnored private let store: AttemptStore?
    /// Where the attempt files are (SK-101: the "Thí nghiệm để dành" file sits beside them).
    var attemptDirectory: URL? { store?.directory }
    @ObservationIgnored private let now: @Sendable () -> Date
    @ObservationIgnored let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "lesson")

    /// Opens the attempt under way for this lesson and child (not older than 7 days), or starts one.
    public init(
        lesson: Lesson,
        rules: LessonRules,
        context: Context,
        store: AttemptStore?,
        contentVersion: String? = nil,
        now: @escaping @Sendable () -> Date = { Date() }
    ) {
        self.lesson = lesson
        self.contentVersion = contentVersion
        self.rules = rules
        self.context = context
        self.store = store
        self.now = now
        warmupItems = lesson.warmup.filter { $0.answer.hasRenderer(for: context.presentation) }
        quizItems = lesson.quiz.filter { $0.answer.hasRenderer(for: context.presentation) }

        exploreBlock = lesson.learn.lazy.compactMap { block -> ExploreGroups? in
            if case .exploreGroups(let explore) = block { return explore }
            return nil
        }.first
        wordList = lesson.learn.lazy.compactMap { block -> WordList? in
            if case .wordList(let list) = block { return list }
            return nil
        }.first
        readPassage = lesson.learn.lazy.compactMap { block -> ReadPassage? in
            if case .readPassage(let read) = block, !read.paragraphs.isEmpty { return read }
            return nil
        }.first
        let groupKeys = Set(exploreBlock?.groups.map(\.key) ?? [])
        scenes = context.presentation == .explorer ? [] : lesson.learn.compactMap { block -> MotionScene? in
            if case .motionScene(let scene) = block, groupKeys.contains(scene.afterGroup) { return scene }
            return nil
        }
        experiment = context.presentation == .explorer ? nil : lesson.experiment.flatMap { $0.predict.options.isEmpty || $0.observe.options.isEmpty ? nil : $0 }
        openResponse = context.presentation == .explorer ? nil : lesson.openResponse.flatMap { $0.points.isEmpty ? nil : $0 }
        if case .sortIntoGroups(let block) = lesson.play, block.isPlayable { sort = block } else { sort = nil }
        if case .arrangeBoard(let block) = lesson.play, block.board.isPlayable { arrange = block } else { arrange = nil }

        var steps: [Step] = warmupItems.indices.map { .warmup(index: $0) }
        if exploreBlock != nil || wordList != nil || readPassage != nil { steps.append(.learn) }
        if sort != nil || arrange != nil { steps.append(.play) }
        // SK-101: Thí nghiệm after Chơi; Câu hỏi mở after the last quiz question (not a quiz
        // question: the stars stay on the 6, dev decision 2).
        if experiment != nil { steps.append(.experiment) }
        steps += quizItems.indices.map { .quiz(index: $0) }
        if openResponse != nil, !quizItems.isEmpty { steps.append(.openResponse) }
        // SK-047: Tổng kết between the last quiz question and the reward.
        steps.append(.recap)
        steps.append(.reward)
        self.steps = steps

        let date = now()
        var attempt: AttemptProgress
        if var saved = store?.inProgress(lessonId: lesson.id, childId: context.childId, now: date),
           steps.contains(saved.step) {
            saved.isPaused = false
            let checked = Self.reconciled(
                saved, warmup: warmupItems, quiz: quizItems, rules: rules,
                groups: exploreBlock.map { $0.groups.map(\.key) }
            )
            if !checked.dropped.isEmpty {
                log.notice("saved tries no longer fit the content, questions open again: \(checked.dropped.joined(separator: ","), privacy: .public)")
            }
            attempt = checked.progress
            // SK-078: a lesson without a game never completes one, also when the progress file
            // was written on a pack that still had the tray (`play_completed: true`).
            if !steps.contains(.play) { attempt.playCompleted = false }
        } else {
            attempt = AttemptProgress(childId: context.childId, lessonId: lesson.id, now: date, firstStep: steps[0])
        }
        // SK-101: the marked ideas are not restored (only their count was kept): the count
        // starts again with the marks.
        if attempt.openResponseRevealed == true { attempt.openResponsePoints = 0 }
        progress = attempt
        if case .sortIntoGroups(let block) = lesson.play {
            sortShelfItems = SeededOrder.shuffled(block.items, attemptId: attempt.attemptId, key: ShelfOrder.key)
        } else {
            sortShelfItems = []
        }
        if case .arrangeBoard(let block) = lesson.play {
            arrangeBankCards = SeededOrder.arrangeCards(block.board, attemptId: attempt.attemptId, key: ShelfOrder.key)
        } else {
            arrangeBankCards = []
        }
        showsSecondLanguage = !context.languageMode.hidesSentenceSecondLanguage
        // SK-101: the Scientist VI subtitle starts hidden (designer), shown in Tiếng Việt.
        scientistShowsVI = context.languageMode == .viFirst
        if case .sortIntoGroups(let block) = lesson.play, !block.isPlayable {
            log.error("sort_into_groups \(block.key, privacy: .public): a card has no basket, Chơi is skipped")
        }
        if let sort {
            // PM decision 13: a saved state the engine refuses (a card gone, in another basket)
            // is dropped; the game starts again.
            if case .failure(let error) = sortIntoGroups(block: sort.sortRules, placed: progress.sortPlaced ?? [], held: nil, actions: [], rules: sortScoringRules) {
                log.notice("saved baskets dropped (\(error.code, privacy: .public)): the game starts again")
                progress.sortPlaced = nil
            }
            openSort()
        }
        if case .arrangeBoard(let block) = lesson.play, !block.board.isPlayable {
            log.error("arrange_board \(block.key, privacy: .public): the board breaks the rules, Chơi is skipped")
        }
        if arrange != nil {
            restoreArrange()
            openArrange()
        }
        for block in lesson.learn {
            guard case .motionScene(let scene) = block else { continue }
            if !scenes.contains(scene) {
                log.notice("motion_scene \(scene.key, privacy: .public): no page for it (after_group \(scene.afterGroup, privacy: .public) not in Học, or an Explorer lesson)")
            }
            for shape in scene.unknownShapes {
                log.notice("motion_scene \(scene.key, privacy: .public): shape \(shape, privacy: .public) unknown to this build, layer left out")
            }
        }
        for item in (lesson.warmup + lesson.quiz) where !item.answer.hasRenderer(for: context.presentation) {
            log.notice("question \(item.key, privacy: .public) (\(item.format, privacy: .public)) has no \(context.presentation.rawValue, privacy: .public) screen: left out")
        }
        #if DEBUG
        // SK-116 S9: `-SKOpenAtPlay YES` opens a fresh attempt on Chơi (UI tests that walk every
        // board of the pack without playing Khởi động and Học first).
        if Self.opensAtPlay, steps.contains(.play), progress.step == steps.first {
            progress.step = .play
        }
        #endif
        prepareStep()
        if progress.step.finishesTheAttempt {
            finish()
        } else {
            save()
        }
    }

    /// SK-047: a lesson stopped half way and opened again on a newer content pack (options, bank
    /// words or order cards renamed or removed, fewer tries allowed). The engine refuses such a
    /// saved try, so its question would show as wrong without being asked and the attempt could
    /// never be complete. Each question whose saved tries the engine refuses for the content now
    /// loses them (and its `hint_used`) and opens again; an attempt standing after such a quiz
    /// question goes back to the first one. Học groups that are gone are dropped.
    /// `dropped`: the question keys that open again, for the log.
    static func reconciled(
        _ saved: AttemptProgress, warmup: [QuizItem], quiz: [QuizItem], rules: LessonRules,
        groups: [String]?
    ) -> (progress: AttemptProgress, dropped: [String]) {
        var progress = saved
        var dropped: [String] = []
        func fits(_ item: QuizItem, _ tries: [Try]) -> Bool {
            guard let scoring = item.answer.scoringItem else { return false }
            if case .success = scoreItem(item: scoring, tries: tries, rules: rules.scoring(forFormat: item.format)) { return true }
            return false
        }
        let warmupKeys = Set(warmup.map(\.key))
        progress.warmupTries = progress.warmupTries.filter { warmupKeys.contains($0.key) }
        for item in warmup {
            if let tries = progress.warmupTries[item.key], !fits(item, tries) {
                progress.warmupTries[item.key] = nil
                progress.hintsUsed.remove(hintKey(item, in: .warmup))
                dropped.append(item.key)
            }
        }
        let quizKeys = Set(quiz.map(\.key))
        progress.quizTries = progress.quizTries.filter { quizKeys.contains($0.key) }
        var firstReopened: Int?
        for (index, item) in quiz.enumerated() {
            if let tries = progress.quizTries[item.key], !fits(item, tries) {
                progress.quizTries[item.key] = nil
                progress.hintsUsed.remove(hintKey(item, in: .quiz))
                dropped.append(item.key)
                if firstReopened == nil { firstReopened = index }
            }
        }
        if let first = firstReopened {
            switch progress.step {
            case .quiz(let index) where index > first: progress.step = .quiz(index: first)
            case .openResponse, .recap, .reward: progress.step = .quiz(index: first)
            default: break
            }
        }
        if let groups {
            progress.exploreSeen = progress.exploreSeen.filter { groups.contains($0) }
            if let selected = progress.exploreSelected, !groups.contains(selected) { progress.exploreSelected = nil }
        }
        return (progress, dropped)
    }

    public var step: Step { progress.step }
    public var languageMode: LanguageMode { context.languageMode }
    public var presentation: LessonPresentation { context.presentation }
    public var isExplorer: Bool { context.presentation == .explorer }
    /// The topic is Discoverer as written (`age_group`), not Scientist playing as Discoverer
    /// (SK-079 tester 29/11: screens made for Discoverer compare this, not `!isExplorer`).
    public var isDiscovererGroup: Bool { context.ageGroup == "discoverer" }

    // MARK: Steps

    /// The parts on the step squares, in order.
    public enum Phase: String, Hashable, Sendable {
        case warmup, learn, play, quiz
        /// SK-101: Đọc (the Học step of a Scientist lesson with `read_passage`) and Thí nghiệm.
        case read, experiment
    }

    /// The parts on the step squares: Khởi động · Học · Chơi · Quiz; SK-078: no Chơi square for a
    /// lesson without a game it can play (Học → Quiz). SK-101 (D1): Khởi động · Đọc · Chơi ·
    /// Thí nghiệm · Quiz; Từ vựng is Đọc's last page and Câu hỏi mở the quiz's last question.
    public var phases: [Phase] {
        var phases: [Phase] = [.warmup, readPassage != nil ? .read : .learn]
        if hasPlay { phases.append(.play) }
        if steps.contains(.experiment) { phases.append(.experiment) }
        phases.append(.quiz)
        return phases
    }

    /// Index of the current part in `phases`.
    public var phaseIndex: Int {
        let phase: Phase = switch step {
        case .warmup: .warmup
        case .learn: readPassage != nil ? .read : .learn
        case .play: .play
        case .experiment: .experiment
        case .quiz, .openResponse, .recap, .reward: .quiz
        }
        return phases.firstIndex(of: phase) ?? phases.count - 1
    }

    #if DEBUG
    static let opensAtPlay: Bool = {
        let arguments = ProcessInfo.processInfo.arguments
        guard let index = arguments.firstIndex(of: "-SKOpenAtPlay"), index + 1 < arguments.count else { return false }
        return ["yes", "1", "true"].contains(arguments[index + 1].lowercased())
    }()
    #endif

    /// Goes to the next step. The step after the last quiz question is Tổng kết (SK-047), which
    /// finishes the attempt on the way in: a child who closes the app there keeps the lesson.
    public func advance() {
        guard let index = steps.firstIndex(of: step), index + 1 < steps.count else { return }
        if step == .play, sortState?.done == true || arrangeState?.done == true { progress.playCompleted = true }
        progress.step = steps[index + 1]
        prepareStep()
        if progress.step.finishesTheAttempt {
            finish()
        } else {
            save()
        }
    }

    /// From Chơi back to Học (canvas "Quay lại phần học"); other steps have no way back.
    public func backToLearn() {
        guard step == .play, steps.contains(.learn) else { return }
        progress.step = .learn
        save()
    }

    /// The child leaves with the close button: the attempt waits, it does not reopen by itself.
    public func pause() {
        guard summary == nil else { return }
        progress.isPaused = true
        save()
    }

    private func prepareStep() {
        if step == .experiment { openExperiment() }
        if step == .play, sort != nil { openSort() }
        if step == .play, arrange != nil { openArrange() }
        if step == .learn, progress.exploreSelected == nil, let first = exploreBlock?.groups.first {
            progress.exploreSelected = first.key
            if !progress.exploreSeen.contains(first.key) { progress.exploreSeen.append(first.key) }
        }
    }

    // MARK: Questions

    public func item(at index: Int, in phase: QuestionPhase) -> QuizItem? {
        let items = phase == .warmup ? warmupItems : quizItems
        return items.indices.contains(index) ? items[index] : nil
    }

    public func tries(for item: QuizItem, in phase: QuestionPhase) -> [Try] {
        (phase == .warmup ? progress.warmupTries : progress.quizTries)[item.key] ?? []
    }

    public func status(of item: QuizItem, in phase: QuestionPhase) -> QuestionStatus {
        let tries = tries(for: item, in: phase)
        guard let last = tries.last else { return .open }
        guard let scoring = item.answer.scoringItem,
              case .success(let score) = scoreItem(item: scoring, tries: tries, rules: rules.scoring(forFormat: item.format))
        else { return .done(correct: false, firstTry: false, last: last) }
        if score.finalCorrect { return .done(correct: true, firstTry: score.tryResults.count == 1, last: last) }
        if tries.count >= rules.scoring(forFormat: item.format).maxTries { return .done(correct: false, firstTry: false, last: last) }
        return .retry(last: last)
    }

    /// The engine's score of a question's tries so far (`scoreItem`); `nil` before the first try.
    public func itemScore(of item: QuizItem, in phase: QuestionPhase) -> ItemScore? {
        let tries = tries(for: item, in: phase)
        guard !tries.isEmpty, let scoring = item.answer.scoringItem,
              case .success(let score) = scoreItem(item: scoring, tries: tries, rules: rules.scoring(forFormat: item.format))
        else { return nil }
        return score
    }

    /// XP a quiz question earned (`computeItemXP` on its `scoreItem` points), once it is done;
    /// `nil` in warmup and while the question is open.
    public func xpEarned(by item: QuizItem, in phase: QuestionPhase) -> Int? {
        guard phase == .quiz, !isExplorer, status(of: item, in: phase).isDone, let score = itemScore(of: item, in: phase) else { return nil }
        return computeItemXP(score: score, rules: rules.xp)
    }

    /// Checks one try of the child. A try the engine refuses (shape of another format, a key that
    /// is not in the question) is ignored; so is a try after the question is done.
    @discardableResult
    public func submit(_ attempt: Try, for item: QuizItem, in phase: QuestionPhase) -> QuestionStatus {
        let before = status(of: item, in: phase)
        guard !before.isDone, let scoring = item.answer.scoringItem else { return before }
        let tries = tries(for: item, in: phase) + [attempt]
        guard case .success = scoreItem(item: scoring, tries: tries, rules: rules.scoring(forFormat: item.format)) else {
            log.error("try refused for \(item.key, privacy: .public)")
            return before
        }
        switch phase {
        case .warmup: progress.warmupTries[item.key] = tries
        case .quiz: progress.quizTries[item.key] = tries
        }
        save()
        return status(of: item, in: phase)
    }

    // MARK: Gợi ý (SK-047)

    /// The child tapped "Gợi ý" (Discoverer, Scientist): `hint_used` of the question. Only while
    /// the question is not done; the hint the app reads by itself after a wrong try does not
    /// count (it never calls this). Opening the hint does not change the points (Duy 15/11).
    public func markHintUsed(_ item: QuizItem, in phase: QuestionPhase) {
        guard !status(of: item, in: phase).isDone else { return }
        let key = Self.hintKey(item, in: phase)
        guard !progress.hintsUsed.contains(key) else { return }
        progress.hintsUsed.insert(key)
        save()
    }

    /// Whether the child opened the hint of this question (its slip stays open, also after the
    /// lesson reopens).
    public func hintOpened(_ item: QuizItem, in phase: QuestionPhase) -> Bool {
        progress.hintsUsed.contains(Self.hintKey(item, in: phase))
    }

    /// Key in `hintsUsed`: the quiz key as before (`finish` reads it for `hint_used`), Khởi động
    /// keys apart so they never mark a quiz question.
    static func hintKey(_ item: QuizItem, in phase: QuestionPhase) -> String {
        phase == .warmup ? "warmup/" + item.key : item.key
    }

    // MARK: Order on the screen (SK-047)

    /// The choices of a `single_choice` or `multi_choice` as the screen shows them
    /// (`SeededOrder`, by attempt id and question key). Other formats: their content order.
    public func shownOptions(_ item: QuizItem) -> [QuizItem.ChoiceOption] {
        switch item.answer {
        case .singleChoice(let choice): SeededOrder.shuffled(choice.options, attemptId: progress.attemptId, key: item.key)
        case .multiChoice(let choice): SeededOrder.shuffled(choice.options, attemptId: progress.attemptId, key: item.key)
        // `options[i]` answers `bars[i]`: the chart keeps its order.
        case .pictureBarChart(let chart): chart.options
        default: []
        }
    }

    /// The word cards of a `fill_blank_bank` as the screen shows them. The blanks keep the
    /// sentence's order.
    public func shownBank(_ item: QuizItem) -> [QuizItem.FillBlankBank.BankWord] {
        guard case .fillBlankBank(let fill) = item.answer else { return [] }
        return SeededOrder.shuffled(fill.bank, attemptId: progress.attemptId, key: item.key)
    }

    /// The cards of an `order_sequence` as the bank shows them: never in `answer` order.
    public func shownOrderCards(_ item: QuizItem) -> [QuizItem.OrderSequence.SequenceItem] {
        guard case .orderSequence(let order) = item.answer else { return [] }
        return SeededOrder.orderCards(order.items, answer: order.answer, attemptId: progress.attemptId, key: item.key)
    }

    /// Quiz questions answered so far (for the squares and "Câu n/6").
    public var quizAnsweredCount: Int {
        quizItems.filter { status(of: $0, in: .quiz).isDone }.count
    }

    // MARK: Học

    public func selectGroup(_ key: String) {
        progress.exploreSelected = key
        if !progress.exploreSeen.contains(key) { progress.exploreSeen.append(key) }
        save()
    }

    /// `complete_when`: `all_seen` (the only value in v1) needs every group opened once.
    public var learnComplete: Bool {
        // SK-101: Đọc is complete once its last page is reached (the screen's own arrow).
        guard readPassage == nil, let explore = exploreBlock else { return true }
        return Set(explore.groups.map(\.key)).isSubset(of: Set(progress.exploreSeen))
    }

    // MARK: Học · motion scenes (SK-188)

    /// The scene whose page comes right after the page of group `key`, if any.
    public func scene(afterGroup key: String) -> MotionScene? {
        scenes.first { $0.afterGroup == key }
    }

    /// The child's guess on `scene`, `nil` before the pick.
    public func sceneGuess(_ scene: MotionScene) -> String? {
        sceneGuesses[scene.key]
    }

    /// The guess is picked once: a second pick is ignored (designer Q1: no guessing again).
    /// Memory only: nothing in `progress`, nothing saved or sent (decision 3).
    public func guessScene(_ scene: MotionScene, option key: String) {
        guard sceneGuesses[scene.key] == nil, scene.predict.option(key) != nil else { return }
        sceneGuesses[scene.key] = key
    }

    /// The scene reached its last cue (running, dragging or jumping).
    public func markSceneFinished(_ scene: MotionScene) {
        scenesFinished.insert(scene.key)
    }

    /// The scene page's arrow opens once the guess is picked and the last cue was reached
    /// (ticket "Mở nút sang trang", SK-070's rule for Học).
    public func sceneOpens(_ scene: MotionScene) -> Bool {
        sceneGuesses[scene.key] != nil && scenesFinished.contains(scene.key)
    }

    // MARK: Chơi · sort into baskets (SK-071)

    /// Whether the lesson has a Chơi step this build can play (baskets). SK-078: `false` for a
    /// lesson without `play` or with a type this build does not know.
    public var hasPlay: Bool { sort != nil || arrange != nil }

    /// PM decision 9: the baskets light after `max_tries_by_format.sort_into_groups`, else
    /// `max_tries`, wrong drops of a card.
    var sortScoringRules: Rules { rules.scoring(forFormat: SortIntoGroups.format) }

    /// Chơi opens: the moves start again from the saved baskets (no card held, no wrong count).
    private func openSort() {
        guard let sort else { return }
        sortStart = progress.sortPlaced ?? []
        sortMoves = []
        sortAsksOpenBasket = false
        sortState = try? sortIntoGroups(block: sort.sortRules, placed: sortStart, held: nil, actions: [], rules: sortScoringRules).get()
    }

    /// What one more move would give, without making it (the screen flies a right card into its
    /// basket before the move is made).
    public func sortPreview(_ move: SortAction) -> SortState? {
        guard let sort else { return nil }
        return try? sortIntoGroups(block: sort.sortRules, placed: sortStart, held: nil, actions: sortMoves + [move], rules: sortScoringRules).get()
    }

    /// One move of the child. The engine decides; the baskets are saved when they change, and
    /// each wrong drop is written to the device's playtest log (`SortMistakeLog`, never sent).
    /// PM decision 13: a key the block does not have is a bug of the screen: assert in debug,
    /// ignore the move in release.
    @discardableResult
    public func sortMove(_ move: SortAction) -> SortState? {
        guard let sort else { return nil }
        let openBefore = sortState?.currentGroup
        switch sortIntoGroups(block: sort.sortRules, placed: sortStart, held: nil, actions: sortMoves + [move], rules: sortScoringRules) {
        case .success(let state):
            sortMoves.append(move)
            let changed = state.placed != (progress.sortPlaced ?? [])
            sortState = state
            sortAsksOpenBasket = false
            // The basket it was dropped on; one basket at a time, a tapped card is answered
            // against the basket open before the tap.
            var wrongGroup: String?
            if case .drag(_, let to?) = move { wrongGroup = to } else if case .pick = move { wrongGroup = openBefore }
            if case .wrong(let item) = state.message, let group = wrongGroup {
                store.map { SortMistakeLog(directory: $0.directory) }?.append(
                    lessonId: lesson.id, attemptId: progress.attemptId, item: item, group: group, at: now()
                )
            }
            if changed {
                progress.sortPlaced = state.placed
                save()
            }
            return state
        case .failure(let error):
            log.fault("sort move refused: \(error.code, privacy: .public)")
            assertionFailure("sort move refused: \(error.code)")
            return nil
        }
    }

    /// The bubble of the baskets (designer 27/11): `messages.start`; a wrong drop: the card's
    /// `feedback`; a basket tapped with no card: the app line "Tap a picture first."; done:
    /// `messages.done`. A right drop goes back to `start` (the voice says the basket's name).
    public var sortBubble: Spoken? {
        guard let sort, let state = sortState else { return nil }
        switch state.message {
        case .wrong(let item): return sort.item(item)?.feedback ?? sort.messages.start
        case .pickFirst: return SortAppLine.pickFirst()
        case .done: return sort.messages.done
        case .start, .pick, .locked, .right, .shelf: return sort.messages.start
        case .placed(let item): return sort.item(item)?.label ?? sort.messages.start
        case .groupDone: return SortAppLine.groupDone()
        }
    }

    /// The bubble's words as the speaker reads them (SK-079 tester 29/11 finding 1): a card's
    /// `feedback` has the id of that card and that wrong try, as Explorer's
    /// (`play.sort.wrong.<card>.<n>`), so two feedbacks never look like one utterance to the
    /// player; every other line is `play.message`.
    public func sortBubbleUtterance(_ text: Spoken) -> Utterance {
        if let state = sortState, case .wrong(let item) = state.message {
            return utterance("play.sort.wrong.\(item).\(state.wrongCount(of: item))", text)
        }
        return utterance("play.message", text)
    }

    /// What the voice says after a move (PM decision 6): a right drop the basket's name (and
    /// `messages.done` after the last card); a wrong drop the card's `feedback`; a drop outside
    /// every basket nothing; a card name for `pick` / `locked`.
    public func sortMoveUtterance(_ state: SortState, move: SortAction) -> Utterance? {
        guard let sort else { return nil }
        let count = state.placed.count
        switch state.message {
        case .right(let group):
            return utterance("play.sort.right.\(group).\(count)", sort.group(group)?.label)
        case .done:
            let group = state.placed.last.flatMap { sort.group($0.group) }
            return utterance("play.sort.done", group?.label, sort.messages.done)
        case .wrong(let item):
            // SK-079 B (B4.1 Discoverer): the feedback is printed, not read by itself; the
            // speaker turns vàng hoè and reads it when the child taps it.
            guard isExplorer else { return nil }
            return utterance("play.sort.wrong.\(item).\(state.wrongCount(of: item))", sort.item(item)?.feedback)
        case .pick(let item), .locked(let item):
            return utterance("play.sort.name.\(item)", sort.item(item)?.label)
        case .pickFirst:
            return utterance("play.sort.pick_first", SortAppLine.pickFirst())
        case .shelf, .start:
            return nil
        case .placed, .groupDone:
            return sortOneBasketUtterance(state)
        }
    }

    /// A basket tapped (no card held, designer 27/11): its name, then the names of its cards; an
    /// empty basket: its name, then "Tap a picture first." (the engine's `pick_first`, which the
    /// bubble prints). A basket with cards does not go through the engine: the engine would
    /// answer `pick_first`, which the screen does not say for it.
    @discardableResult
    public func tapSortBasket(_ key: String) -> Utterance? {
        guard let sort, let group = sort.group(key) else { return nil }
        let inside = (sortState?.placed ?? []).filter { $0.group == key }.compactMap { sort.item($0.item)?.label }
        if inside.isEmpty {
            sortMove(.basket(key))
            return utterance("play.sort.basket.\(key)", list: [group.label, SortAppLine.pickFirst()])
        }
        return utterance("play.sort.basket.\(key).\(inside.count)", list: [group.label] + inside)
    }

    /// SK-079 B: the bubble shows a card's `feedback` (a wrong drop): the Discoverer speaker turns
    /// vàng hoè ("Nghe gợi ý") until the next move.
    public var sortShowsFeedback: Bool {
        guard case .wrong(let item)? = sortState?.message else { return false }
        return sort?.item(item)?.feedback != nil
    }

    /// SK-079 B (designer §1): the XP chip of the Discoverer basket screen, `xp_game_complete`;
    /// `nil` for Explorer (no XP) and when the rules give none.
    public var playXP: Int? {
        guard !isExplorer, hasPlay, rules.xp.gameComplete > 0 else { return nil }
        return rules.xp.gameComplete
    }

    /// PM decision 10: the one basket lit now, or `nil`. `focus`: the card dragged or open big;
    /// `lastTouched`: the card last dragged, opened or dropped (used when nothing is in focus).
    public func sortLitGroup(focus: String?, lastTouched: String?) -> String? {
        guard let sort, let state = sortState else { return nil }
        return SortHighlight.group(hinted: state.hinted, focus: focus, lastTouched: lastTouched, groupOf: { sort.item($0)?.group })
    }

    // MARK: Chơi · one basket at a time (SK-071 step 2)

    /// `play_mode` of the age group's rules is `one_group_at_a_time` (Explorer, dev 29/11):
    /// the one-basket screen. Otherwise every basket at once (Discoverer, SK-079 later).
    public var sortOneAtATime: Bool { sort != nil && sortScoringRules.playMode == .oneGroupAtATime }

    /// The open basket (`current_group`), `nil` once every basket is closed.
    public var sortOpenGroup: SortGroup? {
        guard let key = sortState?.currentGroup else { return nil }
        return sort?.group(key)
    }

    /// What the bubble of the one-basket screen says.
    public enum SortLine: Hashable, Sendable {
        /// The open basket's name (a slip in its colour), then `pick_group`.
        case pickGroup(SortGroup)
        case line(Spoken)
    }

    /// Designer 28–29/11 §3: the open basket's name and `pick_group` at the start, after a drop
    /// outside, and once the next basket opens or the open one is tapped; a card in: its name; a
    /// wrong card: its `feedback`; a basket full: `group_done`; the last: `messages.done`.
    public var sortOneBasketLine: SortLine? {
        guard let sort, let state = sortState else { return nil }
        let ask = sortOpenGroup.map(SortLine.pickGroup) ?? .line(sort.messages.done)
        if sortAsksOpenBasket { return ask }
        switch state.message {
        case .placed(let item): return sort.item(item).map { .line($0.label) } ?? ask
        case .wrong(let item): return sort.item(item)?.feedback.map(SortLine.line) ?? ask
        case .groupDone: return .line(SortAppLine.groupDone())
        case .done: return .line(sort.messages.done)
        case .start, .pick, .locked, .right, .shelf, .pickFirst: return ask
        }
    }

    /// The open basket's name, then `pick_group`, then `after`: content-editor §1, one phrase
    /// per language ("Walks. Tap the pictures for this basket." then "Biết đi. Em chạm…"), not
    /// EN/VI per string; the clips play one after the other (no added pause).
    public func sortPickGroupUtterance(_ group: SortGroup, after: [Spoken] = []) -> Utterance {
        let phrase = [group.label, SortAppLine.pickGroup()]
        let byLanguage: [Utterance.Clip] = switch context.voiceMode {
        case .both: phrase.flatMap { $0.voiceClips(for: .en) } + phrase.flatMap { $0.voiceClips(for: .vi) }
        default: phrase.flatMap { $0.voiceClips(for: context.voiceMode) }
        }
        let rest = after.flatMap { $0.voiceClips(for: context.voiceMode) }
        return Utterance(id: "play.sort.open.\(group.key).\(after.count)", clips: byLanguage + rest)
    }

    /// What the voice says after a move of the one-basket screen: a card in, its name; wrong,
    /// its `feedback`; a basket full, `group_done` (the next basket's name comes once it is open,
    /// `sortOpenNextBasket`); the last, `messages.done` only (content-editor §2: no two praises).
    /// A drop outside: nothing.
    public func sortOneBasketUtterance(_ state: SortState) -> Utterance? {
        guard let sort else { return nil }
        switch state.message {
        case .placed(let item):
            return utterance("play.sort.placed.\(item)", sort.item(item)?.label)
        case .wrong(let item):
            return utterance("play.sort.wrong.\(item).\(state.wrongCount(of: item))", sort.item(item)?.feedback)
        case .groupDone(let group):
            return utterance("play.sort.group_done.\(group)", SortAppLine.groupDone())
        case .done:
            return utterance("play.sort.done", sort.messages.done)
        case .locked(let item):
            return utterance("play.sort.name.\(item)", sort.item(item)?.label)
        case .start, .pick, .right, .shelf, .pickFirst:
            return nil
        }
    }

    /// The next basket is open (the screen moved the baskets): the bubble and the voice ask for it.
    @discardableResult
    public func sortOpenNextBasket() -> Utterance? {
        guard let open = sortOpenGroup else { return nil }
        sortAsksOpenBasket = true
        return sortPickGroupUtterance(open)
    }

    /// The open basket tapped (designer §3): its name, `pick_group`, then the names of the cards
    /// in it. Not a move: nothing changes in the engine (it would say `pick_first`).
    @discardableResult
    public func tapOpenBasket() -> Utterance? {
        guard let sort, let open = sortOpenGroup else { return nil }
        sortAsksOpenBasket = true
        let inside = (sortState?.placed ?? []).filter { $0.group == open.key }.compactMap { sort.item($0.item)?.label }
        return sortPickGroupUtterance(open, after: inside)
    }

    /// One basket at a time: the cards to light (designer §4, T7): every card of the open basket
    /// still on the shelf once the wrong taps in that basket reach `max_tries`.
    public var sortLitCards: Set<String> { Set(sortState?.hinted ?? []) }

    /// SK-059 §4: the Chơi hint shows the first time this child opens Chơi on this device.
    public var playHintFirstTime: Bool {
        #if DEBUG
        // UI tests that are not about the hint (`-SKNoPlayHint YES`): the lesson's message only.
        if let index = ProcessInfo.processInfo.arguments.firstIndex(of: "-SKNoPlayHint"),
           ProcessInfo.processInfo.arguments.dropFirst(index + 1).first?.lowercased() == "yes" { return false }
        #endif
        guard let store else { return false }
        return !PlayHintStore(directory: store.directory, fileName: playHintFileName).seen(childId: context.childId)
    }

    /// The hint was shown: not again for this child on this device.
    public func markPlayHintSeen() {
        guard let store else { return }
        PlayHintStore(directory: store.directory, fileName: playHintFileName).markSeen(childId: context.childId)
    }

    /// SK-071 step 2: the one-basket reminder (`hint.again.sort` after the open basket waited);
    /// off for the UI tests that are not about hints (`-SKNoPlayHint YES`).
    public var playRemindersOn: Bool {
        #if DEBUG
        if let index = ProcessInfo.processInfo.arguments.firstIndex(of: "-SKNoPlayHint"),
           ProcessInfo.processInfo.arguments.dropFirst(index + 1).first?.lowercased() == "yes" { return false }
        #endif
        return true
    }

    /// SK-071: the baskets have their own hint (another game), seen once per child as well.
    private var playHintFileName: String { PlayHintStore.sortFileName }

    // MARK: Finish

    /// Scores the attempt, writes it to the history, removes the progress. Called once, on the
    /// way into Tổng kết (SK-047; before, the reward), and again, harmlessly, if the app stopped
    /// half way through it.
    private func finish() {
        guard summary == nil else { return }
        let completedAt = now().wholeSeconds
        var quizResults: [ItemResult] = []
        var answers: [AttemptRecord.Answer] = []
        for (slot, item) in quizItems.enumerated() {
            let tries = tries(for: item, in: .quiz)
            guard let scoring = item.answer.scoringItem,
                  case .success(let score) = scoreItem(item: scoring, tries: tries, rules: rules.scoring(forFormat: item.format))
            else { continue }
            quizResults.append(ItemResult(itemId: item.id.uuidString.lowercased(), score: score))
            answers.append(AttemptRecord.Answer(
                itemId: item.id.uuidString.lowercased(), slot: slot + 1, correct: score.finalCorrect,
                points: score.points, answer: tries, hintUsed: progress.hintsUsed.contains(item.key),
                tries: score.triesUsed
            ))
        }
        let warmupResults: [ItemResult] = warmupItems.compactMap { item in
            guard let scoring = item.answer.scoringItem,
                  case .success(let score) = scoreItem(item: scoring, tries: tries(for: item, in: .warmup), rules: rules.scoring(forFormat: item.format))
            else { return nil }
            return ItemResult(itemId: item.id.uuidString.lowercased(), score: score)
        }
        let score = (try? scoreLesson(quizResults: quizResults, warmupResults: warmupResults).get())
            ?? LessonScore(correct: 0, max: quizLength, completed: false)
        // SK-026 D1, SK-040 (main session 12/11, hướng b): Explorer earns no XP. The attempt sends
        // `xp = 0` and nothing is added locally; `rules.json` keeps its values for the other groups.
        // SK-101: the open question and the experiment add their effort XP (`lessonXP`).
        let xp = lessonXP(score: score)
        let localDate = Self.localDate(of: completedAt, in: context.timeZone)

        let history = store?.history().filter { $0.childId == context.childId && $0.lessonId == lesson.id && $0.id != progress.attemptId } ?? []
        var attempts = history.compactMap { record -> LessonAttempt? in
            guard let date = LocalDate(record.localDate) else { return nil }
            return LessonAttempt(
                attemptId: record.id.uuidString.lowercased(),
                completion: .init(at: record.completedAt, localDate: date),
                correct: record.score, max: record.maxScore
            )
        }
        attempts.append(LessonAttempt(
            attemptId: progress.attemptId.uuidString.lowercased(),
            completion: score.completed ? .init(at: completedAt, localDate: localDate) : nil,
            correct: score.correct, max: score.max
        ))
        let stars = computeStars(attempts: attempts, rules: rules.scoring)

        let record = AttemptRecord(
            id: progress.attemptId, childId: context.childId, lessonId: lesson.id, contentVersion: contentVersion,
            startedAt: progress.startedAt, completedAt: completedAt, score: score.correct, maxScore: score.max,
            durationS: max(0, Int(completedAt.timeIntervalSince(progress.startedAt))), xp: xp.total,
            stars: stars.stars, localDate: localDate.description, answers: answers
        )
        do {
            try store?.append(record)
        } catch {
            log.error("history not written: \(String(describing: error), privacy: .public)")
        }
        store?.deleteInProgress(lessonId: lesson.id)
        summary = LessonSummary(score: score, xp: xp, stars: stars, record: record, openResponse: openResponseOutcome)
    }

    /// `local_date` of an instant in the child's time zone (B5.1), for the stars' mastery gap:
    /// the engine's `localDate` (vector `local-date`, SK-022).
    nonisolated static func localDate(of date: Date, in timeZone: TimeZone) -> LocalDate {
        LessonEngine.localDate(at: date, in: timeZone)
    }

    func save() {
        guard summary == nil, let store else { return }
        progress.updatedAt = now().wholeSeconds
        do {
            try store.save(progress)
        } catch {
            log.error("progress not saved: \(String(describing: error), privacy: .public)")
        }
    }
}

extension AttemptProgress.Step {
    /// Tổng kết and the reward come after the attempt is scored and written (SK-047).
    var finishesTheAttempt: Bool {
        self == .recap || self == .reward
    }
}
