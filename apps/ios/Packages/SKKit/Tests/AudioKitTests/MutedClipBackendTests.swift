#if DEBUG
import Foundation
import Testing
@testable import AudioKit

/// SK-113: `-SKMuteAudio YES` / `SK_MUTE_AUDIO=1` mute the voice; the lesson goes on as with sound.
@Suite struct AudioMuteFlagTests {
    @Test func argumentOrEnvironmentTurnsItOn() {
        #expect(AudioMute.isRequested(arguments: ["app", "-SKMuteAudio", "YES"], environment: [:]))
        #expect(AudioMute.isRequested(arguments: ["app", "-SKMuteAudio", "1"], environment: [:]))
        #expect(AudioMute.isRequested(arguments: ["app", "-SKMuteAudio", "true"], environment: [:]))
        #expect(AudioMute.isRequested(arguments: ["app"], environment: ["SK_MUTE_AUDIO": "1"]))
        #expect(AudioMute.isRequested(arguments: ["app"], environment: ["SK_MUTE_AUDIO": "YES"]))
    }

    @Test func offByDefault() {
        #expect(!AudioMute.isRequested(arguments: ["app"], environment: [:]))
        #expect(!AudioMute.isRequested(arguments: ["app", "-SKMuteAudio", "NO"], environment: [:]))
        #expect(!AudioMute.isRequested(arguments: ["app", "-SKMuteAudio"], environment: [:]), "value missing")
        #expect(!AudioMute.isRequested(arguments: ["app"], environment: ["SK_MUTE_AUDIO": "0"]))
    }
}

@MainActor
@Suite struct MutedClipBackendTests {
    /// Waits up to 2 s for `done`.
    static func wait(until done: @MainActor () -> Bool) async {
        for _ in 0..<400 {
            if done() { return }
            try? await Task.sleep(for: .milliseconds(5))
        }
    }

    @Test func playsNothingButEndsAfterTheClipLength() async throws {
        let backend = MutedClipBackend(clipDuration: { _ in 0.05 })
        var ended = 0
        try backend.play(Data("en1".utf8)) { ended += 1 }
        #expect(backend.playingCount == 1, "acts as one clip sounding")
        #expect(backend.mutedCount == 1)
        #expect(ended == 0)
        await Self.wait { ended > 0 }
        #expect(ended == 1)
        #expect(backend.playingCount == 0)
        try? await Task.sleep(for: .milliseconds(100))
        #expect(ended == 1, "onFinish once")
    }

    @Test func stopCancelsTheEnd() async throws {
        let backend = MutedClipBackend(clipDuration: { _ in 0.03 })
        var ended = 0
        try backend.play(Data("en1".utf8)) { ended += 1 }
        backend.stop()
        #expect(backend.playingCount == 0)
        try? await Task.sleep(for: .milliseconds(120))
        #expect(ended == 0, "no onFinish after stop()")
    }

    @Test func aNewClipReplacesTheOneSounding() async throws {
        let backend = MutedClipBackend(clipDuration: { _ in 0.03 })
        var ends: [String] = []
        try backend.play(Data("a".utf8)) { ends.append("a") }
        try backend.play(Data("b".utf8)) { ends.append("b") }
        await Self.wait { !ends.isEmpty }
        try? await Task.sleep(for: .milliseconds(60))
        #expect(ends == ["b"])
    }

    @Test func unknownLengthUsesTheFallback() async throws {
        let backend = MutedClipBackend(clipDuration: { _ in nil }, fallbackDuration: 0.02)
        var ended = false
        try backend.play(Data("not m4a".utf8)) { ended = true }
        await Self.wait { ended }
        #expect(ended)
        #expect(MutedClipBackend.headerDuration(Data("not m4a".utf8)) == nil)
    }

    /// Flag on: the player says muted and an utterance still plays to its end (EN → VI).
    @Test func speechPlayerMutedStillFinishes() async {
        let speech = SpeechPlayer(
            loader: FakeLoader(clips: ["en1", "vi1"]),
            backend: MutedClipBackend(clipDuration: { _ in 0.02 }),
            isVoiceOverRunning: { false }
        )
        #expect(speech.isMuted)
        speech.play(SpeechPlayerTests.utterance("q1", "en1", "vi1"))
        await Self.wait { speech.stats.finished == ["q1"] }
        #expect(speech.stats.finished == ["q1"])
        #expect(speech.stats.heard == ["en:en1", "vi:vi1"])
        #expect(speech.stats.failed.isEmpty)
        #expect(speech.stats.maxPlaying == 1)
    }

    /// SK-091 (from SK-113): the default backend reads the clip's header; a clip it cannot read
    /// does not start, so a broken clip still fails on a muted run.
    @Test func unreadableClipThrowsWithTheHeaderLength() throws {
        let backend = MutedClipBackend()
        #expect(throws: ClipBackendError.didNotStart) {
            try backend.play(Data("not audio".utf8)) {}
        }
        #expect(backend.playingCount == 0)
        #expect(backend.mutedCount == 0)
        let good = try ClipDecodeTests.fixture("clip-aac-64k-mono.m4a")
        #expect(throws: ClipBackendError.didNotStart) {
            try backend.play(BrokenClipsLoader.broken(good)) {}
        }
        try backend.play(good) {}
        #expect(backend.playingCount == 1, "a real clip still plays muted")
        backend.stop()
    }

    /// A pack whose clips are broken (`-SKBreakClips YES`): muted, every clip is listed as failed
    /// and nothing counts as heard (what `AudioUITests` checks with `stats.failed.isEmpty`).
    @Test func speechPlayerMutedListsBrokenClipsAsFailed() async throws {
        let good = try ClipDecodeTests.fixture("clip-aac-64k-mono.m4a")
        let speech = SpeechPlayer(
            loader: BrokenClipsLoader(next: BytesLoader(data: good)),
            backend: MutedClipBackend(),
            isVoiceOverRunning: { false }
        )
        speech.play(SpeechPlayerTests.utterance("q1", "en1", "vi1"))
        await Self.wait { speech.stats.finished == ["q1"] }
        #expect(speech.stats.finished == ["q1"], "the lesson still goes on")
        #expect(speech.stats.failed == ["en:en1", "vi:vi1"])
        #expect(speech.stats.heard.isEmpty)
    }

    /// Flag off: the old backend (`AVClipBackend` by default, or a test's own).
    @Test func speechPlayerNotMutedByDefault() {
        #expect(!SpeechPlayer(isVoiceOverRunning: { false }).isMuted)
        #expect(!SpeechPlayer(backend: FakeBackend(), isVoiceOverRunning: { false }).isMuted)
    }
}

/// Every hash gives the same bytes.
struct BytesLoader: ClipLoader {
    let data: Data
    func clipData(for hash: String) async throws -> Data { data }
}
#endif
