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
