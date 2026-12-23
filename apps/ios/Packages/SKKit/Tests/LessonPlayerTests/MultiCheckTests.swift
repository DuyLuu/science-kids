import ContentModel
import Foundation
import LessonEngine
import Testing
@testable import LessonPlayer

/// SK-213: after a wrong try of a `multi_choice` the check button waits, so a double tap costs one
/// try. The lesson is `TestContent/discoverer/fixture-discoverer-multi`; the taps themselves are
/// in `SK213DoubleCheckUITests`.
@MainActor
@Suite struct MultiCheckTests {
    @Test func openWithPicksAndNoTry() {
        #expect(MultiCheck.lock(chosen: [], tries: [], settling: false) == .nothingChosen)
        #expect(MultiCheck.lock(chosen: ["a"], tries: [], settling: false) == nil)
    }

    /// A card is missing: the same picks stay locked however long the child waits; one card more,
    /// or another one, opens the button. The order of the taps does not matter.
    @Test func samePicksWaitForAnotherChoice() {
        let tries: [Try] = [.selectedSet(["a", "b"])]
        #expect(MultiCheck.lock(chosen: ["a", "b"], tries: tries, settling: true) == .sameAsLastTry)
        #expect(MultiCheck.lock(chosen: ["b", "a"], tries: tries, settling: false) == .sameAsLastTry)
        #expect(MultiCheck.lock(chosen: ["a", "b", "c"], tries: tries, settling: false) == nil)
        #expect(MultiCheck.lock(chosen: ["a"], tries: tries, settling: false) == nil)
    }

    /// The wrong card was taken out: only the double tap is held back.
    @Test func changedPicksWaitPastADoubleTap() {
        let tries: [Try] = [.selectedSet(["a", "x"])]
        #expect(MultiCheck.lock(chosen: ["a"], tries: tries, settling: true) == .settling)
        #expect(MultiCheck.lock(chosen: ["a"], tries: tries, settling: false) == nil)
        #expect(MultiCheck.recheck == .milliseconds(800), "the web's RECHECK_MS")
    }

    /// Every pick was wrong: nothing is left to check.
    @Test func onlyWrongPicks() {
        #expect(MultiCheck.lock(chosen: [], tries: [.selectedSet(["x"])], settling: false) == .nothingChosen)
    }

    /// The second try is scored as before: right late, no point; wrong again, out of tries.
    @Test func theSecondTryIsScoredAsBefore() throws {
        let harness = try SessionHarness(lesson: MultiInstructionTests.fixture())
        defer { harness.cleanUp() }
        let session = harness.session()
        let item = session.warmupItems[0]
        guard case .retry = session.submit(.selectedSet(["w1_wells", "w1_cars"]), for: item, in: .warmup) else {
            Issue.record("one wrong try leaves one more")
            return
        }
        #expect(MultiCheck.lock(chosen: ["w1_wells"], tries: session.tries(for: item, in: .warmup), settling: true) == .settling)
        #expect(session.tries(for: item, in: .warmup).count == 1)
        let right = Try.selectedSet(["w1_wells", "w1_fields"])
        #expect(session.submit(right, for: item, in: .warmup) == .done(correct: true, firstTry: false, last: right))

        let other = session.warmupItems[1]
        session.submit(.selectedSet(["w2_hen"]), for: other, in: .warmup)
        let last = Try.selectedSet(["w2_ant"])
        #expect(session.submit(last, for: other, in: .warmup) == .done(correct: false, firstTry: false, last: last))
    }

    /// SK-215: the lesson closed after a wrong try and opened again (a new session on the same
    /// store): the right cards of that try are chosen, one try is left, and the button follows the
    /// same rule. w1: a wrong card went, so the button is open; w2: a card is missing, so the same
    /// picks wait for another choice.
    @Test func aReopenedQuestionKeepsTheRightPicks() throws {
        let harness = try SessionHarness(lesson: MultiInstructionTests.fixture())
        defer { harness.cleanUp() }
        let first = harness.session()
        first.submit(.selectedSet(["w1_cars", "w1_wells"]), for: first.warmupItems[0], in: .warmup)
        first.submit(.selectedSet(["w2_fish"]), for: first.warmupItems[1], in: .warmup)

        let again = harness.session()
        let w1 = again.warmupItems[0], w2 = again.warmupItems[1]
        func kept(_ item: QuizItem) -> [String] { MultiCheck.kept(item, status: again.status(of: item, in: .warmup)) }
        func lock(_ item: QuizItem, _ chosen: [String]) -> MultiCheck.Lock? {
            MultiCheck.lock(chosen: chosen, tries: again.tries(for: item, in: .warmup), settling: false)
        }
        #expect(kept(w1) == ["w1_wells"])
        #expect(lock(w1, kept(w1)) == nil)
        #expect(kept(w2) == ["w2_fish"])
        #expect(lock(w2, kept(w2)) == .sameAsLastTry)
        #expect(lock(w2, kept(w2) + ["w2_duck"]) == nil)

        // One try left, not two.
        #expect(again.tries(for: w1, in: .warmup).count == 1)
        let right = Try.selectedSet(["w1_wells", "w1_fields"])
        #expect(again.submit(right, for: w1, in: .warmup) == .done(correct: true, firstTry: false, last: right))
        let wrong = Try.selectedSet(["w2_fish", "w2_ant"])
        #expect(again.submit(wrong, for: w2, in: .warmup) == .done(correct: false, firstTry: false, last: wrong))
    }

    /// SK-216: once done, right or out of tries, the right cards of the last try keep their tick; a
    /// right card of an earlier try, taken out since, has none.
    @Test func aDoneQuestionKeepsTheRightPicksOfTheLastTry() throws {
        let harness = try SessionHarness(lesson: MultiInstructionTests.fixture())
        defer { harness.cleanUp() }
        let first = harness.session()
        let w1 = first.warmupItems[0], w2 = first.warmupItems[1]
        first.submit(.selectedSet(["w1_wells", "w1_fields"]), for: w1, in: .warmup)
        first.submit(.selectedSet(["w2_fish", "w2_duck", "w2_hen"]), for: w2, in: .warmup)
        first.submit(.selectedSet(["w2_fish"]), for: w2, in: .warmup)
        for session in [first, harness.session()] {
            #expect(MultiCheck.kept(w1, status: session.status(of: w1, in: .warmup)) == ["w1_wells", "w1_fields"])
            #expect(session.status(of: w2, in: .warmup) == .done(correct: false, firstTry: false, last: .selectedSet(["w2_fish"])))
            #expect(MultiCheck.kept(w2, status: session.status(of: w2, in: .warmup)) == ["w2_fish"])
        }
        let wrongLast = QuestionStatus.done(correct: false, firstTry: false, last: .selectedSet(["w1_cars", "w1_wells"]))
        #expect(MultiCheck.kept(w1, status: wrongLast) == ["w1_wells"], "no tick on a wrong card")
    }

    /// Nothing is chosen for the child before a try, when every pick was wrong, or in another
    /// format.
    @Test func nothingElseIsKept() throws {
        let lesson = try MultiInstructionTests.fixture()
        let item = lesson.warmup[0]
        #expect(MultiCheck.kept(item, status: .open) == [])
        #expect(MultiCheck.kept(item, status: .retry(last: .selectedSet(["w1_cars", "w1_books"]))) == [])
        let fill = try #require(lesson.quiz.first { $0.format == "fill_blank_bank" })
        #expect(MultiCheck.kept(fill, status: .retry(last: .filled(["q1_toys"]))) == [])
    }

    /// Tester SK-215: a try with no right card, in Khởi động and in the quiz, then the lesson opened
    /// again: nothing chosen, one try left, the cards in the same order.
    @Test func reopenedWithNoRightPick() throws {
        let harness = try SessionHarness(lesson: MultiInstructionTests.fixture())
        defer { harness.cleanUp() }
        let first = harness.session()
        let item = first.warmupItems[0]
        let order = first.shownOptions(item).map(\.key)
        first.submit(.selectedSet(["w1_cars", "w1_books"]), for: item, in: .warmup)

        let again = harness.session()
        let same = again.warmupItems[0]
        let status = again.status(of: same, in: .warmup)
        #expect(status == .retry(last: .selectedSet(["w1_cars", "w1_books"])))
        #expect(MultiCheck.kept(same, status: status) == [])
        #expect(MultiCheck.lock(chosen: [], tries: again.tries(for: same, in: .warmup), settling: false) == .nothingChosen)
        #expect(again.shownOptions(same).map(\.key) == order)
    }

    /// Tester SK-215: a try saved on an older pack, with a card the question no longer has: the
    /// question opens again and nothing is chosen.
    @Test func aSavedTryOfARemovedCardKeepsNothing() throws {
        let harness = try SessionHarness(lesson: MultiInstructionTests.fixture())
        defer { harness.cleanUp() }
        let first = harness.session()
        first.submit(.selectedSet(["w1_wells", "w1_cars"]), for: first.warmupItems[0], in: .warmup)

        let url = try Repo.find("apps/ios/TestContent/discoverer/fixture-discoverer-multi/01-fixture-discoverer-multi-lesson.json")
        let text = try String(contentsOf: url, encoding: .utf8).replacingOccurrences(of: "\"w1_cars\"", with: "\"w1_trucks\"")
        let newer = try SessionHarness(lesson: ContentDecoder().decodeLesson(from: Data(text.utf8)))
        defer { newer.cleanUp() }
        let session = LessonSession(
            lesson: newer.lesson, rules: newer.rules,
            context: .init(childId: harness.child, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: .bilingual, voiceMode: .both),
            store: harness.store, now: { harness.clock.now }
        )
        let item = session.warmupItems[0]
        #expect(session.status(of: item, in: .warmup) == .open)
        #expect(MultiCheck.kept(item, status: session.status(of: item, in: .warmup)) == [])
    }

    /// VoiceOver on the locked button.
    @Test func hintSaysWhyTheButtonWaits() {
        #expect(MultiCheck.hint(nil, tried: true, wrong: "Not yet", rule: "Pick the right answer or answers.") == nil)
        #expect(MultiCheck.hint(.nothingChosen, tried: false, wrong: "Not yet", rule: "Pick the right answer or answers.")
            == "Pick the right answer or answers.")
        for lock in [MultiCheck.Lock.sameAsLastTry, .settling, .nothingChosen] {
            #expect(MultiCheck.hint(lock, tried: true, wrong: "Not yet", rule: "Pick the right answer or answers.")
                == "Not yet. Pick the right answer or answers.")
        }
    }
}
