import SwiftUI

// SK-078: the meal tray screen (`PlayStep`) is gone. What the baskets (`SortStep`) share with it
// stays here: the numbers of the drag and the big view (SK-059, SK-072, SK-073) and the debug
// probe of the UI tests.

/// Numbers of the drag and the big view (designer 19/11, SK-059 "Chuyển động").
enum PlayDragMetrics {
    /// The step's coordinate space: the shelf, the baskets and the lifted picture are measured in it.
    static let space = "lesson.play"
    /// SK-073 B4: hold still this long to lift (was 0.3, SK-059).
    static let holdDuration: Double = 0.2
    /// SK-073 B4: how far the finger may wander during the hold when the page scrolls (was 10).
    static let holdSlop: CGFloat = 20
    /// SK-073 B4: a move this long lifts the picture when the page fits, and is no longer a tap
    /// (one number for both, the clean-tap rule A2).
    static let dragStart: CGFloat = 12
    /// SK-073 A1: touches stay locked this long after the dragged picture is still again.
    static let touchLock: Double = 0.3
    static let liftScale: CGFloat = 1.08
    static let liftTilt: Double = -3
    static let overTrayScale: CGFloat = 0.7
    static let litTrayScale: CGFloat = 1.03
    static let litOffset = CGSize(width: 7, height: 8)
    static let lightUp: Double = 0.12
    static let slideBack: Double = 0.28
    /// The big view fades in / out (SK-072), ease-in-out.
    static let zoomOpen: Double = 0.32
    static let zoomClose: Double = 0.24
    static let zoomReduced: Double = 0.15
    static let nudgeScale: CGFloat = 1.08
    static let nudgeStep: Double = 0.14
    /// SK-072: how long a shelf cell shows "wrong" after a refused drop.
    static let refusedFlash: Double = 0.9
    /// A card flying into a basket (Duy 30/11, fix of the "jump then creep" flight): one arc,
    /// ease-in-out, no frame where it skips half the way. 340 ms from a shelf cell (a tap), 260 ms
    /// from where the finger let go (a drop, already near the basket). SK-090 (designer 01/12):
    /// a tap on regular width (iPad, shelf to basket ~550–700 pt) flies 420 ms; a drop stays 260 ms.
    static let flightCompact: Double = 0.34
    static let flightRegular: Double = 0.42
    static let flightFromDrop: Double = 0.26

    /// The tap flight's duration for the width class (`horizontalSizeClass == .regular` → 420 ms).
    static func flight(isRegular: Bool) -> Double {
        isRegular ? flightRegular : flightCompact
    }

    /// SK-089 L6: a flight whose animation completion never came lands this long after its end.
    static let flightGrace: Double = 0.15

    /// The arc rises this share of the distance above the higher end, at most `flightArcMost`.
    static let flightArc: CGFloat = 0.22
    static let flightArcMost: CGFloat = 56
    /// The basket's nod when a card lands (scale, bottom anchor).
    static let basketNod: CGFloat = 1.04
    static let basketNodDuration: Double = 0.3

    /// Ease-in-out without a hard start: the first frames move a little, the last ones settle.
    /// Duy 07/12: the flight no longer runs as a SwiftUI animation; `FlightClock` eases with the
    /// same curve (`flightCurve`), frame by frame.
    static let flightCurve = UnitCurve.bezier(startControlPoint: UnitPoint(x: 0.45, y: 0), endControlPoint: UnitPoint(x: 0.25, y: 1))

    /// Duy 07/12: one drawn frame moves the flight's clock on at most this much, so a frame the
    /// device drew late (a hitch, ProMotion waking up from 10–24 Hz) never skips a stretch of the
    /// arc; the flight takes a little longer instead.
    static let flightFrameMost: Double = 1.0 / 30

    /// A flight that never reached its end on screen (no frames drawn: the screen covered, the
    /// app sent away) lands this long after it set off: twice its time plus `flightGrace`.
    static func flightFallback(duration: Double) -> Double {
        duration * 2 + flightGrace
    }
}

/// Duy 07/12 (iPhone 13 Pro Max, "sometimes it jumps to the left, then goes in"): the clock of a
/// card flying into a basket, run by the frames that are actually drawn (`TimelineView`), not by a
/// `withAnimation` started 16 ms after the card was put on screen.
///
/// Before, the card was inserted at progress 0 and a `Task` set progress 1 in a `withAnimation`
/// 16 ms later. On a ProMotion iPhone resting at a low refresh rate (10–24 Hz, 40–100 ms a frame)
/// the 16 ms could end before the card's first frame was drawn: both changes then reached SwiftUI
/// in the same update, and a view inserted and animated in the same update shows its end state
/// (the card stood at once in the basket's mouth, left of the shelf, then landed). A late frame in
/// the first part of the animation (the screen re-laid out for the touch lock, the new card's
/// picture) skipped a stretch of the arc the same way. The simulator draws at a steady 60 Hz, so
/// it never showed.
///
/// Now: the first frame drawn is progress 0 (the card exactly where it was), each next frame adds
/// the time since the last one, at most `flightFrameMost`, eased by `flightCurve`; the frame that
/// reaches 1 lands the card (`finish`), once.
@MainActor final class FlightClock: Equatable {
    let duration: Double
    /// Seconds of flight shown so far (the sum of the capped frame steps).
    private(set) var elapsed: Double = 0
    private var lastFrame: Date?
    private var onFinish: (() -> Void)?

    init(duration: Double, onFinish: (() -> Void)? = nil) {
        self.duration = max(duration, 0.001)
        self.onFinish = onFinish
    }

    nonisolated static func == (lhs: FlightClock, rhs: FlightClock) -> Bool { lhs === rhs }

    /// The share of the flight's time shown, 0 → 1 (not eased).
    var fraction: Double { min(elapsed / duration, 1) }

    var isDone: Bool { fraction >= 1 }

    /// The eased progress along the arc for a frame drawn at `date`. The first frame is 0; the
    /// same date again (a body evaluated twice in one frame) or an earlier one adds nothing.
    func progress(at date: Date) -> CGFloat {
        if let lastFrame {
            let step = date.timeIntervalSince(lastFrame)
            if step > 0 {
                elapsed += min(step, PlayDragMetrics.flightFrameMost)
                self.lastFrame = date
            }
        } else {
            lastFrame = date
        }
        return Self.eased(fraction)
    }

    static func eased(_ fraction: Double) -> CGFloat {
        let t = min(max(fraction, 0), 1)
        if t >= 1 { return 1 }
        return CGFloat(PlayDragMetrics.flightCurve.value(at: t))
    }

    /// Lands the card: runs `onFinish` once (the frame that reached 1, or the fallback timer).
    func finish() {
        guard let onFinish else { return }
        self.onFinish = nil
        onFinish()
    }
}

/// A card on its way into a basket, or held under the finger (`progress` 0): drawn at `from`
/// (as an offset from `to`; the caller adds `.position(to)`)
/// at `fromScale`, tilted `fromTilt`; as `progress` runs to 1 it follows a quadratic arc that
/// rises above the higher end to `to`, scaling to `toScale` and straightening. `Animatable`, so
/// every frame is on the arc (a plain `.position` animation goes in a straight line, and with
/// the old 0.2/0.8 curve covered half the way in the first frame).
struct FlightPath: ViewModifier, Animatable {
    var progress: CGFloat
    let from: CGPoint
    let to: CGPoint
    let fromScale: CGFloat
    let toScale: CGFloat
    var fromTilt: Double = 0

    nonisolated var animatableData: CGFloat {
        get { progress }
        set { progress = newValue }
    }

    func body(content: Content) -> some View {
        let t = min(max(progress, 0), 1)
        let point = Self.point(at: t, from: from, to: to)
        content
            .scaleEffect(fromScale + (toScale - fromScale) * t)
            .rotationEffect(.degrees(fromTilt * Double(1 - t)))
            // Drawn relative to `to`: the caller puts the view at `to` with `.position`, so a
            // held card sliding home (from = to, its `location` animated) still moves smoothly.
            .offset(x: point.x - to.x, y: point.y - to.y)
    }

    /// The control point sits halfway across, `flightArc` of the distance above the higher end.
    static func control(from: CGPoint, to: CGPoint) -> CGPoint {
        let distance = hypot(to.x - from.x, to.y - from.y)
        let rise = min(PlayDragMetrics.flightArcMost, distance * PlayDragMetrics.flightArc)
        return CGPoint(x: (from.x + to.x) / 2, y: min(from.y, to.y) - rise)
    }

    static func point(at t: CGFloat, from: CGPoint, to: CGPoint) -> CGPoint {
        let c = control(from: from, to: to)
        let u = 1 - t
        return CGPoint(x: u * u * from.x + 2 * u * t * c.x + t * t * to.x,
                       y: u * u * from.y + 2 * u * t * c.y + t * t * to.y)
    }
}

/// The floating card's frames (Duy 07/12): while `clock` is set the content gets the clock's
/// progress on every drawn frame and the frame that reaches the end calls `clock.finish()`; with
/// no clock (held under the finger, sliding home) the timeline is paused and the content gets
/// `still`. One view for both, so the card keeps its identity from the drop to the landing.
struct FlightFrames<Content: View>: View {
    let clock: FlightClock?
    let still: CGFloat
    @ViewBuilder let content: (CGFloat) -> Content

    var body: some View {
        TimelineView(.animation(minimumInterval: nil, paused: clock == nil)) { context in
            let progress = clock?.progress(at: context.date) ?? still
            content(progress)
                .onChange(of: clock?.isDone == true) { _, done in
                    if done { clock?.finish() }
                }
        }
    }
}

/// The basket nods once (a small scale up and back, anchored at its bottom) each time `trigger`
/// changes: a card landed. Reduce Motion: nothing.
struct BasketNod: ViewModifier {
    let trigger: Int
    let reduced: Bool

    func body(content: Content) -> some View {
        if reduced {
            content
        } else {
            content.keyframeAnimator(initialValue: CGFloat(1), trigger: trigger) { view, scale in
                view.scaleEffect(scale, anchor: .bottom)
            } keyframes: { _ in
                KeyframeTrack {
                    CubicKeyframe(PlayDragMetrics.basketNod, duration: PlayDragMetrics.basketNodDuration * 0.4)
                    // SK-089 L5: a cubic, not a spring. The default spring (response 0.5 s) only covered
                    // ~66 % in 180 ms and the track froze at 1.0136; paper does not bounce anyway.
                    CubicKeyframe(1, duration: PlayDragMetrics.basketNodDuration * 0.6)
                }
            }
        }
    }
}

#if DEBUG
/// `-SKPlayProbe YES` (SK-073 T3, T8 UI tests): invisible accessibility elements that say how
/// Chơi drags now and whether the hint's hand is on screen, which a UI test cannot see otherwise
/// (the hand is hidden from VoiceOver; the mode is a gesture's numbers). Debug builds only.
///
/// - `lesson.play.dragmode.<immediate|hold|unmeasured>`, its value the numbers behind it;
/// - `lesson.play.hint.hand` while the hand shows, its value `tap` (first hint) or `tap,drag`;
/// - SK-071 (baskets): `lesson.play.sort.lit` while a basket is lit, its value the basket key
///   (PM decision 10); `lesson.play.sort.refused` once a shelf cell has shown the folded corner
///   of a wrong drop (SK-044), its value how many times so far (the 0.9 s flash itself is too
///   short to poll). Both are pictures only, not in the accessibility tree.
struct PlayProbe: View {
    let dragMode: PlayDragMode?
    let detail: String
    let hand: String?
    var sortLit: String? = nil
    var sortRefused: String? = nil
    /// SK-089: `lesson.play.sort.flown`, the keys of the cards that went in by a flight (their
    /// disc shows at once, no `pop`, SK-090), comma separated.
    var sortFlown: String? = nil

    static let isOn: Bool = {
        let arguments = ProcessInfo.processInfo.arguments
        guard let index = arguments.firstIndex(of: "-SKPlayProbe"), index + 1 < arguments.count else { return false }
        return ["yes", "1", "true"].contains(arguments[index + 1].lowercased())
    }()

    var body: some View {
        VStack(spacing: 0) {
            marker("lesson.play.dragmode.\(dragMode?.name ?? "unmeasured")", value: detail)
            if let hand {
                marker("lesson.play.hint.hand", value: hand)
            }
            if let sortLit {
                marker("lesson.play.sort.lit", value: sortLit)
            }
            if let sortRefused {
                marker("lesson.play.sort.refused", value: sortRefused)
            }
            if let sortFlown {
                marker("lesson.play.sort.flown", value: sortFlown)
            }
        }
        .allowsHitTesting(false)
    }

    private func marker(_ identifier: String, value: String) -> some View {
        Text(verbatim: " ")
            .font(.system(size: 1))
            .frame(width: 1, height: 1)
            .opacity(0.01)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text(verbatim: "play probe"))
            .accessibilityValue(Text(verbatim: value))
            .accessibilityIdentifier(identifier)
    }
}

/// `-SKPlayProbe YES` (SK-071 / SK-079 UI tests on the real pack): `lesson.play.completed`, its
/// value `true` once the attempt counts Chơi as played (`AttemptProgress.playCompleted`, set when
/// the arrow leaves full baskets). Every step shows it, so a test reads it on the quiz.
struct PlayCompletedProbe: View {
    let completed: Bool

    var body: some View {
        Text(verbatim: " ")
            .font(.system(size: 1))
            .frame(width: 1, height: 1)
            .opacity(0.01)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text(verbatim: "play probe"))
            .accessibilityValue(Text(verbatim: completed ? "true" : "false"))
            .accessibilityIdentifier("lesson.play.completed")
            .allowsHitTesting(false)
    }
}
#endif
