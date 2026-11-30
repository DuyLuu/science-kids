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
    static let flyIn: Double = 0.22
    /// The big view fades in / out (SK-072), ease-in-out.
    static let zoomOpen: Double = 0.32
    static let zoomClose: Double = 0.24
    static let zoomReduced: Double = 0.15
    static let nudgeScale: CGFloat = 1.08
    static let nudgeStep: Double = 0.14
    /// SK-072: how long a shelf cell shows "wrong" after a refused drop.
    static let refusedFlash: Double = 0.9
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
