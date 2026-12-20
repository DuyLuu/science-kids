import AudioKit
import ContentModel
import Foundation
import Observation
import Profiles

/// SK-188: runs one motion scene page: `ScenePlayback` (pure) fed with time, the child's hands
/// and the voice player's ends; its events turn into the cues' voice (`SpeechPlayer`, so the
/// SK-113 mute and the profile's voice apply as everywhere) and the page's gate
/// (`LessonSession.markSceneFinished`).
///
/// - A cue with nothing to hear (no clip in the pack, the fixtures, VoiceOver on) still holds the
///   run for a reading time (`silentReadingTime`), so the subtitle can be read.
/// - The clock is a task that ticks only while the scene runs or a drag is settling.
@MainActor
@Observable
final class SceneDriver {
    let scene: MotionScene
    private(set) var playback: ScenePlayback

    @ObservationIgnored private let session: LessonSession
    @ObservationIgnored private weak var speech: SpeechPlayer?
    @ObservationIgnored private var loop: Task<Void, Never>?
    @ObservationIgnored private var silentEnd: Task<Void, Never>?
    /// The cue whose voice plays now, and its utterance id.
    @ObservationIgnored private var voiceCue: Int?
    @ObservationIgnored private var voiceID: String?

    /// Seconds per word, and the bounds, of a cue with nothing to hear.
    static let secondsPerWord = 0.35
    static let silentRange: ClosedRange<Double> = 1.5...5

    init(scene: MotionScene, session: LessonSession) {
        self.scene = scene
        self.session = session
        // A scene already watched to its end opens on its last cue (going back to the page).
        let finished = session.scenesFinished.contains(scene.key)
        playback = ScenePlayback(scene: scene, t: finished ? scene.cues.last?.t : nil)
    }

    /// Takes the page's voice player and listens to its ends (again after `detach`).
    func attach(speech: SpeechPlayer?) {
        self.speech = speech
        speech?.observeEnds(by: self) { [weak self] end in
            self?.voiceEnded(end)
        }
    }

    /// The page goes away: no clock, no ends; the cue voice stops with the page (the next page
    /// plays its own).
    func detach() {
        loop?.cancel()
        loop = nil
        silentEnd?.cancel()
        silentEnd = nil
        speech?.stopObservingEnds(by: self)
        if playback.isPlaying { playback.pause() }
    }

    // MARK: Hands

    func play() { apply(playback.play()) }
    func pause() { playback.pause() }
    func scrub(to t: Double) { apply(playback.scrub(to: t)) }
    func next() { apply(playback.next()) }
    func previous() { apply(playback.previous()) }
    /// VoiceOver / XCUI setting the adjustable cue to a value more than one away.
    func jump(toCue index: Int) { apply(playback.jump(toCue: index)) }
    func stepForward() { apply(playback.stepForward()) }

    // MARK: Inside

    private func apply(_ events: [ScenePlayback.Event]) {
        for event in events {
            switch event {
            case .speak(let cue): speak(cue)
            case .stopVoice: stopVoice()
            }
        }
        if playback.reachedEnd, !session.scenesFinished.contains(scene.key) {
            session.markSceneFinished(scene)
        }
        startClockIfNeeded()
    }

    private func speak(_ index: Int) {
        silentEnd?.cancel()
        silentEnd = nil
        let utterance = session.sceneCueUtterance(scene, cue: index)
        voiceCue = index
        guard let speech, !speech.firstVoice(of: utterance).isEmpty, !speech.isVoiceOverRunning() else {
            // Nothing to hear: the run waits a reading time, as if the line were read.
            voiceID = nil
            if speech?.speaking != nil { speech?.stop() }
            let seconds = Self.silentReadingTime(scene.cues[index].say, language: LessonChrome.language(for: session.languageMode))
            silentEnd = Task { [weak self] in
                try? await Task.sleep(for: .seconds(seconds))
                guard !Task.isCancelled, let self else { return }
                self.finishVoice(index)
            }
            return
        }
        voiceID = utterance.id
        speech.play(utterance)
    }

    /// The reading time of a line with no clip: its words, within `silentRange`.
    static func silentReadingTime(_ say: Spoken, language: ContentLanguage) -> Double {
        let words = say.text(in: language).split(whereSeparator: \.isWhitespace).count
        return min(max(Double(words) * secondsPerWord, silentRange.lowerBound), silentRange.upperBound)
    }

    private func voiceEnded(_ end: SpeechEnd) {
        guard let cue = voiceCue, let id = voiceID, end.id == id || end.id == id + ".second" else { return }
        // Played again (the listen button): that play decides.
        if case .interrupted(let next) = end.outcome, let next, next == id || next == id + ".second" { return }
        finishVoice(cue)
    }

    private func finishVoice(_ cue: Int) {
        guard voiceCue == cue else { return }
        voiceCue = nil
        voiceID = nil
        playback.voiceEnded(cue: cue)
    }

    private func stopVoice() {
        silentEnd?.cancel()
        silentEnd = nil
        if let id = voiceID, let speaking = speech?.speaking, speaking == id || speaking == id + ".second" {
            speech?.stop()
        }
        if let cue = voiceCue { playback.voiceEnded(cue: cue) }
        voiceCue = nil
        voiceID = nil
    }

    private func startClockIfNeeded() {
        guard loop == nil, playback.needsTime else { return }
        loop = Task { [weak self] in
            let clock = ContinuousClock()
            var last = clock.now
            while !Task.isCancelled {
                try? await Task.sleep(for: .milliseconds(16))
                guard let self, !Task.isCancelled else { return }
                let now = clock.now
                let elapsed = now - last
                last = now
                let seconds = Double(elapsed.components.seconds) + Double(elapsed.components.attoseconds) / 1e18
                self.apply(self.playback.advance(by: seconds))
                if !self.playback.needsTime { break }
            }
            self?.loop = nil
        }
    }
}
