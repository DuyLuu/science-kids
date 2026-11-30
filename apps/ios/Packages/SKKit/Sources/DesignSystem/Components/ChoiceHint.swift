import SwiftUI

// SK-084 (designer 28–29/11, canvas `Explorer-Quiz-Hint`, `Explorer-Quiz-Hint-RM`): the hint on
// the right answer of an Explorer question, in one place for the four places that use it (picture
// choices, the thumbs up / down, the order bank, the shelf of the baskets): the soft bounce of bậc 1,
// the lift and loud bounce of bậc 2, the still look and the pointing hand of Reduce Motion.
// No new token: colours and shadows come from `Tokens`, the numbers from the designer's table.

/// How loud the hint on the right answer is.
public enum ChoiceHintLevel: String, Hashable, Sendable {
    /// No hint (open question, idle hint is words only).
    case off
    /// Bậc 1 (a wrong try, after its words): two soft bounces, once. Reduce Motion: vàng hoè nhạt.
    case soft
    /// Bậc 2 (out of tries): vàng hoè nhạt, the lower layer, lifted 6, three loud bounces every
    /// 4 s until the child taps it. Reduce Motion: the same paper at once, no scale, the hand.
    case strong
}

/// Where the still hand of Reduce Motion points on a strong hint.
public enum ChoiceHintHand: Sendable {
    /// Fingertip at (right edge − 76, middle + 3): a picture card.
    case trailing
    /// A small cell (an `order_sequence` place, ≈ 96; the Explorer bank card of an arrange board;
    /// the thumbs up / down cells of a true / false, SK-084 E4):
    /// designer SK-080 29/11 A4: the hand `fittedShare` (44 %) of the cell's shorter side high
    /// (36 … 89 × scale), in the bottom right corner inside the cell, `fittedInset` from both
    /// edges, so it covers about 15 % of the cell and never the number tag at the top left.
    case fitted
    /// No hand (several cards lit at once, the shelf of the baskets).
    case none
}

/// The designer's numbers (ticket SK-084 "Spec designer", table §1).
public enum ChoiceHintMotion {
    /// Bậc 1: 1 → 1.06 → 1, two beats of 300 (up 130, down 170), 150 between: 750.
    public static let softScale: CGFloat = 1.06
    public static let softUp: TimeInterval = 0.13
    public static let softDown: TimeInterval = 0.17
    public static let softGap: TimeInterval = 0.15
    public static let softBeats = 2
    /// Bậc 2: 1 → 1.10 → 1, three beats of 280 (up 120, down 160), 80 between: 1000; again every
    /// 4000 from the start of one series to the start of the next.
    public static let strongScale: CGFloat = 1.10
    public static let strongUp: TimeInterval = 0.12
    public static let strongDown: TimeInterval = 0.16
    public static let strongGap: TimeInterval = 0.08
    public static let strongBeats = 3
    public static let strongRepeat: TimeInterval = 4
    /// Bậc 2 lifts the card 6 pt in 220, curve (.2, .8, .2, 1), before it bounces.
    public static let lift: CGFloat = 6
    public static let liftDuration: TimeInterval = 0.22
    /// The beat's way up (.2, .8, .2, 1) and down (.4, 0, .6, 1).
    public static let upCurve = UnitCurve.bezier(startControlPoint: UnitPoint(x: 0.2, y: 0.8), endControlPoint: UnitPoint(x: 0.2, y: 1))
    public static let downCurve = UnitCurve.bezier(startControlPoint: UnitPoint(x: 0.4, y: 0), endControlPoint: UnitPoint(x: 0.6, y: 1))
    /// The drop under a strong card: mực bóng (0, 10, blur 10, α 0.25).
    public static let dropY: CGFloat = 10
    public static let dropBlur: CGFloat = 10
    public static let dropAlpha: Double = 0.25
    /// The hand (`ArtHintHand` 68 × 89, fingertip at 26, 5), iPad × 1.33.
    public static let handSize = CGSize(width: 68, height: 89)
    public static let fingertip = CGPoint(x: 26, y: 5)
    public static let handFromTrailing: CGFloat = 76
    public static let handBelowMiddle: CGFloat = 3
    public static let regularScale: CGFloat = 1.33
    /// `.fitted` (designer SK-080 29/11 A4): the hand's height against the cell's shorter side,
    /// never under `fittedLeast` nor over the full hand × scale; its right and bottom edges
    /// `fittedInset` inside the cell's (the picture's margin `s6`).
    public static let fittedShare: CGFloat = 0.44
    public static let fittedLeast: CGFloat = 36
    public static let fittedInset: CGFloat = 6

    /// The hand's scale in a cell of `size`: `scale` (1 iPhone, 1.33 iPad), smaller for `.fitted`.
    public static func handScale(in size: CGSize, hand: ChoiceHintHand, scale: CGFloat) -> CGFloat {
        guard hand == .fitted else { return scale }
        let most = handSize.height * scale
        let height = min(most, max(fittedLeast, min(size.width, size.height) * fittedShare))
        return height / handSize.height
    }

    /// How long one series lasts: 0.75 s soft, 1 s strong.
    public static func seriesDuration(_ level: ChoiceHintLevel) -> TimeInterval {
        switch level {
        case .off: 0
        case .soft: Double(softBeats) * (softUp + softDown) + Double(softBeats - 1) * softGap
        case .strong: Double(strongBeats) * (strongUp + strongDown) + Double(strongBeats - 1) * strongGap
        }
    }

    /// Where the fingertip of the still hand goes in a card of `size` (`scale`: 1 iPhone, 1.33
    /// iPad), and the centre of the hand image for it.
    public static func handPlacement(in size: CGSize, hand: ChoiceHintHand, scale requested: CGFloat) -> (fingertip: CGPoint, center: CGPoint)? {
        let scale = handScale(in: size, hand: hand, scale: requested)
        let tip: CGPoint
        switch hand {
        case .none: return nil
        case .fitted:
            // Bottom right corner: the hand's right edge at width − 6, its bottom at height − 6.
            tip = CGPoint(x: size.width - fittedInset - (handSize.width - fingertip.x) * scale,
                          y: size.height - fittedInset - (handSize.height - fingertip.y) * scale)
        case .trailing: tip = CGPoint(x: size.width - handFromTrailing * scale, y: size.height / 2 + handBelowMiddle * scale)
        }
        let center = CGPoint(
            x: tip.x - fingertip.x * scale + handSize.width * scale / 2,
            y: tip.y - fingertip.y * scale + handSize.height * scale / 2
        )
        return (tip, center)
    }
}

/// The paper of a hinted card, for the faces that draw their own paper (`ExplorerCardFace`, the
/// one-basket shelf): the motion is `choiceHint(_:)`, the colours are here.
public enum ChoiceHintLook {
    /// Bậc 1 under Reduce Motion, and bậc 2: vàng hoè nhạt (role `feedback_missed`); `nil`: the
    /// card keeps its own fill.
    public static func fill(_ level: ChoiceHintLevel, reduced: Bool) -> Color? {
        switch level {
        case .off: nil
        case .soft: reduced ? Tokens.Role.feedbackMissed : nil
        case .strong: Tokens.Role.feedbackMissed
        }
    }

    /// Bậc 2: the lower layer vàng hoè 7 below (the geometry of `shadow.button_under`) and the
    /// drop of mực bóng; `nil`: the card keeps its own shadow (bậc 1 stays on `paper_3`).
    public static func shadow(_ level: ChoiceHintLevel) -> Tokens.Shadow? {
        level == .strong ? strong : nil
    }

    public static let strong = Tokens.Shadow([
        Tokens.Shadow.Layer(x: 0, y: underOffset, blur: 0, spread: 0, color: strongUnder, inset: false),
        Tokens.Shadow.Layer(x: 0, y: ChoiceHintMotion.dropY, blur: ChoiceHintMotion.dropBlur, spread: 0,
                            color: Tokens.Palette.mucBong.opacity(ChoiceHintMotion.dropAlpha), inset: false),
    ])

    /// The colour of bậc 2's lower layer (vàng hoè), for faces that draw it themselves.
    public static let strongUnder: Color = Tokens.Palette.vangHoe

    /// The lower layer of the two-layer button sticks out 7 under its face.
    static var underOffset: CGFloat {
        Tokens.Shadow.buttonUnder.layers.first { $0.blur == 0 }?.y ?? 7
    }

    /// VoiceOver on the right answer once bậc 2 is on: "Answer" · "Đáp án", the app's shared
    /// string `lesson.mark.answer` (string catalog of the app); empty otherwise (no hint).
    public static func accessibilityHint(_ level: ChoiceHintLevel) -> Text {
        level == .strong ? Text("lesson.mark.answer", bundle: .main) : Text(verbatim: "")
    }
}

extension View {
    /// SK-084: the motion of the hint on the right answer (the paper is `ChoiceHintLook`).
    /// - `.soft`: two soft bounces once, each time the level turns soft.
    /// - `.strong`: lifted 6 (220), then three loud bounces every 4 s while the app is active,
    ///   VoiceOver is not on this element and `paused` is false (the child is hearing another
    ///   card's name).
    /// Hinted cards are drawn over their neighbours (a 1.10 card reaches into the 12 gap). Reduce
    /// Motion (`@ReducedMotion`): no scale; strong is lifted at once and gets the still hand.
    public func choiceHint(_ level: ChoiceHintLevel, hand: ChoiceHintHand = .trailing, paused: Bool = false) -> some View {
        modifier(ChoiceHintModifier(level: level, hand: hand, paused: paused))
    }

    /// One series of hint bounces (`.soft` two, `.strong` three) each time `trigger` changes;
    /// nothing under Reduce Motion. For a card that bounces once without the rest of
    /// `choiceHint` (the baskets: a card lit, a card held when its basket lights).
    public func choiceHintBounce(_ level: ChoiceHintLevel, trigger: Int) -> some View {
        modifier(ChoiceHintBounce(level: level, trigger: trigger))
    }
}

struct ChoiceHintBounce: ViewModifier {
    let level: ChoiceHintLevel
    let trigger: Int
    @ReducedMotion private var reduced

    // SK-084 tester 29/11 finding 2: the trigger is never pinned to 0 under Reduce Motion
    // (turning the setting on or off would change it and fire a series); the series still runs
    // on a real trigger but draws no scale while Reduce Motion is on.
    func body(content: Content) -> some View {
        let m = ChoiceHintMotion.self
        let still = reduced
        if level == .strong {
            content.keyframeAnimator(initialValue: CGFloat(1), trigger: trigger) { view, scale in
                view.scaleEffect(still ? 1 : scale)
            } keyframes: { _ in
                KeyframeTrack {
                    LinearKeyframe(m.strongScale, duration: m.strongUp, timingCurve: m.upCurve)
                    LinearKeyframe(1, duration: m.strongDown, timingCurve: m.downCurve)
                    LinearKeyframe(1, duration: m.strongGap)
                    LinearKeyframe(m.strongScale, duration: m.strongUp, timingCurve: m.upCurve)
                    LinearKeyframe(1, duration: m.strongDown, timingCurve: m.downCurve)
                    LinearKeyframe(1, duration: m.strongGap)
                    LinearKeyframe(m.strongScale, duration: m.strongUp, timingCurve: m.upCurve)
                    LinearKeyframe(1, duration: m.strongDown, timingCurve: m.downCurve)
                }
            }
        } else {
            content.keyframeAnimator(initialValue: CGFloat(1), trigger: trigger) { view, scale in
                view.scaleEffect(still ? 1 : scale)
            } keyframes: { _ in
                KeyframeTrack {
                    LinearKeyframe(m.softScale, duration: m.softUp, timingCurve: m.upCurve)
                    LinearKeyframe(1, duration: m.softDown, timingCurve: m.downCurve)
                    LinearKeyframe(1, duration: m.softGap)
                    LinearKeyframe(m.softScale, duration: m.softUp, timingCurve: m.upCurve)
                    LinearKeyframe(1, duration: m.softDown, timingCurve: m.downCurve)
                }
            }
        }
    }
}

struct ChoiceHintModifier: ViewModifier {
    let level: ChoiceHintLevel
    let hand: ChoiceHintHand
    let paused: Bool
    @ReducedMotion private var reduced
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.horizontalSizeClass) private var sizeClass
    @AccessibilityFocusState private var focused: Bool
    @State private var softBeats = 0
    @State private var strongBeats = 0
    @State private var holding = false

    private struct LoopKey: Hashable {
        let strong: Bool
        let active: Bool
    }

    func body(content: Content) -> some View {
        let m = ChoiceHintMotion.self
        content
            .choiceHintBounce(.soft, trigger: softBeats)
            .choiceHintBounce(.strong, trigger: strongBeats)
            .offset(y: level == .strong ? -m.lift : 0)
            .animation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: m.liftDuration), value: level)
            .overlay(alignment: .topLeading) {
                if level == .strong, reduced, hand != .none {
                    StillHintHand(hand: hand, scale: sizeClass == .regular ? m.regularScale : 1)
                }
            }
            .zIndex(level == .off ? 0 : 1)
            .accessibilityFocused($focused)
            .onChange(of: level, initial: true) { _, now in
                if now == .soft, !reduced { softBeats += 1 }
            }
            .onChange(of: paused, initial: true) { _, now in holding = now }
            .task(id: LoopKey(strong: level == .strong && !reduced, active: scenePhase == .active)) {
                guard level == .strong, !reduced, scenePhase == .active else { return }
                try? await Task.sleep(for: .seconds(m.liftDuration))
                while !Task.isCancelled {
                    if !holding, !focused { strongBeats += 1 }
                    try? await Task.sleep(for: .seconds(m.strongRepeat))
                }
            }
    }
}

/// The still pointing hand of Reduce Motion (`ArtHintHand`, shadow baked in): drawn over the
/// other cards, takes no touch, hidden from VoiceOver.
private struct StillHintHand: View {
    let hand: ChoiceHintHand
    let scale: CGFloat

    var body: some View {
        GeometryReader { proxy in
            if let place = ChoiceHintMotion.handPlacement(in: proxy.size, hand: hand, scale: scale) {
                let drawn = ChoiceHintMotion.handScale(in: proxy.size, hand: hand, scale: scale)
                Image("ArtHintHand", bundle: .main)
                    .resizable()
                    .frame(width: ChoiceHintMotion.handSize.width * drawn, height: ChoiceHintMotion.handSize.height * drawn)
                    .position(place.center)
            }
        }
        .allowsHitTesting(false)
        .accessibilityHidden(true)
        .accessibilityIdentifier("choice.hint.hand")
    }
}
