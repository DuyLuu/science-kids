import AVFoundation
import os

/// What sounds a clip. `AVClipBackend` on a device; tests use a fake that records the calls.
@MainActor
public protocol ClipBackend: AnyObject {
    /// Plays `data` (a `.caf` Opus or `.m4a` AAC clip, `ClipFormat`) from the start, stopping
    /// anything playing. Calls `onFinish` once, when the clip ends by itself (not after `stop()`).
    /// Must not block (SK-091): a backend whose start can be slow implements `start` instead.
    func play(_ data: Data, onFinish: @escaping @MainActor () -> Void) throws
    /// SK-091: starts `data` without holding the main actor. Calls `started` once, on the main
    /// actor, with `nil` once the clip sounds or the error that stopped it: at once or later
    /// (`AVClipBackend` prepares and starts the player on its own queue). A `stop()` before then
    /// means the clip never sounds (`started` then gets `ClipBackendError.cancelled`).
    /// The default calls `play` and reports at once.
    func start(_ data: Data, onFinish: @escaping @MainActor () -> Void, started: @escaping @MainActor ((any Error)?) -> Void)
    func stop()
    /// Players sounding now (0 or 1 by design).
    var playingCount: Int { get }
    /// How long the clip `data` lasts, if the backend can tell without playing it (SK-070).
    func duration(of data: Data) -> TimeInterval?
    /// How far the clip sounding is, 0…1, if the backend can tell (SK-070).
    var currentProgress: Double? { get }
}

extension ClipBackend {
    public func duration(of data: Data) -> TimeInterval? { nil }
    public var currentProgress: Double? { nil }

    public func start(_ data: Data, onFinish: @escaping @MainActor () -> Void, started: @escaping @MainActor ((any Error)?) -> Void) {
        do {
            try play(data, onFinish: onFinish)
            started(nil)
        } catch {
            started(error)
        }
    }
}

public enum ClipBackendError: Error, Equatable, Sendable {
    /// `AVAudioPlayer.play()` returned false, or (muted runs) the clip has no readable length.
    case didNotStart
    /// `stop()` (or another clip) came before the clip could start (SK-091).
    case cancelled
}

/// `AVAudioPlayer` (B7.3), with the app's session policy (`AudioSessionPolicy.current`).
///
/// SK-091: the session, `AVAudioPlayer(data:)`, `prepareToPlay` and `play` run on a serial queue
/// of their own, never on the main actor: when Core Audio hangs (a stuck route, a busy session),
/// only that queue waits and the screen keeps taking taps. `SpeechPlayer` gives up on a start
/// that has not answered in `SpeechPlayer.defaultStartTimeout` and goes on without the clip.
@MainActor
public final class AVClipBackend: NSObject, ClipBackend {
    private let policy: AudioSessionPolicy
    private var slots = ClipSlots<AVAudioPlayer>()
    /// Bumped by `stop()`: a start that answers with an older token is stopped, never heard.
    private var token = 0
    private var waiting: [Int: (onFinish: @MainActor () -> Void, started: @MainActor ((any Error)?) -> Void)] = [:]
    /// One for every player (`AVAudioPlayer.delegate` is weak); set on the start queue.
    private lazy var delegate = Delegate(owner: self)
    private let queue = DispatchQueue(label: "ScienceKids.audio.start", qos: .userInitiated)
    private let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "audio")

    public init(policy: AudioSessionPolicy = .current) {
        self.policy = policy
    }

    /// Never blocks and never throws (SK-091): an error is only logged. `SpeechPlayer` uses
    /// `start`, which reports it.
    public func play(_ data: Data, onFinish: @escaping @MainActor () -> Void) throws {
        start(data, onFinish: onFinish) { [log] error in
            if let error { log.error("clip did not start: \(String(describing: error), privacy: .public)") }
        }
    }

    public func start(_ data: Data, onFinish: @escaping @MainActor () -> Void, started: @escaping @MainActor ((any Error)?) -> Void) {
        stop()
        let token = token
        waiting[token] = (onFinish, started)
        let policy = policy
        let log = log
        let delegate = delegate
        queue.async { [weak self] in
            let result: Result<PlayerRef, ClipStartError>
            do {
                policy.activate(log: log)
                let player = try ClipFormat.player(for: data)
                player.delegate = delegate
                player.prepareToPlay()
                guard player.play() else { throw ClipBackendError.didNotStart }
                result = .success(PlayerRef(player: player))
            } catch {
                result = .failure(ClipStartError(description: String(describing: error), isDidNotStart: error as? ClipBackendError == .didNotStart))
            }
            Task { @MainActor in
                self?.answered(token, result)
            }
        }
    }

    private func answered(_ token: Int, _ result: Result<PlayerRef, ClipStartError>) {
        guard let entry = waiting.removeValue(forKey: token) else { return }
        switch result {
        case .success(let ref):
            guard token == self.token else {
                // Stopped (or replaced) while it was starting: silence it before it is heard.
                ref.player.delegate = nil
                ref.player.stop()
                entry.started(ClipBackendError.cancelled)
                return
            }
            slots.add(ref.player, onFinish: entry.onFinish)
            entry.started(nil)
        case .failure(let failure):
            entry.started(failure.isDidNotStart ? ClipBackendError.didNotStart : failure)
        }
    }

    public func stop() {
        token += 1
        for player in slots.removeAll() {
            player.delegate = nil
            player.stop()
        }
    }

    public var playingCount: Int {
        slots.players.filter(\.isPlaying).count
    }

    public var currentProgress: Double? {
        guard let player = slots.players.first(where: \.isPlaying), player.duration > 0 else { return nil }
        return min(max(player.currentTime / player.duration, 0), 1)
    }

    public func duration(of data: Data) -> TimeInterval? {
        guard let player = try? ClipFormat.player(for: data), player.duration > 0 else { return nil }
        return player.duration
    }

    fileprivate func ended(_ player: AVAudioPlayer) {
        // Called after `slots` is updated: `onFinish` starts the next clip, which stops and adds.
        slots.ended(player)?()
    }
}

/// Why a clip did not start on the start queue, carried to the main actor as text.
struct ClipStartError: Error, Sendable, CustomStringConvertible {
    let description: String
    let isDidNotStart: Bool
}

/// The players sounding and what to call when each ends by itself (SK-060, finding 6).
///
/// The end of a clip comes from the delegate on another thread and reaches the main actor a
/// moment later. If a tap starts the next clip in that moment, the ended player is already
/// released and the new one may sit at the same address: keyed by `ObjectIdentifier` alone, the
/// late "ended" removed the new player (releasing it, so it went silent) and ran its `onFinish`.
/// Here the late call carries the player itself (kept alive until it arrives) and only ends the
/// slot holding that very object.
struct ClipSlots<Player: AnyObject> {
    private var entries: [ObjectIdentifier: (player: Player, onFinish: @MainActor () -> Void)] = [:]

    var players: [Player] { entries.values.map(\.player) }

    mutating func add(_ player: Player, onFinish: @escaping @MainActor () -> Void) {
        entries[ObjectIdentifier(player)] = (player, onFinish)
    }

    /// Forgets every player (`stop()`); their `onFinish` is not called.
    mutating func removeAll() -> [Player] {
        defer { entries.removeAll() }
        return players
    }

    /// `player` ended by itself: forgets it and returns its `onFinish` (once), if it is still the
    /// one in its slot. The caller runs it after this returns: it starts the next clip, which
    /// changes the slots again (calling it in here was a simultaneous access, SK-060).
    mutating func ended(_ player: Player) -> (@MainActor () -> Void)? {
        let id = ObjectIdentifier(player)
        guard let entry = entries[id], entry.player === player else { return nil }
        entries[id] = nil
        return entry.onFinish
    }
}

/// Carries an `AVAudioPlayer` between the start queue, the delegate's thread and the main actor,
/// where it is only compared, kept and stopped.
private struct PlayerRef: @unchecked Sendable {
    let player: AVAudioPlayer
}

/// The players' delegate (SK-091: set on the start queue, so it is not the main-actor backend
/// itself). Hands each end to the backend on the main actor.
private final class Delegate: NSObject, AVAudioPlayerDelegate, @unchecked Sendable {
    weak var owner: AVClipBackend?

    @MainActor init(owner: AVClipBackend) {
        self.owner = owner
    }

    func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        let ref = PlayerRef(player: player)
        Task { @MainActor [weak owner] in owner?.ended(ref.player) }
    }

    func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: (any Error)?) {
        let ref = PlayerRef(player: player)
        Task { @MainActor [weak owner] in owner?.ended(ref.player) }
    }
}
