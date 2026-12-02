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

    // Chơi (SK-112 C, `ipad-gen/gen_c.py`, notes `ipad112PlayOneBasket`, `ipad112PlaySort`,
    // `ipad112Arrange`).
    /// The header: Discoverer `64`, Explorer `72`.
    static func header(explorer: Bool) -> CGFloat { explorer ? 72 : 64 }
    /// Explorer one basket: the open basket and the small ones beside it (`gap: 28px`; landscape
    /// 18 so 88 + 240 + 88 fit the `452` column), the shelf `190 × 180` / `200 × 180`, the done
    /// row's baskets `120` / `160` (`gap: 24px`), the arrow to Quiz `280 × 84`.
    static func oneBasketSideGap(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 18 : 28 }
    static func oneBasketCellWidth(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 190 : 200 }
    static func oneBasketFinished(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 120 : 160 }
    static let oneBasketFinishedGap: CGFloat = 24
    static let oneBasketArrowWidth: CGFloat = 280
    /// Portrait, done: the arrow in a `260` band under the baskets.
    static let oneBasketDoneBand: CGFloat = 260
    /// Discoverer every basket: baskets `136 × 215` (gap 18) / `196 × 309` (gap 28); shelf cells
    /// `146 × 170` / `172 × 176`, four columns, gap 16.
    static func sortBasket(_ zones: LayoutMetrics.IPadZones) -> CGSize {
        zones == .landscape
            ? CGSize(width: Tokens.Layout.Ipad.basketDiscovererLandscape, height: 215)
            : CGSize(width: Tokens.Layout.Ipad.basketDiscovererPortrait, height: 309)
    }
    static func sortBasketGap(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 18 : 28 }
    static func sortCell(_ zones: LayoutMetrics.IPadZones) -> CGSize {
        zones == .landscape ? CGSize(width: 146, height: 170) : CGSize(width: 172, height: Tokens.Layout.Ipad.Grid.shelfDiscoverer.cellHeight)
    }
    /// The big card over the shelf: `zoom_card_width`, picture `290`, padding 14.
    static let zoomPicture: CGFloat = 290
    static let zoomPadding: CGFloat = 14
    /// The điệp veil over the shelf only (`rgba(240, 230, 207, 0.86)`).
    static let zoomVeil: Double = 0.86
    /// arrange_board: the left column `372` (landscape), bank cells `150` (Discoverer, `+26`
    /// for the name) / `160` (Explorer), gap 16; check `340` (landscape) / `360`.
    static func arrangeBankCell(explorer: Bool) -> CGSize { explorer ? CGSize(width: 160, height: 160) : CGSize(width: 150, height: 176) }
    static let arrangeBankGap: CGFloat = 16
    static func arrangeButton(_ zones: LayoutMetrics.IPadZones) -> CGFloat { zones == .landscape ? 340 : Tokens.Layout.Ipad.primaryButtonWidth }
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
/// `confetti` (Thưởng): the paper confetti across the top, over the điệp and under the content
/// (SK-112 T1: drawn outside this screen it sat under the opaque điệp and never showed).
struct IPadStepScreen<Content: View>: View {
    var topExtra: CGFloat = 0
    var confetti = false
    @ViewBuilder let content: Content
    @Environment(\.accessibilityVoiceOverEnabled) private var voiceOver

    var body: some View {
        content
            .padding(EdgeInsets(
                top: Tokens.Layout.Ipad.marginTop + topExtra, leading: Tokens.Layout.Ipad.marginX,
                bottom: Tokens.Layout.Ipad.marginBottom, trailing: Tokens.Layout.Ipad.marginX
            ))
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
            .background(alignment: .top) {
                ZStack(alignment: .top) {
                    Tokens.Role.bgScreen.ignoresSafeArea()
                    if confetti {
                        Confetti()
                            .frame(maxWidth: .infinity)
                            .frame(height: LessonMetrics.confettiHeight * 1.5)
                            .ignoresSafeArea()
                            .allowsHitTesting(false)
                            // SK-112 T9b: one silent element with the id (a UI test can find it);
                            // hidden only when VoiceOver runs (a hidden view drops its id too).
                            .accessibilityElement(children: .ignore)
                            .accessibilityIdentifier("lesson.reward.confetti")
                            .accessibilityHidden(voiceOver)
                    }
                }
            }
            .foregroundStyle(Tokens.Role.textPrimary)
    }
}

// MARK: - Step squares with names (SK-112 T2a)

/// The header's step squares on iPad (canvas `steps()` in `ipad-gen/common.py`), on the right of
/// the header: Discoverer each square over its name in an equal column (`84` each); Explorer the
/// packed squares with "bước n · <step>" under them. `allDone`: Tổng kết (every square lá tre).
struct IPadStepSquares: View {
    let phases: [LessonSession.Phase]
    let current: Int
    var allDone = false
    @Environment(\.ageGroup) private var ageGroup

    static func label(_ phase: LessonSession.Phase) -> LocalizedStringKey {
        switch phase {
        case .warmup: "lesson.step.warmup"
        case .learn: "lesson.step.learn"
        case .play: "lesson.step.play"
        case .quiz: "lesson.step.quiz"
        case .read: "lesson.step.read"
        case .experiment: "lesson.step.experiment"
        }
    }

    /// Canvas: a Discoverer step is `84` wide.
    static let discovererColumn: CGFloat = 84

    var body: some View {
        let shown = phases.isEmpty ? [LessonSession.Phase.quiz] : phases
        let index = min(max(current, 0), shown.count - 1)
        let squaresCurrent = allDone ? shown.count : index
        let a11y = allDone
            ? Text("lesson.recap.steps_done_a11y")
            : Text("lesson.step_a11y \(index + 1) \(shown.count) \(Text(Self.label(shown[index])))")
        Group {
            if ageGroup == .explorer {
                VStack(alignment: .trailing, spacing: Tokens.Space.s4) {
                    ProgressSquares(count: shown.count, current: squaresCurrent, squareSize: ExplorerMetrics.pipCurrent, accessibilityLabel: a11y)
                    if !allDone {
                        Text("lesson.step_caption \(index + 1) \(Text(Self.label(shown[index])))")
                            .typography(Tokens.Typography.captionS, fixedBox: true)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .lineLimit(1)
                            .accessibilityHidden(true)
                    }
                }
            } else {
                ProgressSquares(count: shown.count, current: squaresCurrent, labels: shown.map { Text(Self.label($0)) }, accessibilityLabel: a11y)
                    .frame(width: Self.discovererColumn * CGFloat(shown.count))
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(a11y)
        .accessibilityIdentifier("lesson.steps")
    }
}

// MARK: - Chơi on iPad (SK-112 C, canvas `iPad-Play-*`, `iPad-Arrange-*`)

/// Where a piece of a Chơi screen goes on iPad. Landscape: `.words` on top of the left column,
/// `.lead` under it (the rest of the column, minus `.foot`), `.foot` at the column's bottom,
/// `.content` the whole right zone. Portrait: one column in the pieces' order, `.content` taking
/// the height the others leave.
enum IPadPlayRole: Sendable {
    case words, lead, content, foot
}

private struct IPadPlayRoleKey: LayoutValueKey {
    static let defaultValue = IPadPlayRole.content
}

extension View {
    /// The piece's place in `IPadPlayLayout` and its zone's width (grids size themselves from it).
    func ipadPlay(_ role: IPadPlayRole, _ zones: IPadPlayZones) -> some View {
        layoutValue(key: IPadPlayRoleKey.self, value: role)
            .environment(\.layoutMetrics, zones.metrics(for: role))
    }
}

/// The two zones of a Chơi screen: the left column's width (the basket stage `452`, the
/// arrange bank `372`) and the content's.
struct IPadPlayZones: Equatable {
    let zones: LayoutMetrics.IPadZones
    let base: LayoutMetrics
    let leadWidth: CGFloat

    var landscape: Bool { zones == .landscape }
    var gap: CGFloat { landscape ? Tokens.Layout.Ipad.zoneGapLandscape : Tokens.Layout.Ipad.zoneGapPortrait }
    var inner: CGFloat { max(base.containerWidth - 2 * Tokens.Layout.Ipad.marginX, 0) }
    var contentWidth: CGFloat { landscape ? max(inner - leadWidth - gap, 0) : inner }

    func width(for role: IPadPlayRole) -> CGFloat {
        guard landscape else { return inner }
        return role == .content ? contentWidth : leadWidth
    }

    func metrics(for role: IPadPlayRole) -> LayoutMetrics { base.inZone(width: width(for: role)) }

    static func == (lhs: IPadPlayZones, rhs: IPadPlayZones) -> Bool {
        lhs.zones == rhs.zones && lhs.leadWidth == rhs.leadWidth && lhs.base.containerWidth == rhs.base.containerWidth
    }
}

/// One layout for both ways (designer quyết định 1, `ipad112Rules` "Xoay: giữ một cây view"):
/// turning the iPad only changes `landscape`, so every piece keeps its identity and state (the
/// baskets' discs, the flights, the reveal).
struct IPadPlayLayout: Layout {
    let zones: IPadPlayZones

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        proposal.replacingUnspecifiedDimensions()
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let block = IPadMetrics.blockGap
        if zones.landscape {
            let lead = zones.leadWidth
            var top = bounds.minY
            var bottom = bounds.maxY
            let column = subviews.filter { $0[IPadPlayRoleKey.self] != .content }
            for view in column where view[IPadPlayRoleKey.self] == .words {
                let size = view.sizeThatFits(ProposedViewSize(width: lead, height: nil))
                view.place(at: CGPoint(x: bounds.minX, y: top), proposal: ProposedViewSize(width: lead, height: size.height))
                top += size.height + block
            }
            for view in column.reversed() where view[IPadPlayRoleKey.self] == .foot {
                let size = view.sizeThatFits(ProposedViewSize(width: lead, height: nil))
                bottom -= size.height
                view.place(at: CGPoint(x: bounds.minX, y: bottom), proposal: ProposedViewSize(width: lead, height: size.height))
                bottom -= block
            }
            let middle = column.filter { $0[IPadPlayRoleKey.self] == .lead }
            if !middle.isEmpty {
                let each = max(bottom - top - block * CGFloat(middle.count - 1), 0) / CGFloat(middle.count)
                for view in middle {
                    view.place(at: CGPoint(x: bounds.minX, y: top), proposal: ProposedViewSize(width: lead, height: each))
                    top += each + block
                }
            }
            let x = bounds.minX + lead + zones.gap
            for view in subviews where view[IPadPlayRoleKey.self] == .content {
                view.place(at: CGPoint(x: x, y: bounds.minY),
                           proposal: ProposedViewSize(width: max(bounds.maxX - x, 0), height: bounds.height))
            }
            return
        }
        // Portrait: a column; the words, then the zone gap, then the pieces `block` apart.
        let width = bounds.width
        var heights: [CGFloat] = subviews.map { view in
            view[IPadPlayRoleKey.self] == .content ? 0 : view.sizeThatFits(ProposedViewSize(width: width, height: nil)).height
        }
        var gaps: CGFloat = 0
        for index in subviews.indices.dropFirst() {
            gaps += subviews[index - 1][IPadPlayRoleKey.self] == .words ? zones.gap : block
        }
        let flexible = subviews.indices.filter { subviews[$0][IPadPlayRoleKey.self] == .content }
        let rest = max(bounds.height - heights.reduce(0, +) - gaps, 0)
        for index in flexible { heights[index] = rest / CGFloat(max(flexible.count, 1)) }
        var y = bounds.minY
        for (index, view) in subviews.enumerated() {
            if index > 0 { y += subviews[index - 1][IPadPlayRoleKey.self] == .words ? zones.gap : block }
            view.place(at: CGPoint(x: bounds.minX, y: y), proposal: ProposedViewSize(width: width, height: heights[index]))
            y += heights[index]
        }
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
    /// SK-112 D: an app line under the content's (the first true / false: how to answer).
    var note: LocalizedStringKey?
    let mode: LanguageMode
    let showsSecond: Bool
    var listen: Utterance = Utterance(id: "", clips: [])
    var textIdentifier = "lesson.learn.sentence"
    /// SK-112 D (Quiz Explorer): the mascot sways while the voice plays (the screen's one loop).
    var sways = false
    /// SK-112 D (Quiz Explorer): the bubble stays its replay button while a name is read (no
    /// clip then), disabled, as `ExplorerSpeechRow`; its id does not come and go.
    var keepsBubbleButton = false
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
                .modifier(LoopMotion(preset: Tokens.Motion.Preset.sway, active: sways && speaking))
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
            if explorer, !listen.isEmpty || keepsBubbleButton {
                Button {
                    speech?.play(listen)
                } label: {
                    linesView
                }
                .buttonStyle(.paperPress)
                .disabled(listen.isEmpty)
                .accessibilityLabel(Text(verbatim: lines.map { mode.sentence($0) }.joined(separator: " ")))
                .accessibilityHint(listen.isEmpty ? Text(verbatim: "") : Text("lesson.explorer.bubble_hint"))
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
            if let note {
                Text(note)
                    .typography(Tokens.Typography.bodyS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.top, Tokens.Space.s4)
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
