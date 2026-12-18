import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// SK-059 designer round 2 (Duy 19/11: a shelf of ≤ 6 items is always 2 columns on iPhone, "Cả
/// hai" included, no scrolling): the part above the shelf is made compact. Canvas `x59-shelf2`,
/// `x59-shelf2-done`. Explorer on iPhone: header 72 (the companion 56 in its right slot), message
/// row 112, gaps 10. Discoverer: header 56, message row 64 (English only). SK-078: the tray's
/// sizes went with the tray; the baskets (`SortStep`) use the rest.
struct PlayLayout: Equatable {
    /// Between the blocks of the screen.
    var rowGap: CGFloat
    /// The companion in the header's right slot (bottom-aligned).
    var companion: CGFloat
    /// The bubble's least height (kept in one-language mode so the shelf does not jump).
    var bubbleMinHeight: CGFloat
    var speaker: CGFloat
    /// The "VI" button under the speaker ("Cả hai").
    var vi: CGSize
    /// The arrow to the quiz once every card is in.
    var arrow: CGSize
    /// Under the shelf, above the home indicator.
    var bottomMargin: CGFloat

    static let bubbleRadius: CGFloat = 16
    /// The bubble's tail corner, top right, towards the companion in the header.
    static let bubbleTailRadius: CGFloat = 4
    static let bubbleInsets = EdgeInsets(top: 9, leading: 12, bottom: 10, trailing: 12)
    static let minimumScale: CGFloat = 0.85
    /// EN line of the bubble: Be Vietnam Pro 17/22 bold; VI line 15/20 regular, `chu_phu`.
    static let firstLine = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 17, weight: Tokens.FontWeight.textBold, lineHeight: 22.0 / 17.0, letterSpacing: 0, textCase: nil
    )
    static let secondLine = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 15, weight: Tokens.FontWeight.textRegular, lineHeight: 20.0 / 15.0, letterSpacing: 0, textCase: nil
    )

    static func of(_ ageGroup: Tokens.AgeGroup) -> PlayLayout {
        if ageGroup == .explorer {
            return PlayLayout(
                rowGap: 10, companion: 56, bubbleMinHeight: 112, speaker: ageGroup.touchTarget, vi: CGSize(width: 72, height: 36),
                arrow: CGSize(width: 72, height: 80), bottomMargin: 22
            )
        }
        return PlayLayout(
            rowGap: 10, companion: 56, bubbleMinHeight: 64, speaker: ageGroup.touchTarget, vi: CGSize(width: 56, height: 28),
            arrow: CGSize(width: 56, height: 64), bottomMargin: 22
        )
    }
}

/// The message row of Chơi (round 2): the bubble (EN, then VI in "Cả hai", two lines each,
/// shrinking to 0.85), its tail up towards the companion in the header; the speaker and the
/// small "VI" button in a column on the right.
struct PlayBubbleRow: View {
    let text: Spoken
    let mode: LanguageMode
    let showsSecond: Bool
    let listen: Utterance
    let layout: PlayLayout
    /// The bubble's own identifier. SK-060 (finding 5): Chơi names its bubble here
    /// (`lesson.play.message`, `lesson.play.hint`), not on the whole row, so the speaker keeps
    /// `lesson.explorer.listen` and the "VI" button `listen.vi.<id>`.
    var bubbleIdentifier = "lesson.explorer.bubble"
    /// SK-116 S7: lines of each language (Chơi `arrange_board`: 3 + 3; the baskets keep 2 + 2).
    var firstLines = 2
    var secondLines = 2
    /// SK-116 S7: the bubble's least height (the measured longest line of the screen), over
    /// `layout.bubbleMinHeight`.
    var minHeight: CGFloat? = nil
    /// SK-116 S9: the debug probes `<bubble id>.first` / `.second` (`-SKPlayProbe YES`).
    var probes = false
    #if DEBUG
    @State private var firstLineMeasure: BubbleLineMeasure?
    @State private var secondLineMeasure: BubbleLineMeasure?
    #endif
    @Environment(\.speechPlayer) private var speech
    @Environment(\.ageGroup) private var ageGroup

    private var speaking: Bool { speech?.speaking != nil }

    /// SK-116 S7: the row's height for `text`, measured: the bubble's lines as drawn (at 1.0)
    /// beside the speaker column, never under the row's least height.
    struct MeasuredRow: View {
        let text: Spoken
        let mode: LanguageMode
        let showsSecond: Bool
        let layout: PlayLayout
        var firstLines = 2
        var secondLines = 2
        let onHeight: (CGFloat) -> Void
        @Environment(\.ageGroup) private var ageGroup

        var body: some View {
            HStack(alignment: .top, spacing: Tokens.Space.s8) {
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: mode.sentence(text))
                        .typography(PlayLayout.firstLine)
                        .lineLimit(firstLines)
                        .fixedSize(horizontal: false, vertical: true)
                    if showsSecond {
                        Text(verbatim: mode.secondSentence(text))
                            .typography(PlayLayout.secondLine)
                            .lineLimit(secondLines)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                .multilineTextAlignment(.leading)
                .padding(PlayLayout.bubbleInsets)
                .frame(maxWidth: .infinity, alignment: .topLeading)
                .fixedSize(horizontal: false, vertical: true)
                .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { onHeight(max($0, layout.bubbleMinHeight)) }
                Color.clear.frame(width: max(layout.speaker, ageGroup.touchTarget), height: 1)
            }
            .hidden()
            .accessibilityHidden(true)
            .allowsHitTesting(false)
        }
    }

    var body: some View {
        HStack(alignment: .top, spacing: Tokens.Space.s8) {
            Button {
                speech?.play(listen)
            } label: {
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: mode.sentence(text))
                        .typography(PlayLayout.firstLine)
                        .foregroundStyle(Tokens.Role.textPrimary)
                        .lineLimit(firstLines)
                        .minimumScaleFactor(PlayLayout.minimumScale)
                        #if DEBUG
                        .background { if probes, PlayProbe.isOn { BubbleLineProbe(text: mode.sentence(text), typography: PlayLayout.firstLine, lines: firstLines, measure: $firstLineMeasure) } }
                        #endif
                    if showsSecond {
                        Text(verbatim: mode.secondSentence(text))
                            .typography(PlayLayout.secondLine)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .lineLimit(secondLines)
                            .minimumScaleFactor(PlayLayout.minimumScale)
                            #if DEBUG
                            .background { if probes, PlayProbe.isOn { BubbleLineProbe(text: mode.secondSentence(text), typography: PlayLayout.secondLine, lines: secondLines, measure: $secondLineMeasure) } }
                            #endif
                    }
                }
                .multilineTextAlignment(.leading)
                .padding(PlayLayout.bubbleInsets)
                .frame(maxWidth: .infinity, minHeight: max(layout.bubbleMinHeight, minHeight ?? 0), alignment: .topLeading)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: UnevenRoundedRectangle(
                    topLeadingRadius: PlayLayout.bubbleRadius, bottomLeadingRadius: PlayLayout.bubbleRadius,
                    bottomTrailingRadius: PlayLayout.bubbleRadius, topTrailingRadius: PlayLayout.bubbleTailRadius, style: .continuous
                ))
            }
            .buttonStyle(.paperPress)
            .disabled(listen.isEmpty)
            .accessibilityLabel(Text(verbatim: mode.sentence(text)))
            .accessibilityAddTraits(.startsMediaSession)
            .accessibilityIdentifier(bubbleIdentifier)
            if !listen.isEmpty {
                VStack(spacing: Tokens.Space.s4) {
                    Button {
                        speech?.play(listen)
                    } label: {
                        ZStack {
                            Circle()
                                .fill(speaking ? Tokens.Role.stateCurrent : Tokens.Palette.giDong)
                                .paperDropShadow(Tokens.Shadow.paper2)
                            PaperIconView(.speaker, size: ExplorerMetrics.speakerGlyph, color: speaking ? Tokens.Role.textPrimary : Tokens.Role.textOnAccent)
                        }
                        .frame(width: layout.speaker, height: layout.speaker)
                    }
                    .buttonStyle(.paperPress)
                    .accessibilityLabel(Text("lesson.listen"))
                    .accessibilityAddTraits(.startsMediaSession)
                    .accessibilityIdentifier("lesson.explorer.listen")
                    if let speech, speech.secondVoice(of: listen) != nil {
                        Button {
                            speech.playSecond(listen)
                        } label: {
                            HStack(spacing: Tokens.Space.s2) {
                                PaperIconView(.speaker, size: PaperMetrics.headerChipIcon, color: Tokens.Palette.cham)
                                Text(verbatim: "VI")
                                    .typography(Tokens.Typography.label, fixedBox: true)
                                    .foregroundStyle(Tokens.Palette.cham)
                            }
                            .frame(width: layout.vi.width, height: layout.vi.height)
                            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
                            // SK-060 (finding 7): the drawn chip keeps its size (56 × 28); the touch
                            // area is the age group's target, like `SecondVoiceButton`. Top-aligned
                            // so the chip stays right under the speaker.
                            .frame(minWidth: ageGroup.touchTarget, minHeight: ageGroup.touchTarget, alignment: .top)
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.paperPress)
                        .accessibilityLabel(Text("lesson.listen.vi", bundle: .main))
                        .accessibilityAddTraits(.startsMediaSession)
                        .accessibilityIdentifier("listen.vi.\(listen.id)")
                    }
                }
            }
        }
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if probes, PlayProbe.isOn {
                BubbleProbeMarkers(identifier: bubbleIdentifier, first: firstLineMeasure, second: showsSecond ? secondLineMeasure : nil,
                                   secondShown: showsSecond)
            }
        }
        #endif
    }
}

/// SK-186: the VoiceOver label of a Chơi bubble that prints a line and, in "Cả hai", the other
/// language under it: the first line, then the second when it is on screen ("Cả hai đọc EN rồi
/// VI", as the reward card since SK-093). The label used to carry the first line only, so the
/// Vietnamese line under it was text on screen that VoiceOver never reached
/// (`performAccessibilityAudit` `.elementDetection` "Potentially inaccessible text" on the
/// Explorer baskets and the Scientist board, SK-019 13/12; found by hiding the VI line, SK-186).
enum PlayBubbleAccessibility {
    static func label(_ first: String, then second: String?) -> String {
        guard let second, !second.isEmpty, second != first else { return first }
        return "\(first) \(second)"
    }
}

/// SK-079 B (designer 28–29/11 §1, canvas `Discoverer-Play-Sort`): the Discoverer message row of
/// the baskets, its height fixed (`DiscovererSortLayout.messageRow`) so a long line never moves
/// the baskets: the mascot 52 at the bottom left (it sways while the child plays, stops on a
/// feedback and once done), the bubble (radius 10, the tail corner 3 at the bottom left towards
/// the mascot; EN 16/1.22 bold, VI 14/1.28 `chu_phu` in "Cả hai", centred vertically) and the
/// speaker 56. While the bubble shows a card's `feedback` the speaker is vàng hoè and pops once,
/// labelled "Listen to the hint": the feedback is read only when the child taps it (B4.1).
struct DiscovererPlayMessageRow: View {
    let text: Spoken
    let mode: LanguageMode
    let showsSecond: Bool
    let listen: Utterance
    /// The bubble shows a card's feedback.
    let feedback: Bool
    /// Changes with each wrong drop: the speaker pops again.
    let feedbackCount: Int
    let mood: ExplorerMood
    let sways: Bool
    let height: CGFloat
    var bubbleIdentifier = "lesson.play.message"
    /// SK-079 (designer 29/11 §2.1, PM 29/11 trưa): an app hint line prints one language only;
    /// in "Cả hai" that is EN (rule A2), the voice still reads EN then VI.
    var isHint = false
    /// SK-116 S7: lines of each language in "Cả hai" (Chơi `arrange_board`: 4 + 4; the baskets
    /// keep 2 + 2). One language: `oneLanguageLines`.
    var firstLines = 2
    var secondLines = 2
    #if DEBUG
    @State private var firstLineMeasure: BubbleLineMeasure?
    @State private var secondLineMeasure: BubbleLineMeasure?
    #endif
    @Environment(\.speechPlayer) private var speech
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize

    /// SK-019 vòng 2: above the default text size the words may not fit the fixed row (XXXL cut
    /// "Which basket fits each place? Water covers…"): the lines are not limited and the row
    /// grows from `height` (the page scrolls; the baskets screen then drags after a hold).
    static func grows(_ size: DynamicTypeSize) -> Bool { size > .large }
    private var grows: Bool { Self.grows(dynamicTypeSize) }

    static let mascot: CGFloat = 52
    static let gap: CGFloat = 6
    static let radius: CGFloat = 10
    static let tailRadius: CGFloat = 3
    static let insets = EdgeInsets(top: 8, leading: 12, bottom: 8, trailing: 12)
    static let linesGap: CGFloat = 3
    static let firstLine = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 16, weight: Tokens.FontWeight.textBold, lineHeight: 1.22, letterSpacing: 0, textCase: nil
    )
    static let secondLine = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 14, weight: Tokens.FontWeight.textRegular, lineHeight: 1.28, letterSpacing: 0, textCase: nil
    )

    private var speaking: Bool { speech?.speaking != nil }
    private var secondShown: Bool { showsSecond && !isHint && mode.secondSentence(text) != mode.sentence(text) }
    /// One language on the bubble: up to 5 lines (designer 29/11 §2.3, was 3).
    static let oneLanguageLines = 5

    var body: some View {
        HStack(alignment: .center, spacing: Self.gap) {
            Image(mood.imageName, bundle: .main)
                .resizable()
                .scaledToFit()
                .frame(width: Self.mascot, height: Self.mascot)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .modifier(LoopMotion(preset: Tokens.Motion.Preset.sway, active: sways))
                .frame(maxHeight: .infinity, alignment: .bottom)
                .accessibilityHidden(true)
            bubble
            speaker
        }
        .modifier(MessageRowHeight(height: height, grows: grows))
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn {
                BubbleProbeMarkers(identifier: bubbleIdentifier, first: firstLineMeasure, second: secondShown ? secondLineMeasure : nil,
                                   secondShown: secondShown)
            }
        }
        #endif
    }

    /// SK-116 S7: the row's height for `text`, measured: the bubble's text column (its lines as
    /// drawn, at 1.0) with the row's mascot and speaker beside it, never under the speaker.
    struct MeasuredRow: View {
        let text: Spoken
        let mode: LanguageMode
        let showsSecond: Bool
        var firstLines = 2
        var secondLines = 2
        let onHeight: (CGFloat) -> Void
        @Environment(\.ageGroup) private var ageGroup

        var body: some View {
            let second = showsSecond && mode.secondSentence(text) != mode.sentence(text)
            HStack(alignment: .top, spacing: DiscovererPlayMessageRow.gap) {
                Color.clear.frame(width: DiscovererPlayMessageRow.mascot, height: 1)
                VStack(alignment: .leading, spacing: DiscovererPlayMessageRow.linesGap) {
                    Text(verbatim: mode.sentence(text))
                        .typography(DiscovererPlayMessageRow.firstLine)
                        .lineLimit(second ? firstLines : DiscovererPlayMessageRow.oneLanguageLines)
                        .fixedSize(horizontal: false, vertical: true)
                    if second {
                        Text(verbatim: mode.secondSentence(text))
                            .typography(DiscovererPlayMessageRow.secondLine)
                            .lineLimit(secondLines)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                .multilineTextAlignment(.leading)
                .padding(DiscovererPlayMessageRow.insets)
                .frame(maxWidth: .infinity, alignment: .leading)
                .fixedSize(horizontal: false, vertical: true)
                .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { onHeight(max($0, ageGroup.touchTarget)) }
                Color.clear.frame(width: ageGroup.touchTarget, height: 1)
            }
            .hidden()
            .accessibilityHidden(true)
            .allowsHitTesting(false)
        }
    }

    private var bubble: some View {
        Button {
            speech?.play(listen)
        } label: {
            VStack(alignment: .leading, spacing: Self.linesGap) {
                Text(verbatim: mode.sentence(text))
                    .typography(Self.firstLine)
                    .foregroundStyle(Tokens.Role.textPrimary)
                    .lineLimit(grows ? nil : (secondShown ? firstLines : Self.oneLanguageLines))
                    .fixedSize(horizontal: false, vertical: grows)
                    .minimumScaleFactor(PlayLayout.minimumScale)
                    #if DEBUG
                    .background { if PlayProbe.isOn { BubbleLineProbe(text: mode.sentence(text), typography: Self.firstLine, lines: secondShown ? firstLines : Self.oneLanguageLines, measure: $firstLineMeasure) } }
                    #endif
                if secondShown {
                    Text(verbatim: mode.secondSentence(text))
                        .typography(Self.secondLine)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .lineLimit(grows ? nil : secondLines)
                        .fixedSize(horizontal: false, vertical: grows)
                        .minimumScaleFactor(PlayLayout.minimumScale)
                        #if DEBUG
                        .background { if PlayProbe.isOn { BubbleLineProbe(text: mode.secondSentence(text), typography: Self.secondLine, lines: secondLines, measure: $secondLineMeasure) } }
                        #endif
                }
            }
            .multilineTextAlignment(.leading)
            .padding(Self.insets)
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: UnevenRoundedRectangle(
                topLeadingRadius: Self.radius, bottomLeadingRadius: Self.tailRadius,
                bottomTrailingRadius: Self.radius, topTrailingRadius: Self.radius, style: .continuous
            ))
        }
        .buttonStyle(.paperPress)
        .disabled(listen.isEmpty)
        .accessibilityLabel(Text(verbatim: PlayBubbleAccessibility.label(mode.sentence(text), then: secondShown ? mode.secondSentence(text) : nil)))
        .accessibilityAddTraits(.startsMediaSession)
        .accessibilityIdentifier(bubbleIdentifier)
    }

    @ViewBuilder private var speaker: some View {
        let face = ZStack {
            Circle()
                .fill(feedback || speaking ? Tokens.Role.stateCurrent : Tokens.Palette.giDong)
                .paperDropShadow(Tokens.Shadow.paper2)
            PaperIconView(.speaker, size: ExplorerMetrics.speakerGlyph,
                          color: feedback || speaking ? Tokens.Role.textPrimary : Tokens.Role.textOnAccent)
        }
        .frame(width: ageGroup.touchTarget, height: ageGroup.touchTarget)
        Button {
            speech?.play(listen)
        } label: {
            if feedback {
                face.motion(Tokens.Motion.Preset.pop).id(feedbackCount)
            } else {
                face
            }
        }
        .buttonStyle(.paperPress)
        .disabled(listen.isEmpty)
        .accessibilityLabel(feedback ? Text("lesson.play.listen_hint", bundle: .main) : Text("lesson.play.listen_again", bundle: .main))
        .accessibilityAddTraits(.startsMediaSession)
        .accessibilityIdentifier("lesson.play.listen")
    }
}

/// The Discoverer message row's height: fixed at the default text size (a long line never moves
/// the baskets), at least `height` and as tall as its words above it (SK-019 vòng 2).
private struct MessageRowHeight: ViewModifier {
    let height: CGFloat
    let grows: Bool

    func body(content: Content) -> some View {
        if grows {
            content
                .fixedSize(horizontal: false, vertical: true)
                .frame(minHeight: height)
        } else {
            content.frame(height: height)
        }
    }
}

#if DEBUG
/// `-SKPlayProbe YES` (SK-079 designer 29/11 §2.5): measures whether the bubble's first line
/// prints the whole sentence at its full size (else SwiftUI shrinks it to 0.85 or cuts it "…").
/// The bubble is a button (its children are not in the accessibility tree), so the row shows the
/// result beside it: `<bubble id>.first`, value `whole` or `cut`, then `;second=<true|false>`
/// (the second-language line shows) and the two heights.
/// SK-116 S9: `<bubble id>.first` (as before) and `<bubble id>.second` (the second language,
/// when it shows), same values.
struct BubbleProbeMarkers: View {
    let identifier: String
    let first: BubbleLineMeasure?
    let second: BubbleLineMeasure?
    let secondShown: Bool

    var body: some View {
        VStack(spacing: 0) {
            if let first {
                ProbeMarker(identifier: "\(identifier).first", value: value(first))
            }
            if let second {
                ProbeMarker(identifier: "\(identifier).second", value: value(second))
            }
        }
    }

    private func value(_ line: BubbleLineMeasure) -> String {
        "\(line.fits ? "whole" : "cut");fit85=\(line.fits85 ? "whole" : "cut");second=\(secondShown)"
            + ";shown=\(Int(line.shown));needs=\(Int(line.needs.rounded(.up)))"
    }
}

/// `shown`/`needs`: the line at 1.0, its line limit against the whole sentence; `shownWide` /
/// `needsWide`: the same at 1.0 in `width / 0.85`, which wraps as the line shrunk to 0.85 in
/// `width` (SK-116 vòng 2: `fit85` is what the child sees, the bubble shrinks to 0.85).
struct BubbleLineMeasure: Equatable {
    var shown: CGFloat
    var needs: CGFloat
    var shownWide: CGFloat
    var needsWide: CGFloat
    var fits: Bool { needs <= shown + 1 }
    var fits85: Bool { fits || needsWide <= shownWide + 1 }
}

struct BubbleLineProbe: View {
    let text: String
    let typography: Tokens.Typography
    /// The line's limit on screen.
    let lines: Int
    @Binding var measure: BubbleLineMeasure?
    @State private var heights: [Int: CGFloat] = [:]

    var body: some View {
        GeometryReader { proxy in
            let width = proxy.size.width
            ZStack(alignment: .topLeading) {
                measured(lines: lines, width: width, slot: 0)
                measured(lines: nil, width: width, slot: 1)
                measured(lines: lines, width: width / PlayLayout.minimumScale, slot: 2)
                measured(lines: nil, width: width / PlayLayout.minimumScale, slot: 3)
            }
            .frame(width: 1, height: 1, alignment: .topLeading)
            .clipped()
            .hidden()
        }
        .accessibilityHidden(true)
        .allowsHitTesting(false)
    }

    private func measured(lines: Int?, width: CGFloat, slot: Int) -> some View {
        Text(verbatim: text)
            .typography(typography)
            .lineLimit(lines)
            .fixedSize(horizontal: false, vertical: true)
            .frame(width: width, alignment: .leading)
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { height in
                heights[slot] = height
                guard let shown = heights[0], let needs = heights[1], let shownWide = heights[2], let needsWide = heights[3] else { return }
                measure = BubbleLineMeasure(shown: shown, needs: needs, shownWide: shownWide, needsWide: needsWide)
            }
    }
}
#endif
