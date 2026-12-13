#if DEBUG
import Foundation
import Testing
@testable import AudioKit

/// SK-091: a clip start that hangs never holds the main actor, and the utterance goes on without
/// it within 1 s.
@MainActor
@Suite struct HangingAudioTests {
    /// Ticks on the main actor every 10 ms and keeps the longest gap: a main actor held by a
    /// hanging start would show a gap as long as the hang.
    @MainActor
    final class Heartbeat {
        private(set) var longestGap: TimeInterval = 0
        private var task: Task<Void, Never>?

        func start() {
            task = Task { @MainActor [weak self] in
                var last = Date()
                while !Task.isCancelled {
                    try? await Task.sleep(for: .milliseconds(10))
                    let now = Date()
                    self?.longestGap = max(self?.longestGap ?? 0, now.timeIntervalSince(last))
                    last = now
                }
            }
        }

        func stop() { task?.cancel() }
    }

    static func wait(seconds: TimeInterval, until done: @MainActor () -> Bool) async {
        let deadline = Date().addingTimeInterval(seconds)
        while Date() < deadline {
            if done() { return }
            try? await Task.sleep(for: .milliseconds(5))
        }
    }

    @Test func flagOnlyFromArgumentOrEnvironment() {
        #expect(AudioHang.isRequested(arguments: ["app", "-SKHangAudio", "YES"], environment: [:]))
        #expect(AudioHang.isRequested(arguments: ["app"], environment: ["SK_HANG_AUDIO": "1"]))
        #expect(!AudioHang.isRequested(arguments: ["app"], environment: [:]))
        #expect(!AudioHang.isRequested(arguments: ["app", "-SKHangAudio", "NO"], environment: ["SK_HANG_AUDIO": "0"]))
    }

    /// The backend's start hangs 10 s: within 1 s the utterance has ended (both clips skipped),
    /// the main actor never stopped ticking, nothing sounds, and the player says it is stuck.
    @Test func hangingStartEndsTheUtteranceWithinOneSecond() async {
        let backend = HangingClipBackend(hang: 10)
        let speech = SpeechPlayer(loader: FakeLoader(clips: ["en1", "vi1"]), backend: backend, isVoiceOverRunning: { false })
        var ends: [SpeechEnd] = []
        let owner = NSObject()
        speech.observeEnds(by: owner) { ends.append($0) }
        let beat = Heartbeat()
        beat.start()
        let began = Date()
        speech.play(SpeechPlayerTests.utterance("q1", "en1", "vi1"))
        await Self.wait(seconds: 2) { !ends.isEmpty }
        let took = Date().timeIntervalSince(began)
        beat.stop()

        #expect(ends == [SpeechEnd(id: "q1", outcome: .finished)])
        #expect(took <= 1.0, "ended after \(took) s")
        #expect(beat.longestGap < 0.25, "the main actor was held \(beat.longestGap) s")
        #expect(speech.stats.failed == ["en:en1", "vi:vi1"])
        #expect(speech.stats.heard.isEmpty)
        #expect(speech.speaking == nil)
        #expect(speech.isAudioStuck)
        #expect(backend.startsAsked == 1, "the second clip is skipped at once, not queued behind the first")
        #expect(backend.playingCount == 0)
        #expect(speech.isMuted, "the hanging backend never sounds")
    }

    /// The hung start answers late: it stays silent, and the next utterance plays again.
    @Test func lateAnswerStaysSilentAndAudioComesBack() async {
        let backend = HangingClipBackend(hang: 0.2, muted: MutedClipBackend(clipDuration: { _ in 0.02 }))
        let speech = SpeechPlayer(
            loader: FakeLoader(clips: ["en1", "en2"]), backend: backend, startTimeout: .milliseconds(50), isVoiceOverRunning: { false }
        )
        speech.play(SpeechPlayerTests.utterance("q1", "en1"))
        await Self.wait(seconds: 1) { speech.stats.finished == ["q1"] }
        #expect(speech.isAudioStuck)
        await Self.wait(seconds: 1) { backend.startsAnswered == 1 }
        #expect(!speech.isAudioStuck)
        #expect(backend.playingCount == 0, "the late start did not sound")
        #expect(speech.stats.heard.isEmpty)
    }

    /// `AVClipBackend` answers a clip it cannot open later, off the main actor: `start` returns
    /// first (nothing is ever played: the bytes are not audio).
    @Test func avBackendAnswersAfterReturning() async {
        let backend = AVClipBackend()
        var answer: (any Error)??
        backend.start(Data("not audio".utf8), onFinish: {}) { answer = .some($0) }
        #expect(answer == nil, "start returned before the clip was opened")
        await Self.wait(seconds: 3) { answer != nil }
        #expect((answer ?? nil) != nil, "a clip that is not audio fails")
        #expect(backend.playingCount == 0)
    }
}
#endif
