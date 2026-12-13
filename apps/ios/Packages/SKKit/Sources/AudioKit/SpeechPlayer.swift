import Foundation
import Observation
import os
import UIKit

/// One thing the child hears when a listen button is tapped or a screen opens: clips in order
/// (for `voice_mode` = `both`, the EN clip of each sentence, then its VI clip). Built by the
/// lesson player from the content; AudioKit only plays it.
public struct Utterance: Hashable, Sendable, Identifiable {
    public struct Clip: Hashable, Sendable {
        /// sha256 of the clip in the content pack (`audio.en` / `audio.vi`).
        public let hash: String
        /// `en` or `vi`.
        public let language: String
        /// What the clip says, for logs and the debug probe.
        public let text: String

        public init(hash: String, language: String, text: String) {
            self.hash = hash
            self.language = language
            self.text = text
        }

        /// `en:Pick the missing word`
        public var label: String { "\(language):\(text)" }
    }

    /// Stable name of what is said (`question.q3`, `word.q5_fish`), for logs and tests.
    public let id: String
    public let clips: [Clip]

    public init(id: String, clips: [Clip]) {
        self.id = id
        self.clips = clips
    }

    /// Nothing to play: no clip in the voice of the profile. Screens hide its listen button.
    public var isEmpty: Bool { clips.isEmpty }

    /// The clips in one language only (`en`, `vi`), same id with the language after it.
    public func only(_ language: String) -> Utterance {
        Utterance(id: "\(id).\(language)", clips: clips.filter { $0.language == language })
    }
}

/// Where the bytes of a clip come from: the content pack, which checks them first (SK-016).
public protocol ClipLoader: Sendable {
    func clipData(for hash: String) async throws -> Data
}

/// What happened, in order, for the debug probe and the tests (no audio is needed to read it).
public struct SpeechStats: Codable, Sendable, Equatable {
    /// `play` and `autoplay` calls with something to play.
    public var requested = 0
    /// Utterances that made a sound (their first clip started), by id.
    public var sounded: [String] = []
    /// Utterances that played to their last clip.
    public var finished: [String] = []
    /// Utterances stopped before their end (another one, `stop()`, leaving the screen).
    public var interrupted: [String] = []
    /// Every clip started, as `language:text`.
    public var heard: [String] = []
    /// Clips that could not play (missing, refused by the pack check, not decodable, a start that
    /// hung past `SpeechPlayer.defaultStartTimeout` or came while one hung, SK-091).
    public var failed: [String] = []
    /// Utterances started by a screen opening, and those not started because VoiceOver is on.
    public var autoplayed: [String] = []
    public var autoplaySkipped: [String] = []
    /// The most players sounding at the same moment (must stay 1: never two voices at once).
    public var maxPlaying = 0

    public init() {}
}

/// How an utterance stopped, for the screens that wait for it (SK-070: Học opens its arrow once
/// the page has been heard).
public struct SpeechEnd: Equatable, Sendable {
    public enum Outcome: Equatable, Sendable {
        /// Played to its last clip (clips that could not load or play are skipped: they still end).
        case finished
        /// Stopped before its end. `next`: the utterance that took its place (a listen button
        /// tapped, a page turned); `nil` when nothing did (`stop()`: leaving the lesson, the app
        /// going to the background; autoplay skipped for VoiceOver).
        case interrupted(next: String?)
    }

    public let id: String
    public let outcome: Outcome

    public init(id: String, outcome: Outcome) {
        self.id = id
        self.outcome = outcome
    }
}

/// Plays the voice of the lesson (SK-016, B7.3): one utterance at a time. A new request stops the
/// one playing, so tapping five listen buttons fast plays only the last. Clips that cannot be
/// loaded are skipped quietly (the text stays on screen).
///
/// - `play(_:)`: a tap on a listen button or a word.
/// - `autoplay(_:)`: a screen opening (instruction, question). Not when VoiceOver is running, so
///   the clip never talks over VoiceOver; the listen buttons still play.
/// - `preload(_:)`: reads and checks the clips of the steps about to show, ahead of the taps.
@MainActor
@Observable
public final class SpeechPlayer {
    /// Id of the utterance playing (or loading its next clip).
    public private(set) var speaking: String?
    /// Clips of the utterance speaking that are over (played or skipped), and how many it has:
    /// Học's "listening" strip (SK-070). Left as they were when it finishes; 0 when stopped.
    public private(set) var clipsDone = 0
    public private(set) var clipsTotal = 0
    public private(set) var stats = SpeechStats()
    /// SK-042 (Duy 13/11): in "Cả hai" only this language plays by itself and on the main listen
    /// buttons and taps (`play`, `autoplay`); the other language plays on its own small button
    /// (`secondVoice(of:)`, `playSecond`). `nil`: every clip plays, as before (English, Tiếng Việt).
    public var firstLanguageOnly: String?

    /// The content pack's clips; `nil` while there is no pack (fixtures: no audio).
    @ObservationIgnored public var loader: (any ClipLoader)?
    /// Whether VoiceOver is on. A launch argument may force it in debug builds (simulators have
    /// no VoiceOver).
    @ObservationIgnored public var isVoiceOverRunning: @MainActor () -> Bool

    @ObservationIgnored private let backend: any ClipBackend
    @ObservationIgnored private var generation = 0
    @ObservationIgnored private var current: Utterance?
    @ObservationIgnored private var queue: ArraySlice<Utterance.Clip> = []
    @ObservationIgnored private var currentSounded = false
    @ObservationIgnored private var cache: [String: Data] = [:]
    @ObservationIgnored private var wanted: Set<String> = []
    @ObservationIgnored private var loading: [String: Task<Data?, Never>] = [:]
    @ObservationIgnored private var durations: [String: TimeInterval] = [:]
    @ObservationIgnored private var endObservers: [ObjectIdentifier: @MainActor (SpeechEnd) -> Void] = [:]
    @ObservationIgnored private let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "audio")

    /// SK-091: how long a clip may take to start before it is skipped (the text stays, the
    /// utterance goes on, Học's arrow opens). Under 1 s so a page whose voice hangs opens within
    /// 1 s; a healthy start takes a few tens of milliseconds.
    public static let defaultStartTimeout: Duration = .milliseconds(750)
    @ObservationIgnored private let startTimeout: Duration
    /// Starts asked of the backend that have not answered yet, by attempt.
    @ObservationIgnored private var openStarts: [Int: (clip: Utterance.Clip, token: Int)] = [:]
    /// Starts given up on (`startTimeout`) that have not answered yet. While there is one, the
    /// audio is stuck: every clip is skipped at once instead of queuing behind it.
    @ObservationIgnored private var hungStarts: Set<Int> = []
    @ObservationIgnored private var attempts = 0

    public init(
        loader: (any ClipLoader)? = nil,
        backend: (any ClipBackend)? = nil,
        startTimeout: Duration = SpeechPlayer.defaultStartTimeout,
        isVoiceOverRunning: @escaping @MainActor () -> Bool = { UIAccessibility.isVoiceOverRunning }
    ) {
        self.loader = loader
        self.backend = backend ?? AVClipBackend()
        self.startTimeout = startTimeout
        self.isVoiceOverRunning = isVoiceOverRunning
    }

    /// SK-113: the run asked for no sound (`MutedClipBackend`, or SK-091's `HangingClipBackend`,
    /// debug builds only). Clips still "play" for their length and end (or are skipped when they
    /// hang), so the lesson goes on as with sound.
    public var isMuted: Bool {
        #if DEBUG
        backend is MutedClipBackend || backend is HangingClipBackend
        #else
        false
        #endif
    }

    /// SK-091: a start hung past `startTimeout` and has not answered yet: clips are skipped.
    public var isAudioStuck: Bool { !hungStarts.isEmpty }

    // MARK: Playing

    /// Plays `utterance` from its start, stopping whatever was playing; with `firstLanguageOnly`,
    /// only its clips in that language (all of them when it has none in that language).
    public func play(_ utterance: Utterance) {
        start(firstVoice(of: utterance))
    }

    /// The part of `utterance` that `play` sounds.
    public func firstVoice(of utterance: Utterance) -> Utterance {
        guard let language = firstLanguageOnly else { return utterance }
        let first = Utterance(id: utterance.id, clips: utterance.clips.filter { $0.language == language })
        return first.isEmpty ? utterance : first
    }

    /// With `firstLanguageOnly`: the clips of `utterance` in the other language(s), for the small
    /// second-language button; `nil` without `firstLanguageOnly`, or when there are none.
    public func secondVoice(of utterance: Utterance) -> Utterance? {
        guard let language = firstLanguageOnly else { return nil }
        let second = Utterance(id: "\(utterance.id).second", clips: utterance.clips.filter { $0.language != language })
        guard !second.isEmpty, second.clips.count < utterance.clips.count else { return nil }
        return second
    }

    /// Plays the second-language part of `utterance` (the small button), stopping what was playing.
    public func playSecond(_ utterance: Utterance) {
        guard let second = secondVoice(of: utterance) else { return }
        start(second)
    }

    private func start(_ utterance: Utterance) {
        interrupt(next: utterance.isEmpty ? nil : utterance.id)
        guard !utterance.isEmpty else { return }
        stats.requested += 1
        generation += 1
        current = utterance
        queue = utterance.clips[...]
        currentSounded = false
        clipsDone = 0
        clipsTotal = utterance.clips.count
        speaking = utterance.id
        log.debug("speak \(utterance.id, privacy: .public): \(utterance.clips.count) clip(s)")
        playNextClip(generation)
    }

    /// A screen opened: plays `utterance` unless VoiceOver is running. Stops what was playing
    /// either way (it belonged to the screen before).
    public func autoplay(_ utterance: Utterance) {
        guard !utterance.isEmpty else {
            interrupt(next: nil)
            return
        }
        if isVoiceOverRunning() {
            interrupt(next: nil)
            stats.autoplaySkipped.append(utterance.id)
            log.notice("autoplay skipped (VoiceOver): \(utterance.id, privacy: .public)")
            return
        }
        stats.autoplayed.append(utterance.id)
        play(utterance)
    }

    /// Silence (leaving a lesson, the app going to the background).
    public func stop() {
        interrupt(next: nil)
    }

    /// `next`: the utterance about to start in its place, if any (`SpeechEnd`).
    private func interrupt(next: String?) {
        generation += 1
        backend.stop()
        let stopped = current
        current = nil
        queue = []
        speaking = nil
        clipsDone = 0
        clipsTotal = 0
        if let stopped {
            stats.interrupted.append(stopped.id)
            notify(SpeechEnd(id: stopped.id, outcome: .interrupted(next: next)))
        }
    }

    // MARK: Ends

    /// Calls `handler` each time an utterance ends, finished or stopped (SK-070), until
    /// `stopObservingEnds(by:)` with the same `owner`. One handler per owner.
    public func observeEnds(by owner: AnyObject, _ handler: @escaping @MainActor (SpeechEnd) -> Void) {
        endObservers[ObjectIdentifier(owner)] = handler
    }

    public func stopObservingEnds(by owner: AnyObject) {
        endObservers[ObjectIdentifier(owner)] = nil
    }

    private func notify(_ end: SpeechEnd) {
        for handler in endObservers.values { handler(end) }
    }

    private func playNextClip(_ token: Int) {
        guard token == generation, let utterance = current else { return }
        guard let clip = queue.popFirst() else {
            stats.finished.append(utterance.id)
            current = nil
            speaking = nil
            notify(SpeechEnd(id: utterance.id, outcome: .finished))
            return
        }
        if let data = cache[clip.hash] {
            start(clip, data: data, token: token)
            return
        }
        Task { [weak self] in
            guard let self else { return }
            let data = await self.load(clip.hash)
            guard token == self.generation else { return }
            if let data {
                self.start(clip, data: data, token: token)
            } else {
                self.skip(clip, token: token, reason: "unavailable")
            }
        }
    }

    /// SK-091: the backend starts the clip without holding the main actor and answers once
    /// (`ClipBackend.start`); a start that has not answered in `startTimeout` is skipped, and
    /// while one hangs every next clip is skipped at once.
    private func start(_ clip: Utterance.Clip, data: Data, token: Int) {
        guard hungStarts.isEmpty else {
            skip(clip, token: token, reason: "audio stuck (SK-091)")
            return
        }
        attempts += 1
        let attempt = attempts
        openStarts[attempt] = (clip, token)
        backend.start(data, onFinish: { [weak self] in self?.clipEnded(token) }) { [weak self] error in
            self?.startAnswered(attempt, error: error)
        }
        guard openStarts[attempt] != nil else { return }  // answered at once
        let timeout = startTimeout
        Task { [weak self] in
            try? await Task.sleep(for: timeout)
            self?.startTimedOut(attempt)
        }
    }

    private func startAnswered(_ attempt: Int, error: (any Error)?) {
        if hungStarts.remove(attempt) != nil {
            log.notice("clip start answered after the timeout (SK-091): \(error.map { String(describing: $0) } ?? "started", privacy: .public)")
            return
        }
        guard let (clip, token) = openStarts.removeValue(forKey: attempt) else { return }
        // Replaced or stopped meanwhile: the backend keeps that start silent (`stop()`).
        guard token == generation else { return }
        if let error {
            skip(clip, token: token, reason: String(describing: error))
        } else {
            clipStarted(clip)
        }
    }

    private func startTimedOut(_ attempt: Int) {
        guard let (clip, token) = openStarts.removeValue(forKey: attempt) else { return }
        hungStarts.insert(attempt)
        log.error("clip start hung (SK-091), skipped: \(clip.language, privacy: .public) \(clip.hash.prefix(12), privacy: .public)")
        guard token == generation else { return }
        // Whatever it does when it answers, it must not sound now.
        backend.stop()
        skip(clip, token: token, reason: "start timed out (SK-091)")
    }

    private func clipStarted(_ clip: Utterance.Clip) {
        if !currentSounded, let current {
            currentSounded = true
            stats.sounded.append(current.id)
        }
        stats.heard.append(clip.label)
        stats.maxPlaying = max(stats.maxPlaying, backend.playingCount)
        log.info("play \(self.current?.id ?? "-", privacy: .public) \(clip.language, privacy: .public) \(clip.hash.prefix(12), privacy: .public)")
    }

    private func clipEnded(_ token: Int) {
        guard token == generation else { return }
        clipsDone += 1
        playNextClip(token)
    }

    /// A clip that cannot play is skipped quietly: the next clip (or nothing) follows.
    private func skip(_ clip: Utterance.Clip, token: Int, reason: String) {
        stats.failed.append(clip.label)
        clipsDone += 1
        log.error("clip skipped \(clip.language, privacy: .public) \(clip.hash.prefix(12), privacy: .public): \(reason, privacy: .public)")
        playNextClip(token)
    }

    // MARK: Loading

    /// Keeps the clips of `hashes` read and checked ahead of time (the steps showing and next),
    /// and forgets the others.
    public func preload(_ hashes: some Sequence<String>) {
        wanted = Set(hashes)
        cache = cache.filter { wanted.contains($0.key) }
        for hash in wanted where cache[hash] == nil && loading[hash] == nil {
            Task { [weak self] in _ = await self?.load(hash) }
        }
    }

    /// Clips read ahead and kept (tests).
    public var preloaded: Set<String> { Set(cache.keys) }

    /// How far the clip sounding is (0…1), when the backend can tell (SK-070 strip).
    public var currentClipProgress: Double? { backend.currentProgress }

    /// How long `utterance` sounds, when every one of its clips is already read (SK-070: the
    /// safety delay of Học); `nil` otherwise, or when the backend cannot tell.
    public func knownDuration(of utterance: Utterance) -> TimeInterval? {
        guard !utterance.isEmpty else { return nil }
        var total: TimeInterval = 0
        for clip in utterance.clips {
            if let known = durations[clip.hash] {
                total += known
                continue
            }
            guard let data = cache[clip.hash], let seconds = backend.duration(of: data) else { return nil }
            durations[clip.hash] = seconds
            total += seconds
        }
        return total
    }

    private func load(_ hash: String) async -> Data? {
        if let data = cache[hash] { return data }
        if let task = loading[hash] { return await task.value }
        guard let loader else { return nil }
        let task = Task<Data?, Never> {
            try? await loader.clipData(for: hash)
        }
        loading[hash] = task
        let data = await task.value
        loading[hash] = nil
        if let data, wanted.contains(hash) { cache[hash] = data }
        return data
    }
}
