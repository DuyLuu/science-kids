#if DEBUG
import AVFoundation
import os

/// SK-113: a `ClipBackend` that never sounds, for agent and UI-test runs on the simulator.
///
/// `play` never makes an `AVAudioPlayer` play and never activates the audio session. It acts as if
/// the clip played: one clip "sounds" (`playingCount` 1, `currentProgress` moving) for the clip's
/// length, then `onFinish` is called once, so a lesson that waits for a voice (autoplay chains,
/// Học's listen gate) goes on exactly as with sound. `stop()` cancels the pending `onFinish`.
///
/// The app picks it only in debug builds, from `-SKMuteAudio YES` or `SK_MUTE_AUDIO=1`
/// (`AudioMute.isRequested`); release builds do not read either, and do not have this class.
///
/// SK-091 (from SK-113): with the default length (the clip's header), a clip whose length cannot be
/// read throws `ClipBackendError.didNotStart`, as `AVAudioPlayer` would refuse it: a broken clip in
/// the pack still shows in `SpeechStats.failed` (and fails `AudioUITests`) on a muted run. A length
/// closure a test passes in keeps `fallbackDuration` for clips it cannot measure.
@MainActor
public final class MutedClipBackend: ClipBackend {
    /// How long a clip lasts; `nil` when it cannot tell.
    private let clipDuration: (Data) -> TimeInterval?
    /// The length of a clip `clipDuration` cannot measure; `nil` (header reading): it fails.
    private let fallbackDuration: TimeInterval?
    private var generation = 0
    private var pending: (started: Date, length: TimeInterval)?
    private let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "audio")

    /// Clips muted so far (tests, logs).
    public private(set) var mutedCount = 0

    /// Reads each clip's header (`.caf` or `.m4a`) with an `AVAudioPlayer` that is never played
    /// (as `AVClipBackend.duration(of:)` does); a clip it cannot read does not start.
    public init() {
        self.clipDuration = MutedClipBackend.headerDuration
        self.fallbackDuration = nil
    }

    /// Tests: `clipDuration` says how long a clip lasts; `fallbackDuration` when it says `nil`.
    public init(clipDuration: @escaping (Data) -> TimeInterval?, fallbackDuration: TimeInterval = 0.5) {
        self.clipDuration = clipDuration
        self.fallbackDuration = fallbackDuration
    }

    public func play(_ data: Data, onFinish: @escaping @MainActor () -> Void) throws {
        stop()
        guard let measured = clipDuration(data) ?? fallbackDuration else {
            log.error("muted clip (SK-113): no readable length, not started")
            throw ClipBackendError.didNotStart
        }
        let length = max(measured, 0)
        mutedCount += 1
        generation += 1
        let token = generation
        pending = (Date(), length)
        log.info("muted clip (SK-113): \(length, format: .fixed(precision: 2), privacy: .public) s")
        Task { @MainActor [weak self] in
            try? await Task.sleep(for: .seconds(length))
            guard let self, token == self.generation else { return }
            self.pending = nil
            onFinish()
        }
    }

    public func stop() {
        generation += 1
        pending = nil
    }

    public var playingCount: Int { pending == nil ? 0 : 1 }

    public var currentProgress: Double? {
        guard let pending, pending.length > 0 else { return nil }
        return min(max(Date().timeIntervalSince(pending.started) / pending.length, 0), 1)
    }

    public func duration(of data: Data) -> TimeInterval? {
        clipDuration(data)
    }

    /// The length an `AVAudioPlayer` reads from the clip, without playing it.
    public nonisolated static func headerDuration(_ data: Data) -> TimeInterval? {
        guard let player = try? ClipFormat.player(for: data), player.duration > 0 else { return nil }
        return player.duration
    }
}

#endif

/// SK-113: whether a run asks for no sound: launch argument `-SKMuteAudio YES` (also `1`, `true`)
/// or environment `SK_MUTE_AUDIO=1` (also `yes`, `true`). Debug builds only: a release build has
/// no way to read the flag (the app reads it in `#if DEBUG` too).
#if DEBUG
public enum AudioMute {
    public static let argument = "-SKMuteAudio"
    public static let environmentKey = "SK_MUTE_AUDIO"

    public static func isRequested(arguments: [String], environment: [String: String]) -> Bool {
        let truthy: Set<String> = ["yes", "1", "true"]
        if let index = arguments.firstIndex(of: argument), index + 1 < arguments.count,
           truthy.contains(arguments[index + 1].lowercased()) {
            return true
        }
        if let value = environment[environmentKey], truthy.contains(value.lowercased()) {
            return true
        }
        return false
    }
}
#endif
