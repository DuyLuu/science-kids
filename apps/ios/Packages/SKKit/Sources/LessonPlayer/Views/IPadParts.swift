import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

// SK-112 (designer 01/12, canvas `iPad-*-Portrait` / `iPad-*-Landscape`, note `ipad112Rules`):
// the iPad's own layouts. A screen that has one reads `LayoutMetrics.ipadZones` (nil on the
// phone, Split View 1/3 and Slide Over) and lays out two zones: the companion's words (mascot,
// bubble, page turning) and the content. Landscape: the words in a column on the left; portrait:
// a strip on top. The zones switch with `AnyLayout`, so turning the iPad keeps every view's
// identity and state (no page reset, no voice replayed, no reveal again).

/// Canvas sizes of the iPad layouts with no token (`design/play-ui/ipad-gen/gen_b.py`).
enum IPadMetrics {
    /// The mascot over the bubble (landscape) or beside it (portrait): Explorer, Discoverer.
    static func mascot(_ zones: LayoutMetrics.IPadZones, explorer: Bool) -> CGFloat {
        switch zones {
        case .landscape: explorer ? 112 : 96
        case .portrait: explorer ? 104 : 88
        }
    }
    /// Between the zones' blocks (`gap: 16px`), the mascot and its bubble (`14px`, `10px`).
    static let blockGap: CGFloat = 16
    static let mascotGapLandscape: CGFloat = 14
    static let mascotGapPortrait: CGFloat = 10
    /// The bubble's padding (`18px 20px` around its lines, the speaker on the right).
    static let bubblePadding = EdgeInsets(top: 16, leading: 18, bottom: 16, trailing: 12)
    /// Tổng kết: a sheet of the open book (`padding: 20px`), a Discoverer key point picture in a
    /// sheet (`120`), Explorer key point cards (`160` landscape, `236` portrait).
    static let sheetPadding: CGFloat = 20
    static let recapKeyPointPicture: CGFloat = 120
    static func recapExplorerCard(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 160 : 236 }
    /// Thưởng: the words column (`470` Discoverer with a `56` gap, `420` Explorer), the mascot,
    /// the new card (`440 × 330` landscape, `460 × 340` portrait), the sticker (`400`, `440`).
    static func rewardLeadWidth(explorer: Bool) -> CGFloat { explorer ? 420 : 470 }
    static func rewardZoneGap(explorer: Bool) -> CGFloat { explorer ? Tokens.Layout.Ipad.zoneGapLandscape : 56 }
    static func rewardMascot(_ zones: LayoutMetrics.IPadZones, explorer: Bool) -> CGFloat {
        explorer ? 140 : (zones == .landscape ? 110 : 120)
    }
    static func rewardCard(_ zones: LayoutMetrics.IPadZones) -> (width: CGFloat, picture: CGFloat) {
        zones == .landscape ? (440, 330) : (460, 340)
    }
    static func sticker(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 400 : 440 }
    /// Thưởng starts a little lower than the lesson screens (`padding-top: margin_top + 24`).
    static let rewardTopExtra: CGFloat = 24
}

extension LayoutMetrics {
    /// Width of the zone a view is in, for the pieces that size themselves from `contentWidth`.
    func ipadLeadZone(_ zones: IPadZones, leadWidth: CGFloat? = nil) -> LayoutMetrics {
        switch zones {
        case .landscape: inZone(width: leadWidth ?? ipadLeadWidth)
        case .portrait: inZone(width: ipadContentWidth)
        }
    }

    /// One sheet of Tổng kết's open book (landscape), inside its padding.
    var ipadRecapSheetInner: CGFloat {
        let inner = max(containerWidth - 2 * Tokens.Layout.Ipad.marginX, 0)
        return max((inner - Tokens.Layout.Ipad.recapSheetGap) / 2 - 2 * IPadMetrics.sheetPadding, 0)
    }
}

/// An iPad lesson screen: điệp to the edges, the `layout.ipad` margins inside the safe area.
struct IPadStepScreen<Content: View>: View {
    var topExtra: CGFloat = 0
    @ViewBuilder let content: Content

    var body: some View {
        content
            .padding(EdgeInsets(
                top: Tokens.Layout.Ipad.marginTop + topExtra, leading: Tokens.Layout.Ipad.marginX,
                bottom: Tokens.Layout.Ipad.marginBottom, trailing: Tokens.Layout.Ipad.marginX
            ))
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .background(Tokens.Role.bgScreen.ignoresSafeArea())
            .foregroundStyle(Tokens.Role.textPrimary)
    }
}

/// The two zones (designer quyết định 1): the words first, then the content, in VoiceOver too
/// (each zone is one container, so VoiceOver never mixes the column with the content beside it).
struct IPadZonesStack<Lead: View, Content: View>: View {
    let zones: LayoutMetrics.IPadZones
    var leadWidth: CGFloat?
    var gap: CGFloat?
    @ViewBuilder let lead: Lead
    @ViewBuilder let content: Content
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        let landscape = zones == .landscape
        let width = leadWidth ?? metrics.ipadLeadWidth
        let spacing = gap ?? (landscape ? Tokens.Layout.Ipad.zoneGapLandscape : Tokens.Layout.Ipad.zoneGapPortrait)
        let layout = landscape
            ? AnyLayout(HStackLayout(alignment: .top, spacing: spacing))
            : AnyLayout(VStackLayout(alignment: .leading, spacing: spacing))
        let contentWidth = landscape
            ? max(metrics.containerWidth - 2 * Tokens.Layout.Ipad.marginX - width - spacing, 0)
            : metrics.ipadContentWidth
        layout {
            VStack(alignment: .leading, spacing: IPadMetrics.blockGap) { lead }
                .frame(width: landscape ? width : nil, alignment: .topLeading)
                .frame(maxWidth: landscape ? nil : .infinity, maxHeight: landscape ? .infinity : nil, alignment: .topLeading)
                .environment(\.layoutMetrics, metrics.ipadLeadZone(zones, leadWidth: width))
                .accessibilityElement(children: .contain)
                .accessibilityIdentifier("ipad.zone.lead")
            VStack(alignment: .leading, spacing: IPadMetrics.blockGap) { content }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                .environment(\.layoutMetrics, metrics.inZone(width: contentWidth))
                .accessibilityElement(children: .contain)
                .accessibilityIdentifier("ipad.zone.content")
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }
}

/// The companion in the words zone: the mascot over its bubble (landscape) or beside it
/// (portrait), the bubble's speaker inside it on the right (the "Cả hai" VI under the speaker).
/// Explorer: the bubble replays (as `ExplorerSpeechRow`), the gỉ đồng speaker 72. Discoverer:
/// the sentence (`lesson.learn.sentence`) with the screen's speaker disc. An app line (no clip)
/// has no speaker.
struct IPadLeadSpeech: View {
    let zones: LayoutMetrics.IPadZones
    var mood: ExplorerMood = .talk
    var lines: [Spoken] = []
    var appLine: LocalizedStringKey?
    let mode: LanguageMode
    let showsSecond: Bool
    var listen: Utterance = Utterance(id: "", clips: [])
    var textIdentifier = "lesson.learn.sentence"
    @Environment(\.speechPlayer) private var speech
    @Environment(\.ageGroup) private var ageGroup

    private var explorer: Bool { ageGroup == .explorer }
    private var speaking: Bool { speech?.speaking != nil }

    var body: some View {
        let landscape = zones == .landscape
        let layout = landscape
            ? AnyLayout(VStackLayout(alignment: .leading, spacing: IPadMetrics.mascotGapLandscape))
            : AnyLayout(HStackLayout(alignment: .bottom, spacing: IPadMetrics.mascotGapPortrait))
        let side = IPadMetrics.mascot(zones, explorer: explorer)
        layout {
            Image(mood.imageName, bundle: .main)
                .resizable()
                .scaledToFit()
                .frame(width: side, height: side)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .padding(.leading, landscape ? Tokens.Space.s4 : 0)
                .accessibilityHidden(true)
            bubble(tailOnTop: landscape)
        }
    }

    private func bubble(tailOnTop: Bool) -> some View {
        let radius = explorer ? Tokens.Radius.explorer : Tokens.Radius.bubble
        let shape = UnevenRoundedRectangle(
            topLeadingRadius: tailOnTop ? Tokens.Radius.bubbleTail : radius,
            bottomLeadingRadius: tailOnTop ? radius : Tokens.Radius.bubbleTail,
            bottomTrailingRadius: radius, topTrailingRadius: radius, style: .continuous
        )
        return HStack(alignment: .center, spacing: Tokens.Space.s10) {
            if explorer, !listen.isEmpty {
                Button {
                    speech?.play(listen)
                } label: {
                    linesView
                }
                .buttonStyle(.paperPress)
                .accessibilityLabel(Text(verbatim: lines.map { mode.sentence($0) }.joined(separator: " ")))
                .accessibilityHint(Text("lesson.explorer.bubble_hint"))
                .accessibilityAddTraits(.startsMediaSession)
                .accessibilityIdentifier("lesson.explorer.bubble")
            } else {
                linesView
            }
            if !listen.isEmpty {
                speaker
            }
        }
        .padding(IPadMetrics.bubblePadding)
        .frame(maxWidth: .infinity, minHeight: ExplorerMetrics.bubbleMinHeight, alignment: .leading)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: shape)
    }

    private var linesView: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            if let appLine {
                Text(appLine)
                    .typography(Tokens.Typography.itemTitle)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityIdentifier("ipad.lead.line")
            }
            ForEach(Array(lines.enumerated()), id: \.offset) { _, line in
                Text(verbatim: mode.sentence(line))
                    .typography(Tokens.Typography.itemTitle)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityIdentifier(textIdentifier)
                if showsSecond {
                    Text(verbatim: mode.secondSentence(line))
                        .typography(Tokens.Typography.bodyS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
        }
        .multilineTextAlignment(.leading)
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    @ViewBuilder private var speaker: some View {
        if explorer {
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
                    .frame(width: ageGroup.touchTarget, height: ageGroup.touchTarget)
                }
                .buttonStyle(.paperPress)
                .accessibilityLabel(Text("lesson.listen"))
                .accessibilityAddTraits(.startsMediaSession)
                .accessibilityIdentifier("lesson.explorer.listen")
                SecondVoiceButton(listen)
            }
        } else {
            ListenButton(listen, label: "lesson.listen")
        }
    }
}

/// Page turning in the words zone: "Trang trước" (not on the first page) and the page bar.
struct IPadPageNav: View {
    let colors: [Color]
    let current: Int
    let previous: () -> Void
    var previousIdentifier = "lesson.learn.prev"

    var body: some View {
        HStack(spacing: Tokens.Space.s16) {
            if current > 0 {
                PaperIconButton(.arrowBack, accessibilityLabel: Text("lesson.learn.prev_page"), action: previous)
                    .accessibilityIdentifier(previousIdentifier)
            }
            PageBar(colors: colors, current: current)
        }
    }
}

/// The main button's place on iPad (designer quyết định 3): the bottom right of the content zone,
/// `arrow_button_width` for an arrow, `primary_button_width` with words.
struct IPadPrimarySlot<Leading: View, Button: View>: View {
    var width: CGFloat = Tokens.Layout.Ipad.arrowButtonWidth
    @ViewBuilder let leading: Leading
    @ViewBuilder let button: Button

    var body: some View {
        HStack(alignment: .center, spacing: Tokens.Space.s16) {
            leading
            Spacer(minLength: 0)
            button.frame(width: width)
        }
    }
}

extension IPadPrimarySlot where Leading == EmptyView {
    init(width: CGFloat = Tokens.Layout.Ipad.arrowButtonWidth, @ViewBuilder button: () -> Button) {
        self.width = width
        self.leading = EmptyView()
        self.button = button()
    }
}
