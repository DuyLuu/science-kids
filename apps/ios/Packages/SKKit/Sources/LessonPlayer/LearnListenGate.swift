import AudioKit
import ContentModel
import Foundation
import SwiftUI

/// Học (SK-070, Duy 25/11 "phải cho nghe hết ở mỗi slide mới được bấm next"): the arrow to the
/// next page, and the swipe forward, wait until the page has been heard once. Pure state, no
/// audio and no clock: `LearnGateDriver` feeds it the voice player's ends and the safety delay.
///
/// - Heard = one play of the page's own voice ran to its end: the page opening, the big speaker,
///   or the small VI speaker of "Cả hai" (`<id>.second`). A play cut by another play of the same
///   page (the child taps the speaker again) does not count; the new one does.
/// - "Cả hai" waits for the first voice only (EN, the part that plays by itself, SK-042).
/// - A page heard stays open for the rest of the attempt (`listened`, in `LessonSession`, never
///   saved). Going back is never held.
/// - Ways out, leaning to open: VoiceOver on (no autoplay), no voice player, nothing to say, a
///   play stopped with nothing in its place (the app to the background, a call: `stop()`), the
///   step showing again after its voice ended while it was away (`resume`), and the safety delay
///   from the page opening (`safetyDelay`).
/// - Another utterance taking the page's place (not the page's own) keeps it held: only the page's
///   voice, `stop()` or the safety delay open it (tester 25/11 #6).
/// - Words page: not held (it does not read itself).
public struct LearnListenGate: Equatable, Sendable {
    /// Why a page's arrow is open.
    public enum Opening: String, Equatable, Sendable {
        /// The gate is off for this age group (or `-SKLearnGateOff YES`).
        case off
        case alreadyListened
        case noPlayer
        case emptyUtterance
        case voiceOver
        case finished
        case stoppedOutside
        /// The step went away and showed again with the page's voice no longer playing: its end
        /// was not heard (`resume`).
        case endedWhileAway
        case safetyTimeout
    }

    public struct Page: Equatable, Sendable {
        public let key: String
        /// Id of the page's utterance (`learn.explore.<key>`); its second voice is `<id>.second`.
        public let utteranceID: String
        /// Clips of the first voice (the cells of the "listening" strip before a play starts).
        public let clipCount: Int
        /// Which opening of a page this is (a timer of an earlier opening does nothing).
        public let serial: Int
        /// Seconds from the opening after which the arrow opens anyway.
        public let safetyDelay: TimeInterval
        /// `nil` while held.
        public fileprivate(set) var opening: Opening?

        /// Whether `id` is a play of this page (its first voice or its second).
        public func owns(_ id: String) -> Bool {
            id == utteranceID || id == utteranceID + ".second"
        }
    }

    // MARK: Switches (one place; to `rules` later)

    /// On by age group (PM 25/11, Quyết định 1): Explorer and Discoverer wait, Scientist does not
    /// (it does not read by itself, B4.1).
    public static let onByAgeGroup: [String: Bool] = ["explorer": true, "discoverer": true, "scientist": false]

    public static func isOn(forAgeGroup ageGroup: String) -> Bool {
        onByAgeGroup[ageGroup] ?? false
    }

    // MARK: Safety delay (ticket A7)

    /// Added to the estimated length of the page's voice.
    public static let safetyMargin: TimeInterval = 3
    /// Never held longer than this.
    public static let safetyCap: TimeInterval = 25
    /// Estimate when the clips' lengths are not known yet: per word of the clips' text, per clip.
    public static let secondsPerWord: TimeInterval = 0.5
    public static let secondsPerClip: TimeInterval = 1

    /// The length of `utterance` (`knownDuration` when every clip is read, else the estimate
    /// from its words and clips), plus the margin, at most the cap.
    public static func safetyDelay(for utterance: Utterance, knownDuration: TimeInterval?) -> TimeInterval {
        let estimate = knownDuration ?? estimatedDuration(of: utterance)
        return min(estimate + safetyMargin, safetyCap)
    }

    public static func estimatedDuration(of utterance: Utterance) -> TimeInterval {
        let words = utterance.clips.reduce(0) { $0 + $1.text.split(whereSeparator: \.isWhitespace).count }
        return Double(words) * secondsPerWord + Double(utterance.clips.count) * secondsPerClip
    }

    // MARK: State

    public private(set) var page: Page?
    /// Pages heard (or let through) in this attempt.
    public private(set) var listened: Set<String> = []
    private var serial = 0

    public init() {}

    /// The page shown waits for its voice.
    public var isLocked: Bool {
        guard let page else { return false }
        return page.opening == nil
    }

    /// Why the page shown is open, `nil` while it is held or when no group page shows.
    public var opening: Opening? { page?.opening }

    /// A group page opens. `utterance`: what plays by itself on it, first voice only (the part the
    /// gate waits for). Returns the page (its `safetyDelay` and `serial` for the timer).
    @discardableResult
    public mutating func open(
        key: String, utterance: Utterance, gated: Bool, hasPlayer: Bool, voiceOver: Bool, knownDuration: TimeInterval? = nil
    ) -> Page {
        serial += 1
        var page = Page(
            key: key, utteranceID: utterance.id, clipCount: utterance.clips.count, serial: serial,
            safetyDelay: Self.safetyDelay(for: utterance, knownDuration: knownDuration), opening: nil
        )
        if !gated {
            page.opening = .off
        } else if listened.contains(key) {
            page.opening = .alreadyListened
        } else if !hasPlayer {
            page.opening = .noPlayer
        } else if utterance.isEmpty {
            page.opening = .emptyUtterance
        } else if voiceOver {
            page.opening = .voiceOver
        }
        self.page = page
        if let opening = page.opening, opening != .off { listened.insert(key) }
        return page
    }

    /// A page that does not wait ("Từ mới").
    public mutating func openUnheld() {
        serial += 1
        page = nil
    }

    /// The voice player's end of an utterance.
    public mutating func handle(_ end: SpeechEnd) {
        guard let page, page.opening == nil, page.owns(end.id) else { return }
        switch end.outcome {
        case .finished:
            unlock(.finished)
        case .interrupted(next: .none):
            // Stopped with nothing in its place (`stop()`: the app to the background, a call).
            unlock(.stoppedOutside)
        case .interrupted:
            // Replaced by another play of this page (the speaker tapped again, the VI speaker):
            // that one decides. Replaced by anything else (a button saying something else): still
            // held; the page's own voice or the safety delay opens it.
            break
        }
    }

    /// The step shows again after `LearnGateDriver.detach` (tester 25/11 #5): no end was heard
    /// while it was away and its safety timer was cancelled. `speaking`: the voice player's
    /// utterance now. The page's voice still playing: still held, returns the page (re-arm the
    /// safety timer). Anything else: its end may have been missed and nothing would open it, so
    /// it opens (`endedWhileAway`).
    public mutating func resume(speaking: String?) -> Page? {
        guard let page, page.opening == nil else { return nil }
        if let speaking, page.owns(speaking) { return page }
        unlock(.endedWhileAway)
        return nil
    }

    /// The safety delay of opening `serial` ran out.
    public mutating func safetyTimeout(serial: Int) {
        guard let page, page.serial == serial, page.opening == nil else { return }
        unlock(.safetyTimeout)
    }

    private mutating func unlock(_ opening: Opening) {
        guard var page else { return }
        page.opening = opening
        self.page = page
        listened.insert(page.key)
    }
}

/// Connects `LessonSession.learnGate` to the voice player and the safety timer, and opens each
/// page of Học: the gate first, then the page's voice (so its end is never missed).
@MainActor
final class LearnGateDriver {
    typealias Sleep = @Sendable (TimeInterval) async -> Void

    private let session: LessonSession
    private weak var speech: SpeechPlayer?
    private let gated: Bool
    private let sleep: Sleep
    private var timer: Task<Void, Never>?

    /// `gateOff`: `-SKLearnGateOff YES` (UI tests that run through Học). `sleep`: the safety
    /// timer's wait (tests pass their own).
    init(session: LessonSession, speech: SpeechPlayer?, gateOff: Bool = false,
         sleep: @escaping Sleep = { seconds in try? await Task.sleep(for: .seconds(seconds)) }) {
        self.session = session
        self.speech = speech
        self.gated = !gateOff && LearnListenGate.isOn(forAgeGroup: session.context.ageGroup)
        self.sleep = sleep
        attach()
    }

    /// Listens to the voice player's ends. Again after `detach`, when the step shows again: the
    /// page still held either keeps waiting for its voice still playing (with a new safety timer,
    /// `detach` cancelled the old one) or opens (`LearnListenGate.resume`), never held for good.
    func attach() {
        speech?.observeEnds(by: self) { [weak self] end in
            self?.session.learnGate.handle(end)
        }
        if let page = session.learnGate.resume(speaking: speech?.speaking) { arm(page) }
    }

    /// The step goes away: no more ends, no timer.
    func detach() {
        timer?.cancel()
        timer = nil
        speech?.stopObservingEnds(by: self)
    }

    /// Opens the page of `group` and plays it.
    func show(_ group: ExploreGroup) {
        let full = session.explorerGroupUtterance(group)
        let first = speech?.firstVoice(of: full) ?? full
        let page = session.learnGate.open(
            key: group.key, utterance: first, gated: gated, hasPlayer: speech != nil,
            voiceOver: speech?.isVoiceOverRunning() ?? false, knownDuration: speech?.knownDuration(of: first)
        )
        timer?.cancel()
        timer = nil
        if page.opening == nil { arm(page) }
        speech?.autoplay(full)
    }

    /// The safety timer of `page` (its whole delay from now).
    private func arm(_ page: LearnListenGate.Page) {
        timer?.cancel()
        let serial = page.serial
        let delay = page.safetyDelay
        let sleep = sleep
        timer = Task { [weak self] in
            await sleep(delay)
            guard !Task.isCancelled else { return }
            self?.session.learnGate.safetyTimeout(serial: serial)
        }
    }

    /// SK-188: opens a scene page. Its own rule holds the arrow (the guess and the last cue,
    /// `LessonSession.sceneOpens`), not the voice; `opening` plays when there is one (the guess
    /// before the pick), else the page is silent.
    func showScene(opening: Utterance?) {
        timer?.cancel()
        timer = nil
        session.learnGate.openUnheld()
        if let opening { speech?.autoplay(opening) } else { speech?.stop() }
    }

    /// Opens "Từ mới": not held, silent (it does not read itself).
    func showWords() {
        timer?.cancel()
        timer = nil
        session.learnGate.openUnheld()
        speech?.stop()
    }
}

// MARK: - Environment

private struct LearnListenGateOffKey: EnvironmentKey {
    static let defaultValue = false
}

extension EnvironmentValues {
    /// `-SKLearnGateOff YES` (debug builds): Học never waits for the voice (UI tests that run
    /// through it without checking the gate, SK-070).
    public var learnListenGateOff: Bool {
        get { self[LearnListenGateOffKey.self] }
        set { self[LearnListenGateOffKey.self] = newValue }
    }
}

/// "Bé có biết?" on Học (SK-070, SK-076 mục C2): which age groups show and read a group's `fact`.
/// One place, like the gate's switch: Explorer and Discoverer on (SK-076 Quyết định 1), Scientist
/// off. Off: the page has no note and reads the examples, as before the fact.
public enum LearnFact {
    public static let onByAgeGroup: [String: Bool] = ["explorer": true, "discoverer": true, "scientist": false]

    public static func isOn(forAgeGroup ageGroup: String) -> Bool {
        onByAgeGroup[ageGroup] ?? false
    }
}
