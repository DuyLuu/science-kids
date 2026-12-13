import AudioKit
import ContentModel
import Foundation
import Profiles
import Testing
@testable import LessonPlayer

/// SK-070: Học's arrow waits until the page has been heard (A2, A3, A4, A7), with a fake clip
/// backend (no audio), and the "Bé có biết?" fact (C'). The lessons are the iOS Explorer fixture
/// (`apps/ios/TestContent`, no `word_list`) and the Discoverer schema fixture, with stand-in clips
/// on every string (`LessonSpeechTests.voice`).
@MainActor
@Suite struct LearnListenGateTests {
    // MARK: Fakes

    /// Records the clips played; the test ends a clip by hand (`endClip()`).
    @MainActor
    final class Backend: ClipBackend {
        private(set) var played: [String] = []
        private var onFinish: (@MainActor () -> Void)?
        var durations: [String: TimeInterval] = [:]

        func play(_ data: Data, onFinish: @escaping @MainActor () -> Void) throws {
            stop()
            played.append(String(decoding: data, as: UTF8.self))
            self.onFinish = onFinish
        }

        func stop() { onFinish = nil }
        var playingCount: Int { onFinish == nil ? 0 : 1 }
        var isPlaying: Bool { onFinish != nil }

        func endClip() {
            let finish = onFinish
            onFinish = nil
            finish?()
        }

        func duration(of data: Data) -> TimeInterval? {
            durations[String(decoding: data, as: UTF8.self)]
        }
    }

    /// Every clip loads (its bytes are its hash) except `missing`.
    struct Loader: ClipLoader {
        var missing: Set<String> = []

        func clipData(for hash: String) async throws -> Data {
            if missing.contains(hash) { throw CocoaError(.fileNoSuchFile) }
            return Data(hash.utf8)
        }
    }

    /// The safety timer of most tests never fires (cancelled by `detach`).
    static let never: LearnGateDriver.Sleep = { _ in try? await Task.sleep(for: .seconds(3600)) }

    @MainActor
    struct Harness {
        let session: LessonSession
        let player: SpeechPlayer?
        let backend: Backend
        let driver: LearnGateDriver

        var gate: LearnListenGate { session.learnGate }
        var groups: [ExploreGroup] { session.exploreBlock?.groups ?? [] }

        /// Plays the clips one by one to the end of what is speaking.
        func playToEnd() async {
            guard let player else { return }
            for _ in 0..<40 {
                await LearnListenGateTests.settle { backend.isPlaying || player.speaking == nil }
                if player.speaking == nil { return }
                backend.endClip()
            }
        }

        /// Waits for the first clip of what was just asked to start.
        func waitSounding() async {
            await LearnListenGateTests.settle { backend.isPlaying }
        }
    }

    static func settle(until done: @MainActor () -> Bool) async {
        for _ in 0..<200 {
            if done() { return }
            try? await Task.sleep(for: .milliseconds(5))
        }
    }

    static func explorerLesson(voiced: Bool = true, edit: ((inout [String: Any]) -> Void)? = nil) throws -> Lesson {
        var object = try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: ExplorerTests.lessonURL)) as? [String: Any])
        edit?(&object)
        if voiced { object = LessonSpeechTests.voice(object, vietnamese: true) as? [String: Any] ?? object }
        return try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
    }

    static func discovererLesson() throws -> Lesson {
        try LessonSpeechTests.voicedLesson(vietnamese: true)
    }

    /// Adds a `fact` to every group of the first `explore_groups` block.
    static func addFacts(_ object: inout [String: Any]) {
        guard var learn = object["learn"] as? [[String: Any]], var groups = learn[0]["groups"] as? [[String: Any]] else { return }
        for index in groups.indices {
            groups[index]["fact"] = ["en": "Fact \(index) is a surprise.", "vi": "Điều bất ngờ \(index)."]
        }
        learn[0]["groups"] = groups
        object["learn"] = learn
    }

    func harness(
        lesson: Lesson? = nil, presentation: LessonPresentation = .explorer, ageGroup: String? = nil,
        voice: VoiceMode = .both, firstLanguageOnly: String? = "en", voiceOver: Bool = false, withPlayer: Bool = true,
        missing: Set<String> = [], gateOff: Bool = false, sleep: @escaping LearnGateDriver.Sleep = LearnListenGateTests.never
    ) throws -> Harness {
        let session = LessonSession(
            lesson: try lesson ?? Self.explorerLesson(), rules: try ExplorerTests.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: .bilingual,
                           voiceMode: voice, presentation: presentation, ageGroup: ageGroup),
            store: nil
        )
        let backend = Backend()
        let player = withPlayer ? SpeechPlayer(loader: Loader(missing: missing), backend: backend, isVoiceOverRunning: { voiceOver }) : nil
        player?.firstLanguageOnly = firstLanguageOnly
        let driver = LearnGateDriver(session: session, speech: player, gateOff: gateOff, sleep: sleep)
        return Harness(session: session, player: player, backend: backend, driver: driver)
    }

    // MARK: Switches

    @Test func onForExplorerAndDiscovererOffForScientist() throws {
        #expect(LearnListenGate.isOn(forAgeGroup: "explorer"))
        #expect(LearnListenGate.isOn(forAgeGroup: "discoverer"))
        #expect(!LearnListenGate.isOn(forAgeGroup: "scientist"))

        let scientist = try harness(lesson: Self.discovererLesson(), presentation: .discoverer, ageGroup: "scientist")
        scientist.driver.show(scientist.groups[0])
        #expect(!scientist.gate.isLocked)
        #expect(scientist.gate.opening == .off)
        #expect(scientist.gate.listened.isEmpty, "off is not heard")
        scientist.driver.detach()

        let flag = try harness(gateOff: true)
        flag.driver.show(flag.groups[0])
        #expect(flag.gate.opening == .off)
        flag.driver.detach()
    }

    // MARK: A2: heard = one play of the page to its end

    @Test func pageOpensWhenItsVoiceEnds() async throws {
        let h = try harness()
        let group = h.groups[0]
        h.driver.show(group)
        #expect(h.gate.isLocked)
        #expect(h.gate.page?.key == group.key)
        #expect(h.gate.page?.clipCount == h.player?.firstVoice(of: h.session.explorerGroupUtterance(group)).clips.count)
        await h.waitSounding()
        #expect(h.gate.isLocked, "held while it reads")
        await h.playToEnd()
        #expect(!h.gate.isLocked)
        #expect(h.gate.opening == .finished)
        #expect(h.gate.listened == [group.key])
        h.driver.detach()
    }

    @Test func replayRestartsTheWait() async throws {
        let h = try harness()
        let group = h.groups[0]
        h.driver.show(group)
        await h.waitSounding()
        h.backend.endClip()
        // The big speaker mid-way: the play is cut, the new one decides.
        h.player?.play(h.session.explorerGroupUtterance(group))
        await h.waitSounding()
        #expect(h.gate.isLocked, "a play cut by the page's own replay does not count")
        await h.playToEnd()
        #expect(h.gate.opening == .finished)
        h.driver.detach()
    }

    @Test func secondVoicePlayCounts() async throws {
        let h = try harness()
        let group = h.groups[0]
        let full = h.session.explorerGroupUtterance(group)
        h.driver.show(group)
        await h.waitSounding()
        // The small VI speaker cuts the English: still held, until the VI ends.
        h.player?.playSecond(full)
        await h.settle(vi: true)
        #expect(h.gate.isLocked)
        await h.playToEnd()
        #expect(h.gate.opening == .finished)
        #expect(h.backend.played.last?.hasPrefix("vi:") == true)
        h.driver.detach()
    }

    // MARK: A3: "Cả hai" waits for the English only; "Tiếng Việt" for the Vietnamese

    @Test func bothWaitsForEnglishOnly() async throws {
        let h = try harness(voice: .both, firstLanguageOnly: "en")
        h.driver.show(h.groups[0])
        await h.playToEnd()
        #expect(h.gate.opening == .finished)
        #expect(!h.backend.played.isEmpty)
        #expect(h.backend.played.allSatisfy { $0.hasPrefix("en:") }, "no VI played by itself: \(h.backend.played)")
        h.driver.detach()
    }

    @Test func vietnameseWaitsForVietnamese() async throws {
        let h = try harness(voice: .vi, firstLanguageOnly: nil)
        h.driver.show(h.groups[0])
        await h.waitSounding()
        #expect(h.gate.isLocked)
        await h.playToEnd()
        #expect(h.gate.opening == .finished)
        #expect(h.backend.played.allSatisfy { $0.hasPrefix("vi:") })
        h.driver.detach()
    }

    // MARK: A4: a page heard stays open in the attempt; a new attempt waits again

    @Test func heardPageStaysOpenUntilTheLessonIsLeft() async throws {
        let h = try harness()
        let first = h.groups[0], second = h.groups[1]
        h.driver.show(first)
        await h.playToEnd()
        h.driver.show(second)
        await h.waitSounding()
        #expect(h.gate.isLocked, "page 2 not heard")
        // Back to page 1 (never held), then forward at once.
        h.driver.show(first)
        #expect(!h.gate.isLocked)
        #expect(h.gate.opening == .alreadyListened)
        // Page 2 was cut by the page turn: still to be heard.
        h.driver.show(second)
        #expect(h.gate.isLocked)
        h.driver.detach()

        // Leaving the lesson and opening it again: a new session, held again.
        let again = try harness()
        again.driver.show(again.groups[0])
        #expect(again.gate.isLocked)
        again.driver.detach()
    }

    @Test func anEndOfAnotherPageDoesNotOpenThisOne() {
        var gate = LearnListenGate()
        let one = Utterance(id: "learn.explore.a", clips: [.init(hash: "h", language: "en", text: "a")])
        let two = Utterance(id: "learn.explore.b", clips: [.init(hash: "h", language: "en", text: "b")])
        gate.open(key: "a", utterance: one, gated: true, hasPlayer: true, voiceOver: false)
        gate.open(key: "b", utterance: two, gated: true, hasPlayer: true, voiceOver: false)
        gate.handle(SpeechEnd(id: "learn.explore.a", outcome: .interrupted(next: "learn.explore.b")))
        gate.handle(SpeechEnd(id: "learn.explore.a", outcome: .finished))
        #expect(gate.isLocked)
        gate.handle(SpeechEnd(id: "learn.explore.b", outcome: .interrupted(next: "learn.explore.b.second")))
        #expect(gate.isLocked)
        gate.handle(SpeechEnd(id: "learn.explore.b.second", outcome: .finished))
        #expect(gate.opening == .finished)
    }

    // MARK: A7: ways out

    @Test func voiceOverOpensAtOnce() throws {
        let h = try harness(voiceOver: true)
        h.driver.show(h.groups[0])
        #expect(!h.gate.isLocked)
        #expect(h.gate.opening == .voiceOver)
        #expect(h.player?.stats.autoplaySkipped == [h.session.explorerGroupUtterance(h.groups[0]).id])
        h.driver.detach()
    }

    @Test func noPlayerOrNothingToSayOpensAtOnce() throws {
        let none = try harness(withPlayer: false)
        none.driver.show(none.groups[0])
        #expect(none.gate.opening == .noPlayer)
        none.driver.detach()

        let silent = try harness(lesson: Self.explorerLesson(voiced: false))
        silent.driver.show(silent.groups[0])
        #expect(silent.gate.opening == .emptyUtterance)
        silent.driver.detach()
    }

    @Test func missingOrBrokenClipsStillEnd() async throws {
        // Every clip of the page missing from the pack: all skipped, the play ends.
        let lesson = try Self.explorerLesson()
        let session = LessonSession(
            lesson: lesson, rules: try ExplorerTests.rules(),
            context: .init(childId: UUID(), timeZone: .current, languageMode: .bilingual, voiceMode: .both, presentation: .explorer),
            store: nil
        )
        let group = try #require(session.exploreBlock?.groups.first)
        let hashes = Set(session.explorerGroupUtterance(group).clips.map(\.hash))
        let h = try harness(lesson: lesson, missing: hashes)
        h.driver.show(h.groups[0])
        await Self.settle { !h.gate.isLocked }
        #expect(h.gate.opening == .finished)
        #expect(h.backend.played.isEmpty)
        #expect(!(h.player?.stats.failed.isEmpty ?? true))
        h.driver.detach()
    }

    @Test func stoppedFromOutsideOpens() async throws {
        let h = try harness()
        h.driver.show(h.groups[0])
        await h.waitSounding()
        // The app goes to the background (ScienceKidsApp: `speech.stop()`), a call, leaving.
        h.player?.stop()
        #expect(!h.gate.isLocked)
        #expect(h.gate.opening == .stoppedOutside)
        h.driver.detach()
    }

    @Test func safetyDelayOpensAHangingPage() async throws {
        let h = try harness(sleep: { _ in })
        h.driver.show(h.groups[0])
        let delay = try #require(h.gate.page?.safetyDelay)
        #expect(delay <= LearnListenGate.safetyCap)
        await h.waitSounding()
        // The clip never ends (hangs): the timer opens the page.
        await Self.settle { !h.gate.isLocked }
        #expect(h.gate.opening == .safetyTimeout)
        #expect(h.player?.speaking != nil, "the voice still hangs")
        h.driver.detach()
    }

    /// SK-091: the clip backend's start hangs 10 s (Core Audio stuck): within 1 s the page opens
    /// as heard, and the main actor (taps) never stopped answering.
    @Test func hangingAudioOpensThePageWithinOneSecond() async throws {
        #if DEBUG
        let session = LessonSession(
            lesson: try Self.explorerLesson(), rules: try ExplorerTests.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: .bilingual,
                           voiceMode: .both, presentation: .explorer, ageGroup: nil),
            store: nil
        )
        let backend = HangingClipBackend(hang: 10)
        let player = SpeechPlayer(loader: Loader(), backend: backend, isVoiceOverRunning: { false })
        player.firstLanguageOnly = "en"
        let driver = LearnGateDriver(session: session, speech: player, gateOff: false, sleep: Self.never)
        let group = try #require(session.exploreBlock?.groups.first)

        @MainActor final class Gap { var longest: TimeInterval = 0 }
        let gap = Gap()
        let beat = Task { @MainActor in
            var last = Date()
            while !Task.isCancelled {
                try? await Task.sleep(for: .milliseconds(10))
                gap.longest = max(gap.longest, Date().timeIntervalSince(last))
                last = Date()
            }
        }
        let began = Date()
        driver.show(group)
        #expect(session.learnGate.isLocked, "held while it tries to read")
        for _ in 0..<400 where session.learnGate.isLocked {
            try? await Task.sleep(for: .milliseconds(5))
        }
        let took = Date().timeIntervalSince(began)
        beat.cancel()

        #expect(!session.learnGate.isLocked)
        #expect(session.learnGate.opening == .finished, "skipped clips count as heard (SK-070 rule)")
        #expect(took <= 1.0, "opened after \(took) s")
        #expect(gap.longest < 0.25, "the main actor was held \(gap.longest) s")
        #expect(player.isAudioStuck)
        #expect(!(player.stats.failed.isEmpty))
        driver.detach()
        #endif
    }

    // MARK: Tester 25/11 #6: only a stop with nothing in its place opens; another play does not

    @Test func anotherPlayInThePagesPlaceKeepsItHeld() {
        var gate = LearnListenGate()
        let say = Utterance(id: "learn.explore.a", clips: [.init(hash: "h", language: "en", text: "a")])
        gate.open(key: "a", utterance: say, gated: true, hasPlayer: true, voiceOver: false)
        // A button on the page saying something else, or another page's voice.
        gate.handle(SpeechEnd(id: "learn.explore.a", outcome: .interrupted(next: "lesson.explorer.tip")))
        #expect(gate.isLocked)
        gate.handle(SpeechEnd(id: "learn.explore.a", outcome: .interrupted(next: "learn.explore.b")))
        #expect(gate.isLocked)
        // Its end does not open the page either.
        gate.handle(SpeechEnd(id: "lesson.explorer.tip", outcome: .finished))
        #expect(gate.isLocked)
        #expect(gate.listened.isEmpty)
        // A stop with nothing in its place still opens it.
        gate.handle(SpeechEnd(id: "learn.explore.a", outcome: .interrupted(next: nil)))
        #expect(gate.opening == .stoppedOutside)
    }

    @Test func anotherPlayThroughThePlayerLeavesItToTheSafetyDelay() async throws {
        let timer = TimerGate()
        let h = try harness(sleep: timer.sleep)
        h.driver.show(h.groups[0])
        await h.waitSounding()
        h.player?.play(Utterance(id: "lesson.explorer.tip", clips: [.init(hash: "tip", language: "en", text: "Tip")]))
        await h.playToEnd()
        #expect(h.gate.isLocked, "another utterance played to its end: not this page heard")
        await timer.fire()
        await Self.settle { !h.gate.isLocked }
        #expect(h.gate.opening == .safetyTimeout)
        h.driver.detach()
    }

    // MARK: Tester 25/11 #5: the step away and back never holds the page for good

    @Test func resumeKeepsWaitingOnlyForThePagesOwnVoice() {
        var gate = LearnListenGate()
        let say = Utterance(id: "learn.explore.a", clips: [.init(hash: "h", language: "en", text: "a")])
        #expect(gate.resume(speaking: nil) == nil, "no page: nothing to do")
        gate.open(key: "a", utterance: say, gated: true, hasPlayer: true, voiceOver: false)
        #expect(gate.resume(speaking: "learn.explore.a")?.key == "a")
        #expect(gate.resume(speaking: "learn.explore.a.second")?.key == "a")
        #expect(gate.isLocked)
        #expect(gate.resume(speaking: "learn.explore.b") == nil)
        #expect(gate.opening == .endedWhileAway)
        #expect(gate.listened == ["a"])

        var silent = LearnListenGate()
        silent.open(key: "a", utterance: say, gated: true, hasPlayer: true, voiceOver: false)
        #expect(silent.resume(speaking: nil) == nil)
        #expect(silent.opening == .endedWhileAway)

        // An open page stays as it is.
        var open = LearnListenGate()
        open.open(key: "a", utterance: say, gated: false, hasPlayer: true, voiceOver: false)
        #expect(open.resume(speaking: nil) == nil)
        #expect(open.opening == .off)
    }

    /// The voice ends while the step is away (no observer, no timer): back, the page opens.
    @Test func endMissedWhileAwayOpensOnReturn() async throws {
        let h = try harness()
        let group = h.groups[0]
        h.driver.show(group)
        await h.waitSounding()
        h.driver.detach()
        await h.playToEnd()
        #expect(h.gate.isLocked, "the end came while away: not heard by the gate")
        h.driver.attach()
        #expect(!h.gate.isLocked)
        #expect(h.gate.opening == .endedWhileAway)
        #expect(h.gate.listened == [group.key])
        h.driver.detach()
    }

    /// Back while the page still reads: it keeps waiting, and its end opens it.
    @Test func returnWhileStillReadingKeepsWaiting() async throws {
        let h = try harness()
        h.driver.show(h.groups[0])
        await h.waitSounding()
        h.driver.detach()
        h.driver.attach()
        #expect(h.gate.isLocked)
        await h.playToEnd()
        #expect(h.gate.opening == .finished)
        h.driver.detach()
    }

    /// Back while the voice hangs: the safety timer `detach` cancelled runs again.
    @Test func returnRearmsTheSafetyTimer() async throws {
        let timer = TimerGate()
        let h = try harness(sleep: timer.sleep)
        h.driver.show(h.groups[0])
        await h.waitSounding()
        h.driver.detach()
        await timer.fire()
        try? await Task.sleep(for: .milliseconds(50))
        #expect(h.gate.isLocked, "the timer of the opening was cancelled with the step")
        h.driver.attach()
        #expect(h.gate.isLocked, "the page's voice still plays")
        await timer.fire()
        await Self.settle { !h.gate.isLocked }
        #expect(h.gate.opening == .safetyTimeout)
        #expect(h.player?.speaking != nil, "the voice still hangs")
        h.driver.detach()
    }

    // MARK: Tester 25/11 #7: the swipe (simultaneous) still waits for the page's voice

    @Test func swipeDirection() {
        #expect(ExplorerLearnStep.swipeDirection(CGSize(width: -60, height: 10)) == .forward)
        #expect(ExplorerLearnStep.swipeDirection(CGSize(width: 60, height: -10)) == .back)
        #expect(ExplorerLearnStep.swipeDirection(CGSize(width: -30, height: 80)) == nil, "a page scrolling")
        #expect(ExplorerLearnStep.swipeDirection(.zero) == nil)
    }

    @Test func swipeForwardWaitsBackNever() {
        #expect(ExplorerLearnStep.swipeAction(.forward, current: 1, pageCount: 4, held: true) == .hold)
        #expect(ExplorerLearnStep.swipeAction(.forward, current: 1, pageCount: 4, held: false) == .turn(to: 2))
        #expect(ExplorerLearnStep.swipeAction(.forward, current: 3, pageCount: 4, held: false) == .stay, "no page after the last")
        #expect(ExplorerLearnStep.swipeAction(.forward, current: 3, pageCount: 4, held: true) == .hold)
        #expect(ExplorerLearnStep.swipeAction(.back, current: 1, pageCount: 4, held: true) == .turn(to: 0))
        #expect(ExplorerLearnStep.swipeAction(.back, current: 0, pageCount: 4, held: true) == .stay)
    }

    @Test func safetyTimerOfAnEarlierPageDoesNothing() {
        var gate = LearnListenGate()
        let say = Utterance(id: "learn.explore.a", clips: [.init(hash: "h", language: "en", text: "a")])
        let first = gate.open(key: "a", utterance: say, gated: true, hasPlayer: true, voiceOver: false)
        gate.open(key: "a", utterance: say, gated: true, hasPlayer: true, voiceOver: false)
        gate.safetyTimeout(serial: first.serial)
        #expect(gate.isLocked)
    }

    /// The numbers of A7 (ticket "ios-dev (25/11)"): known length + 3 s, else 0.5 s a word + 1 s a
    /// clip + 3 s; never over 25 s.
    @Test func safetyDelayNumbers() throws {
        #expect(LearnListenGate.safetyMargin == 3)
        #expect(LearnListenGate.safetyCap == 25)
        let page = Utterance(id: "p", clips: [
            .init(hash: "1", language: "en", text: "Birds"),
            .init(hash: "2", language: "en", text: "Birds have feathers."),
            .init(hash: "3", language: "en", text: "hen"),
            .init(hash: "4", language: "en", text: "duck"),
        ])
        #expect(LearnListenGate.estimatedDuration(of: page) == 7)
        #expect(LearnListenGate.safetyDelay(for: page, knownDuration: nil) == 10)
        #expect(LearnListenGate.safetyDelay(for: page, knownDuration: 6.5) == 9.5)
        #expect(LearnListenGate.safetyDelay(for: page, knownDuration: 40) == 25)
        let long = Utterance(id: "l", clips: (0..<8).map { .init(hash: "\($0)", language: "en", text: "one two three four five six") })
        #expect(LearnListenGate.safetyDelay(for: long, knownDuration: nil) == 25)
    }

    /// Clip lengths known once the clips are read ahead: the delay uses them.
    @Test func knownClipLengthsSetTheDelay() async throws {
        let h = try harness()
        let group = h.groups[0]
        let first = try #require(h.player?.firstVoice(of: h.session.explorerGroupUtterance(group)))
        for (index, clip) in first.clips.enumerated() { h.backend.durations[clip.hash] = 1 + Double(index) / 2 }
        h.player?.preload(first.clips.map(\.hash))
        await Self.settle { h.player?.preloaded.count == first.clips.count }
        let known = try #require(h.player?.knownDuration(of: first))
        h.driver.show(group)
        #expect(h.gate.page?.safetyDelay == min(known + 3, 25))
        h.driver.detach()
    }

    // MARK: A8: the words page is not held; a lesson without it holds its last group page

    @Test func wordsPageIsNotHeld() async throws {
        let h = try harness(lesson: Self.discovererLesson(), presentation: .discoverer)
        let pages = ExplorerLearnStep.pages(of: h.session)
        guard case .words = try #require(pages.last) else {
            Issue.record("the Discoverer fixture ends on Từ mới")
            return
        }
        h.driver.show(h.groups[0])
        #expect(h.gate.isLocked, "Discoverer group pages are held too")
        h.driver.showWords()
        #expect(!h.gate.isLocked)
        #expect(h.player?.speaking == nil, "Từ mới does not read itself")
        h.driver.detach()
    }

    @Test func lastGroupPageWithoutWordsIsHeld() throws {
        let h = try harness()
        let pages = ExplorerLearnStep.pages(of: h.session)
        guard case .group(let last) = try #require(pages.last) else {
            Issue.record("the Explorer fixture has no word_list: its last page is a group")
            return
        }
        h.driver.show(last)
        #expect(h.gate.isLocked, "the arrow to Chơi waits on the last group page")
        h.driver.detach()
    }

    // MARK: C': the fact

    @Test func factDecodesAndOldContentStillDoes() throws {
        let with = try Self.explorerLesson(voiced: false) { object in
            Self.addFacts(&object)
            // An unknown key of a newer pack is ignored (old apps read new packs).
            guard var learn = object["learn"] as? [[String: Any]], var groups = learn[0]["groups"] as? [[String: Any]] else { return }
            groups[0]["future_field"] = ["x": 1]
            learn[0]["groups"] = groups
            object["learn"] = learn
        }
        guard case .exploreGroups(let explore) = try #require(with.learn.first) else { Issue.record("no explore_groups"); return }
        #expect(explore.groups[0].fact?.en == "Fact 0 is a surprise.")
        #expect(explore.groups[0].fact?.vi == "Điều bất ngờ 0.")
        let without = try Self.explorerLesson(voiced: false)
        guard case .exploreGroups(let old) = try #require(without.learn.first) else { Issue.record("no explore_groups"); return }
        #expect(old.groups.allSatisfy { $0.fact == nil })
    }

    @Test func explorerReadsTheFactInsteadOfTheExamples() throws {
        let lesson = try Self.explorerLesson { Self.addFacts(&$0) }
        let explorer = try harness(lesson: lesson)
        let group = explorer.groups[0]
        let fact = try #require(group.fact)
        #expect(LessonSession.groupSpoken(group, readsFact: true) == [group.label, group.sentence, fact])
        #expect(explorer.session.explorerGroupUtterance(group) == explorer.session.utterance("learn.explore.\(group.key)", list: [group.label, group.sentence, fact]))
        #expect(!explorer.session.explorerGroupUtterance(group).clips.contains { clip in group.examples.contains { $0.en == clip.text } })
        // Read ahead with Học.
        #expect(explorer.session.spokenShown(on: .learn).contains(fact))
        explorer.driver.detach()

        // SK-076 C2: Discoverer reads the fact too (it used to keep the examples).
        let discoverer = try harness(lesson: lesson, presentation: .discoverer)
        #expect(discoverer.session.showsLearnFact)
        #expect(discoverer.session.explorerGroupUtterance(group) == discoverer.session.utterance("learn.explore.\(group.key)", list: [group.label, group.sentence, fact]))
        discoverer.driver.detach()

        // An Explorer group without a fact reads as before.
        let old = try harness()
        let plain = old.groups[0]
        #expect(old.session.explorerGroupUtterance(plain) == old.session.utterance("learn.explore.\(plain.key)", list: [plain.label, plain.sentence] + plain.examples))
        old.driver.detach()
    }

    /// The gate waits for the fact too (it is part of the page's voice).
    @Test func gateWaitsForTheFact() async throws {
        let h = try harness(lesson: Self.explorerLesson { Self.addFacts(&$0) })
        let group = h.groups[0]
        h.driver.show(group)
        await h.playToEnd()
        #expect(h.gate.opening == .finished)
        #expect(h.backend.played.last == "en:\(try #require(group.fact).en)")
        h.driver.detach()
    }
}

/// A safety timer the test lets run (`fire()`): every wait started before it ends then.
final class TimerGate: @unchecked Sendable {
    private let lock = NSLock()
    private var waiting: [CheckedContinuation<Void, Never>] = []

    var sleep: LearnGateDriver.Sleep {
        { [self] _ in
            await withCheckedContinuation { continuation in
                lock.withLock { waiting.append(continuation) }
            }
        }
    }

    private var hasWaiting: Bool {
        lock.withLock { !waiting.isEmpty }
    }

    /// Ends the waits started so far, once there is one (a timer task just made may not have
    /// started yet).
    func fire() async {
        for _ in 0..<200 {
            if hasWaiting { break }
            try? await Task.sleep(for: .milliseconds(5))
        }
        let now = lock.withLock {
            let now = waiting
            waiting = []
            return now
        }
        now.forEach { $0.resume() }
    }
}

extension LearnListenGateTests.Harness {
    /// Waits for a VI clip to start.
    func settle(vi: Bool) async {
        await LearnListenGateTests.settle { backend.isPlaying && backend.played.last?.hasPrefix("vi:") == true }
    }
}
