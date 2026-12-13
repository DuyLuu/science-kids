#if DEBUG
import Foundation
import os

/// SK-091: a `ClipBackend` whose every start hangs, as when Core Audio is stuck on a device: the
/// start waits `hang` seconds on a queue of its own (never on the main actor, as `AVClipBackend`
/// prepares and starts its players), then plays muted (`MutedClipBackend`) if nothing replaced it.
/// `SpeechPlayer` gives up on it after `SpeechPlayer.defaultStartTimeout`, so the lesson goes on without
/// sound and Học's arrow opens.
///
/// The app picks it only in debug builds, from `-SKHangAudio YES` or `SK_HANG_AUDIO=1`
/// (`AudioHang.isRequested`); it never sounds either way.
@MainActor
public final class HangingClipBackend: ClipBackend {
    /// How long each start waits before it answers.
    public let hang: TimeInterval
    /// Starts asked, and those that answered (after `hang`), for tests and logs.
    public private(set) var startsAsked = 0
    public private(set) var startsAnswered = 0

    private let muted: MutedClipBackend
    private var token = 0
    private var waiting: [Int: (onFinish: @MainActor () -> Void, started: @MainActor ((any Error)?) -> Void)] = [:]
    private let queue = DispatchQueue(label: "ScienceKids.audio.hang")
    private let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "audio")

    public init(hang: TimeInterval = 10, muted: MutedClipBackend = MutedClipBackend()) {
        self.hang = hang
        self.muted = muted
    }

    public func play(_ data: Data, onFinish: @escaping @MainActor () -> Void) throws {
        start(data, onFinish: onFinish) { _ in }
    }

    public func start(_ data: Data, onFinish: @escaping @MainActor () -> Void, started: @escaping @MainActor ((any Error)?) -> Void) {
        stop()
        let token = token
        waiting[token] = (onFinish, started)
        startsAsked += 1
        log.info("hanging clip start (SK-091): \(self.hang, format: .fixed(precision: 1), privacy: .public) s")
        let hang = hang
        queue.async { [weak self] in
            Thread.sleep(forTimeInterval: hang)
            Task { @MainActor in self?.answered(token, data) }
        }
    }

    private func answered(_ token: Int, _ data: Data) {
        startsAnswered += 1
        guard let entry = waiting.removeValue(forKey: token) else { return }
        guard token == self.token else {
            entry.started(ClipBackendError.cancelled)
            return
        }
        do {
            try muted.play(data, onFinish: entry.onFinish)
            entry.started(nil)
        } catch {
            entry.started(error)
        }
    }

    public func stop() {
        token += 1
        muted.stop()
    }

    public var playingCount: Int { muted.playingCount }
    public var currentProgress: Double? { muted.currentProgress }
}

/// SK-091: whether a run asks for the hanging backend: launch argument `-SKHangAudio YES` (also
/// `1`, `true`) or environment `SK_HANG_AUDIO=1`. Debug builds only.
public enum AudioHang {
    public static let argument = "-SKHangAudio"
    public static let environmentKey = "SK_HANG_AUDIO"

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

#if DEBUG
/// SK-091 (from SK-113): `-SKBreakClips YES` (debug builds): every clip reaches the voice player
/// with its first bytes wiped, after the pack's check, as a clip that passed its checksum but is
/// not audio. With `-SKMuteAudio YES` too, `MutedClipBackend` must still refuse it, so the clip
/// shows in `SpeechStats.failed` and `AudioUITests` cannot pass on a pack of broken clips.
public struct BrokenClipsLoader: ClipLoader {
    let next: any ClipLoader

    public init(next: any ClipLoader) {
        self.next = next
    }

    public func clipData(for hash: String) async throws -> Data {
        try Self.broken(await next.clipData(for: hash))
    }

    /// `data` with its first 512 bytes (the container header) set to zero.
    public static func broken(_ data: Data) -> Data {
        var bytes = data
        bytes.replaceSubrange(0..<min(512, bytes.count), with: Data(count: min(512, bytes.count)))
        return bytes
    }
}
#endif
