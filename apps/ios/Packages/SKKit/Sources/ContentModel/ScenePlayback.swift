import Foundation

/// SK-188: where a motion scene stands and what it does next, with no clock and no audio: the
/// page feeds it the time that passed (`advance(by:)`), the child's hands (`play`, `pause`,
/// `scrub`, `jump`, `stepForward`) and the voice's ends (`voiceEnded`); it answers with what to
/// say or stop (`SceneEvent`). Pure, so the rules are unit-tested (ticket: debounce, gate,
/// Reduce Motion) and Android can follow the same table.
///
/// - Running: each stretch from one cue to the next takes `cue.run_seconds` (1–4 s, default 3);
///   on a cue the scene says it and waits for that voice to end (and at least `minimumHold`)
///   before running on. It stops on the last cue.
/// - Dragging: `t` follows the hand; the cue whose region the hand stops in is said after
///   `settleDelay` without a move, once (a fast drag across many cues says only the last). A
///   drag that leaves the region of the voice playing stops that voice at once.
/// - ◀ ▶ and "Bước kế": `t` jumps to the cue (no tween) and the cue is said.
/// - `reachedEnd`: the last cue was reached once (running, dragging or jumping), for the page's
///   arrow (with the guess) and the explanation.
public struct ScenePlayback: Equatable, Sendable {
    /// What the page must do with the voice.
    public enum Event: Equatable, Sendable {
        /// Say cue `index` (its `say`, plus the explanation on the last cue once answered).
        case speak(cue: Int)
        /// Stop the cue voice playing (the hand left its region).
        case stopVoice
    }

    /// Seconds without a move before the cue under the hand is said (ticket: "khoảng 0,4 s").
    public static let settleDelay = 0.4
    /// Least time the run stays on a cue, also when the cue has no clip (fixtures, VoiceOver).
    public static let minimumHold = 1.2

    public let scene: MotionScene
    public private(set) var t: Double
    public private(set) var isPlaying = false
    public private(set) var reachedEnd = false
    /// The cue whose voice is playing (between `speak` and `voiceEnded`).
    public private(set) var voiceCue: Int?
    /// The cue region last said; reset when the hand leaves the region, so coming back says it.
    public private(set) var announced: Int?
    /// Time left on the cue before the run goes on.
    public private(set) var holdLeft = 0.0
    /// The cue to say once the hand has been still for `settleDelay`.
    public private(set) var pending: (cue: Int, wait: Double)?

    public init(scene: MotionScene, t: Double? = nil) {
        self.scene = scene
        self.t = scene.axis.clamp(t ?? scene.axis.min)
        reachedEnd = scene.reachesEnd(self.t) && t != nil
    }

    public static func == (lhs: ScenePlayback, rhs: ScenePlayback) -> Bool {
        lhs.scene == rhs.scene && lhs.t == rhs.t && lhs.isPlaying == rhs.isPlaying && lhs.reachedEnd == rhs.reachedEnd
            && lhs.voiceCue == rhs.voiceCue && lhs.announced == rhs.announced && lhs.holdLeft == rhs.holdLeft
            && lhs.pending?.cue == rhs.pending?.cue && lhs.pending?.wait == rhs.pending?.wait
    }

    /// The cue shown now (subtitle, VoiceOver value).
    public var cueIndex: Int { scene.cueIndex(at: t) }
    public var isOnLastCue: Bool { cueIndex == scene.cues.count - 1 && scene.reachesEnd(t) }
    /// Whether the page needs `advance(by:)` calls (running, holding, or a drag to settle).
    public var needsTime: Bool { isPlaying || pending != nil }

    // MARK: Hands

    /// Chạy: from the end it starts again at `axis.min`. On a cue not said yet it says it first.
    public mutating func play() -> [Event] {
        var events: [Event] = []
        pending = nil
        isPlaying = true
        if scene.reachesEnd(t) {
            if voiceCue != nil { events.append(.stopVoice) }
            voiceCue = nil
            t = scene.axis.min
            announced = nil
            holdLeft = 0
        }
        let shown = cueIndex
        if isExactlyOnCue(shown), announced != shown {
            events += announce(shown)
        }
        return events
    }

    /// Dừng: the scene stops where it is; a voice playing goes on.
    public mutating func pause() {
        isPlaying = false
        holdLeft = 0
    }

    /// The slider: `t` follows the hand, the run stops.
    public mutating func scrub(to value: Double) -> [Event] {
        var events: [Event] = []
        isPlaying = false
        holdLeft = 0
        let before = cueIndex
        t = scene.axis.clamp(value)
        if scene.reachesEnd(t) { reachedEnd = true }
        let now = cueIndex
        if now != before {
            announced = nil
            if voiceCue != nil, voiceCue != now {
                events.append(.stopVoice)
                voiceCue = nil
            }
        }
        pending = (now, Self.settleDelay)
        return events
    }

    /// ◀ ▶ (and VoiceOver's adjustable): `t` jumps to cue `index`, which is said.
    public mutating func jump(toCue index: Int) -> [Event] {
        guard scene.cues.indices.contains(index) else { return [] }
        isPlaying = false
        holdLeft = 0
        pending = nil
        t = scene.cues[index].t
        if scene.reachesEnd(t) { reachedEnd = true }
        if voiceCue == index { return [] }
        var events: [Event] = []
        if voiceCue != nil { events.append(.stopVoice) }
        voiceCue = nil
        events += announce(index)
        return events
    }

    /// ▶: the next cue (none past the last).
    public mutating func next() -> [Event] {
        guard let index = scene.nextCueIndex(after: t) else { return [] }
        return jump(toCue: index)
    }

    /// ◀: the cue shown when past it, else the one before.
    public mutating func previous() -> [Event] {
        guard let index = scene.previousCueIndex(before: t) else { return [] }
        return jump(toCue: index)
    }

    /// "Bước kế" (Reduce Motion): the next cue; from the last cue, the first again.
    public mutating func stepForward() -> [Event] {
        if let index = scene.nextCueIndex(after: t) { return jump(toCue: index) }
        return jump(toCue: 0)
    }

    // MARK: Time and voice

    /// The voice of cue `index` ended (finished, stopped, or there was nothing to play).
    public mutating func voiceEnded(cue index: Int) {
        if voiceCue == index { voiceCue = nil }
    }

    /// `seconds` passed. Returns what to say or stop.
    public mutating func advance(by seconds: Double) -> [Event] {
        guard seconds > 0 else { return [] }
        var events: [Event] = []
        if var waiting = pending {
            waiting.wait -= seconds
            if waiting.wait <= 0 {
                pending = nil
                if announced != waiting.cue, voiceCue != waiting.cue { events += announce(waiting.cue) }
            } else {
                pending = waiting
            }
        }
        guard isPlaying else { return events }
        var left = seconds
        while left > 0, isPlaying {
            // On a cue: wait for its voice and the least hold.
            if voiceCue != nil || holdLeft > 0 {
                let used = min(left, max(holdLeft, 0))
                holdLeft -= used
                left -= used
                if voiceCue != nil || holdLeft > 0 { return events }
                continue
            }
            guard let target = scene.nextCueIndex(after: t) else {
                isPlaying = false
                break
            }
            let speed = scene.speed(toCue: target)
            let goal = scene.cues[target].t
            guard speed > 0 else {
                t = goal
                events += arrive(at: target)
                continue
            }
            let needed = (goal - t) / speed
            // A step that would stop within the cue tolerance below the goal lands on it: else
            // `nextCueIndex(after:)` counts the cue as passed and it would never be said.
            if needed > left, goal - (t + speed * left) > MotionScene.cueTolerance {
                t += speed * left
                left = 0
            } else {
                t = goal
                left -= min(needed, left)
                events += arrive(at: target)
            }
        }
        return events
    }

    // MARK: Inside

    private func isExactlyOnCue(_ index: Int) -> Bool {
        abs(t - scene.cues[index].t) <= MotionScene.cueTolerance
    }

    private mutating func arrive(at index: Int) -> [Event] {
        if scene.reachesEnd(t) { reachedEnd = true }
        return announce(index)
    }

    private mutating func announce(_ index: Int) -> [Event] {
        announced = index
        voiceCue = index
        holdLeft = Self.minimumHold
        if scene.reachesEnd(t) { reachedEnd = true }
        return [.speak(cue: index)]
    }
}
