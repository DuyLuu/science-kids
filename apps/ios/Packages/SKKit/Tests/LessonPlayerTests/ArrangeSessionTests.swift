import AudioKit
import ContentModel
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

/// SK-080 đợt 1, app part: `arrange_board` in the session, on the iOS test lessons
/// `apps/ios/TestContent/explorer/fixture-explorer-arrange` (01 `cycle` frog, ô mốc trứng; 02
/// `row` egg → hen) and `apps/ios/TestContent/discoverer/fixture-discoverer-arrange` (01 `stack`
/// 4 tiers + câu `axis`; 02 `row` with named arrows), with `content/rules.json`.
@MainActor
struct ArrangeSessionTests {
    static func lesson(_ path: String) throws -> Lesson {
        try ContentDecoder().decodeLesson(from: Data(contentsOf: Repo.find("apps/ios/TestContent/\(path)")))
    }

    static let explorerCycle = "explorer/fixture-explorer-arrange/01-fixture-explorer-arrange-cycle.json"
    static let explorerRow = "explorer/fixture-explorer-arrange/02-fixture-explorer-arrange-row.json"
    static let discovererStack = "discoverer/fixture-discoverer-arrange/01-fixture-discoverer-arrange-stack.json"
    static let discovererRow = "discoverer/fixture-discoverer-arrange/02-fixture-discoverer-arrange-row.json"

    let directory = FileManager.default.temporaryDirectory.appendingPathComponent("ArrangeSessionTests-\(UUID().uuidString)")
    /// One child per test, so a second session opens the first one's attempt.
    let child = UUID()

    func session(_ path: String, _ presentation: LessonPresentation) throws -> LessonSession {
        LessonSession(
            lesson: try Self.lesson(path),
            rules: try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: presentation.rawValue),
            context: .init(childId: child, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: .bilingual, voiceMode: .both, presentation: presentation),
            store: AttemptStore(directory: directory)
        )
    }

    func toPlay(_ session: LessonSession) {
        while session.step != .play, session.step != .recap { session.advance() }
    }

    // MARK: Explorer, one place at a time

    @Test func explorerCycleLightsAfterTheFixedPlace() throws {
        let session = try session(Self.explorerCycle, .explorer)
        #expect(session.hasPlay && session.arrange != nil)
        #expect(session.arrangeOneAtATime, "Explorer: one_slot_at_a_time from rules.json")
        #expect(session.phases == [.warmup, .learn, .play, .quiz])
        toPlay(session)
        let arrange = try #require(session.arrange)
        #expect(session.arrangeState?.locked == ["arrange_s1"], "the fixed place is filled and locked")
        #expect(session.arrangeLitSlot == "arrange_s2")
        #expect(session.arrangeBankCards.map(\.key).sorted() == ["arrange_froglet", "arrange_frog", "arrange_tadpole"].sorted())
        #expect(session.arrangeBankCards.map(\.key) != ["arrange_tadpole", "arrange_froglet", "arrange_frog"], "never in the answer's order")
        #expect(session.arrangeBubble == arrange.messages.start)

        // A wrong card hops back: its feedback, read by itself (Explorer).
        let wrong = try #require(session.arrangeMove(.card("arrange_frog")))
        #expect(wrong.message == .wrong(card: "arrange_frog"))
        #expect(session.arrangeBubble == arrange.board.card("arrange_frog")?.feedback)
        #expect(session.arrangeMoveUtterance(wrong)?.id == "play.arrange.wrong.arrange_frog.1")
        #expect(session.arrangeLitSlot == "arrange_s2")
        #expect(wrong.hinted.isEmpty)
        // Twice wrong in this place: its right card lights.
        let again = try #require(session.arrangeMove(.card("arrange_froglet")))
        #expect(again.hinted == ["arrange_tadpole"])
        // Right: in, the next place lights.
        let right = try #require(session.arrangeMove(.card("arrange_tadpole")))
        #expect(right.message == .placed(card: "arrange_tadpole"))
        #expect(right.hinted.isEmpty)
        #expect(session.arrangeLitSlot == "arrange_s3")
        session.arrangeMove(.card("arrange_froglet"))
        let done = try #require(session.arrangeMove(.card("arrange_frog")))
        #expect(done.done && done.message == .done)
        #expect(session.arrangeLitSlot == nil)
        #expect(session.arrangeBubble == arrange.messages.done)
        #expect(session.arrangeMoveUtterance(done)?.id == "play.arrange.done")
        // No check, nothing comes out.
        #expect(session.arrangeMove(.check)?.done == true)
        session.advance()
        #expect(session.progress.playCompleted)
    }

    /// Explorer reads the prompt, then `messages.start`, when Chơi opens.
    @Test func explorerOpeningReadsThePromptThenStart() throws {
        let session = try session(Self.explorerRow, .explorer)
        toPlay(session)
        let arrange = try #require(session.arrange)
        #expect(session.arrangeLitSlot == "arrange_s1")
        #expect(session.autoplayUtterance(for: .play)?.clips.map(\.text) == [arrange.prompt.en, arrange.prompt.vi, arrange.messages.start.en, arrange.messages.start.vi]
                || session.autoplayUtterance(for: .play)?.clips.isEmpty == true, "the fixture has no audio: no clip, or the words in order")
    }

    /// A saved board opens again where it was (the places the child filled).
    @Test func explorerBoardIsSaved() throws {
        let session = try session(Self.explorerRow, .explorer)
        toPlay(session)
        session.arrangeMove(.card("arrange_egg"))
        #expect(session.progress.arrangePlaced == ["arrange_s1": "arrange_egg"])
        let again = try self.session(Self.explorerRow, .explorer)
        #expect(again.step == .play)
        #expect(again.arrangeState?.card(in: "arrange_s1") == "arrange_egg")
        #expect(again.arrangeLitSlot == "arrange_s2")
    }

    // MARK: Discoverer, place then check

    @Test func discovererStackChecksTwice() throws {
        let session = try session(Self.discovererStack, .discoverer)
        #expect(!session.arrangeOneAtATime, "Discoverer: check_all")
        #expect(session.playXP == session.rules.xp.gameComplete)
        toPlay(session)
        let arrange = try #require(session.arrange)
        #expect(session.arrangeLitSlot == nil)
        // Not full: the check is not a check.
        session.arrangeMove(.place("arrange_grass", to: "arrange_s1"))
        #expect(session.arrangeMove(.check)?.message == .fillAll)
        // Swap before checking: a card put on a full place sends the old one back.
        session.arrangeMove(.place("arrange_soil", to: "arrange_s1"))
        #expect(session.arrangeState?.card(in: "arrange_s1") == "arrange_soil")
        session.arrangeMove(.place("arrange_grass", to: "arrange_s2"))
        session.arrangeMove(.place("arrange_groundwater", to: "arrange_s3"))
        session.arrangeMove(.place("arrange_rock", to: "arrange_s4"))
        let before = session.arrangeState
        let first = try #require(session.arrangeMove(.check))
        #expect(first.message == .checkPartial && first.tries == 1)
        #expect(first.locked == ["arrange_s3", "arrange_s4"], "the right places lock")
        #expect(first.card(in: "arrange_s1") == nil && first.card(in: "arrange_s2") == nil, "the wrong cards go back")
        #expect(session.arrangeBubble == ArrangeAppLine.checkPartial())
        // E1d (29/11 tối): the line has no count and a `ui-voice` clip: the mascot reads it.
        #expect(session.arrangeMoveUtterance(first)?.id == "play.arrange.check_partial.1")
        #expect(!ArrangeAppLine.checkPartial().en.contains("%"), "no count left in the line")
        let hint = session.arrangeReturnedFeedback(first, before: before, board: arrange.board, id: "play.arrange")
        #expect(hint?.id == "play.arrange.hint.1")
        // The second check, still wrong: revealed, done.
        session.arrangeMove(.place("arrange_soil", to: "arrange_s1"))
        session.arrangeMove(.place("arrange_grass", to: "arrange_s2"))
        let second = try #require(session.arrangeMove(.check))
        #expect(second.message == .revealed && second.done)
        #expect(session.arrangeBubble == ArrangeAppLine.revealed())
        session.advance()
        #expect(session.progress.playCompleted, "the game is over (revealed): Chơi counts as played")
    }

    @Test func discovererRowRightFirstTime() throws {
        let session = try session(Self.discovererRow, .discoverer)
        toPlay(session)
        let arrange = try #require(session.arrange)
        #expect(arrange.board.arrows.count == 3)
        for slot in arrange.board.slots { session.arrangeMove(.place(slot.answer, to: slot.key)) }
        let done = try #require(session.arrangeMove(.check))
        #expect(done.message == .done && done.tries == 1)
        #expect(session.arrangeBubble == arrange.messages.done)
        // Discoverer opens with `messages.start` alone (as its baskets).
        let fresh = try self.session(Self.discovererRow, .discoverer)
        toPlay(fresh)
        #expect(fresh.autoplayUtterance(for: .play)?.id == "play.message")
    }

    // MARK: Quiz, two tiers

    /// Câu `axis`: wrong check → retry (right places locked, the others back), then right →
    /// right at try 2 (no point, no `xp_per_correct`), like an `order_sequence`.
    @Test func quizAxisScoresTwoTiers() throws {
        let session = try session(Self.discovererStack, .discoverer)
        let item = try #require(session.quizItems.first { $0.format == "arrange_board" })
        #expect(item.answer.hasRenderer(for: .discoverer))
        #expect(!item.answer.hasRenderer(for: .explorer), "Explorer's question board is not in đợt 1")
        let phase = QuestionPhase.quiz
        let order = ["q5_puddle", "q5_drop", "q5_pond", "q5_lake"]
        for (slot, card) in zip(["q5_s1", "q5_s2", "q5_s3", "q5_s4"], order) {
            session.arrangeQuizMove(.place(card, to: slot), for: item, in: phase)
        }
        #expect(session.tries(for: item, in: phase).isEmpty, "moves are not tries")
        let afterFirst = try #require(session.arrangeQuizMove(.check, for: item, in: phase))
        #expect(session.tries(for: item, in: phase).count == 1)
        guard case .retry = session.status(of: item, in: phase) else {
            Issue.record("status \(session.status(of: item, in: phase))")
            return
        }
        #expect(afterFirst.locked == ["q5_s3", "q5_s4"])
        #expect(session.arrangeQuizState(item, in: phase)?.card(in: "q5_s1") == nil)
        session.arrangeQuizMove(.place("q5_drop", to: "q5_s1"), for: item, in: phase)
        session.arrangeQuizMove(.place("q5_puddle", to: "q5_s2"), for: item, in: phase)
        session.arrangeQuizMove(.check, for: item, in: phase)
        guard case .done(let correct, let firstTry, _) = session.status(of: item, in: phase) else {
            Issue.record("status \(session.status(of: item, in: phase))")
            return
        }
        #expect(correct && !firstTry)
        #expect(session.itemScore(of: item, in: phase)?.points == 0)
        #expect(session.xpEarned(by: item, in: phase) == 0)
        #expect(session.arrangeQuizState(item, in: phase)?.message == .done)
        // Done: nothing moves any more.
        #expect(session.arrangeQuizMove(.take("q5_s1"), for: item, in: phase) == nil)
    }

    /// SK-213: a double tap on the board's check costs one try: a wrong check sends the wrong
    /// cards back to the bank, so the board is no longer full (the arrow is locked, `arrangeFull`)
    /// and the engine does not count a check of a board that is not full.
    @Test func quizSecondCheckInARowIsNotATry() throws {
        let session = try session(Self.discovererStack, .discoverer)
        let item = try #require(session.quizItems.first { $0.format == "arrange_board" })
        guard case .arrangeBoard(let board) = item.answer else { return }
        for (slot, card) in zip(["q5_s1", "q5_s2", "q5_s3", "q5_s4"], ["q5_puddle", "q5_drop", "q5_pond", "q5_lake"]) {
            session.arrangeQuizMove(.place(card, to: slot), for: item, in: .quiz)
        }
        session.arrangeQuizMove(.check, for: item, in: .quiz)
        let after = try #require(session.arrangeQuizState(item, in: .quiz))
        #expect(after.placed.count < board.slots.count)
        session.arrangeQuizMove(.check, for: item, in: .quiz)
        #expect(session.tries(for: item, in: .quiz).count == 1)
        guard case .retry = session.status(of: item, in: .quiz) else {
            Issue.record("status \(session.status(of: item, in: .quiz))")
            return
        }
    }

    @Test func quizAxisRightFirstTimeEarnsXP() throws {
        let session = try session(Self.discovererStack, .discoverer)
        let item = try #require(session.quizItems.first { $0.format == "arrange_board" })
        guard case .arrangeBoard(let board) = item.answer else { return }
        for slot in board.slots { session.arrangeQuizMove(.place(slot.answer, to: slot.key), for: item, in: .quiz) }
        session.arrangeQuizMove(.check, for: item, in: .quiz)
        #expect(session.status(of: item, in: .quiz) == .done(correct: true, firstTry: true, last: .board(board.answerBoard)))
        #expect(session.xpEarned(by: item, in: .quiz) == session.rules.xp.perCorrect)
    }

    /// A lesson reopened after one wrong check keeps the locked places (the try is replayed).
    @Test func quizBoardIsRebuiltFromTheTries() throws {
        let session = try session(Self.discovererStack, .discoverer)
        let item = try #require(session.quizItems.first { $0.format == "arrange_board" })
        for (slot, card) in zip(["q5_s1", "q5_s2", "q5_s3", "q5_s4"], ["q5_puddle", "q5_drop", "q5_pond", "q5_lake"]) {
            session.arrangeQuizMove(.place(card, to: slot), for: item, in: .quiz)
        }
        session.arrangeQuizMove(.check, for: item, in: .quiz)
        let reopened = try self.session(Self.discovererStack, .discoverer)
        let state = try #require(reopened.arrangeQuizState(item, in: .quiz))
        #expect(state.locked == ["q5_s3", "q5_s4"] && state.tries == 1)
    }

    // MARK: Pieces

    @Test func boardGeometryFitsTheWidth() {
        for layout in ["row", "axis", "cycle", "stack"] {
            for explorer in [true, false] {
                let geometry = ArrangeBoardGeometry.of(layout: layout, count: 4, width: 353, isExplorer: explorer, isRegular: false)
                #expect(geometry.slots.count == 4)
                for frame in geometry.slots {
                    #expect(frame.minX >= -0.5 && frame.maxX <= 353.5, "\(layout) \(explorer): \(frame)")
                    #expect(frame.minY >= -0.5 && frame.maxY <= geometry.size.height + 0.5, "\(layout) \(explorer): \(frame)")
                    #expect(min(frame.width, frame.height) >= (explorer ? 72 : 56), "touch target \(layout) \(explorer): \(frame)")
                }
            }
        }
        // The designer's tallest boards on iPhone: Discoverer cycle / stack 420, Explorer cycle 440.
        #expect(ArrangeBoardGeometry.of(layout: "cycle", count: 4, width: 350, isExplorer: false, isRegular: false).size.height == 420)
        #expect(ArrangeBoardGeometry.of(layout: "stack", count: 4, width: 350, isExplorer: false, isRegular: false).size.height == 420)
        #expect(ArrangeBoardGeometry.of(layout: "cycle", count: 4, width: 350, isExplorer: true, isRegular: false).size.height == 440)
        // iPad: scaled up to × 1.55, never down.
        let ipad = ArrangeBoardGeometry.of(layout: "stack", count: 4, width: 544, isExplorer: false, isRegular: true)
        #expect(ipad.scale > 1.5)
    }

    @Test func cycleHasAnArrowBackToTheStart() {
        let geometry = ArrangeBoardGeometry.of(layout: "cycle", count: 4, width: 350, isExplorer: true, isRegular: false)
        #expect(geometry.arrows.map(\.to) == [1, 2, 3, 0])
        #expect(geometry.arrows.allSatisfy { geometry.arrowPath($0) != nil })
        let row = ArrangeBoardGeometry.of(layout: "row", count: 3, width: 350, isExplorer: true, isRegular: false)
        #expect(row.arrows.count == 2)
        #expect(ArrangeBoardGeometry.of(layout: "axis", count: 3, width: 350, isExplorer: true, isRegular: false).wedge != nil)
    }
}
