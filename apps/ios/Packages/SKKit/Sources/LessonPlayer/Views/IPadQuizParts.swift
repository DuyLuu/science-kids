import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

// SK-112 D (designer 01/12, canvas `iPad-Quiz-*`, `iPad-QuizResult-*`, `iPad-Warmup-*`,
// generator `design/play-ui/ipad-gen/gen_d.py`): Khởi động and the Quiz on iPad. The header, then
// the two zones of `IPadZonesStack`: the question (mascot, bubble, hint and retry slips) in the
// words zone, the pictures and the answers in the content zone, and at the bottom of the content
// zone the dock (`layout.ipad.result_dock_height`): the check button, the slip after a wrong try,
// then the result sheet in the same place (quyết định 4).

/// Canvas sizes of the iPad quiz with no token (`gen_d.py`).
enum IPadQuizMetrics {
    /// The result sheet's arrow: `300` Discoverer, `220` Explorer (`result_sheet`); the check
    /// button (multi choice "Xong", `arrange_board`) is `primary_button_width` (`check_btn`).
    static func nextWidth(explorer: Bool) -> CGFloat { explorer ? 220 : 300 }
    /// The header's question counter chip (`height: 56px; padding: 0 16px`), its gap to the
    /// step squares (`gap: 24px`).
    static let counterHeight: CGFloat = 56
    static let counterPadding: CGFloat = 16
    static let counterGap: CGFloat = 24
    /// The question photo above text choices / of a true or false (`photo()`: `300` landscape,
    /// `380` portrait; the true / false picture box at most `360` / `440`). Landscape text choices
    /// get `240` so the photo and two rows of choices fit over the dock without scrolling.
    static func photo(_ zones: LayoutMetrics.IPadZones, trueFalse: Bool) -> CGFloat {
        switch zones {
        case .landscape: trueFalse ? 300 : 240
        case .portrait: trueFalse ? 400 : 380
        }
    }
    /// A text-only choice (`text_option`: `min-height: 76px`, two columns): `88` so two lines of
    /// the title fit.
    static let textChoiceHeight: CGFloat = 88
    /// The true / false cards (`fmt_tf`: `150` Explorer; Discoverer keeps the phone's `150` with
    /// the word under the thumb), the gap between them (`20`).
    static let trueFalseHeight: CGFloat = 150
    static let trueFalseGap: CGFloat = 20
    /// T14: the Explorer true / false photo flexes (`flex: 1; min-height: 0`) up to `max-height:
    /// 440` portrait / `360` landscape (`fmt_tf`), never under `trueFalsePhotoLeast` (then the zone
    /// scrolls). The thumb in the `150` card is `104` (`use(..., 104)`).
    static func trueFalsePhotoMost(_ zones: LayoutMetrics.IPadZones) -> CGFloat {
        zones == .landscape ? 360 : 440
    }
    static let trueFalsePhotoLeast: CGFloat = 120
    static let trueFalseGlyph: CGFloat = 104
    /// The photo's height: what is left of `room` once the cards (`cell` + `below`) and the
    /// gap are placed, within least…most. No room known (outside the screen): the most.
    static func trueFalsePhoto(room: CGFloat?, zones: LayoutMetrics.IPadZones, cell: CGFloat, gap: CGFloat, below: CGFloat) -> CGFloat {
        let most = trueFalsePhotoMost(zones)
        guard let room else { return most }
        return min(most, max(trueFalsePhotoLeast, room - gap - cell - below))
    }
    /// The result sheet: padding (`16px 16px 14px 20px`), the XP tag over its top edge (`right:
    /// 18px; top: -18px`), the seal (`56`).
    static let sheetPadding = EdgeInsets(top: 16, leading: 20, bottom: 14, trailing: 16)
    static let sheetXPInset: CGFloat = 18
}

/// The answers grid on iPad (designer quyết định 2 and T18, `layout.ipad.grid.choice_picture.*`):
/// the card's shape follows the photo's frame of `count` choices (`image-slots.json`), so the
/// photo fills its box (`picture_inset` around it) instead of a strip of it. A cell is never wider
/// than the token's (no phone card blown up), never wider than the zone allows. Without SwiftUI,
/// unit-tested.
///
/// - Explorer: 1–2 choices (17:10) `pair` 340 × 210 in one row; 3 (5:2) one `column` of cards
///   424 × 184 portrait / 334 × 148 landscape; 4 (1:1) one row of `square` 177 / 166; 5+ squares
///   in 3 × 2 / 4 × 2.
/// - Discoverer: 1–3 choices (5:2) the same `column`; 4+ (4:5) `tall` 200 × 250 / 184 × 230, four
///   in one row (narrower: 177 / 166), 5–6 in 3 × 2, 7–8 in 4 × 2.
struct IPadChoiceGrid: Equatable {
    let columns: Int
    let cell: CGSize
    let rowGap: CGFloat
    let columnGap: CGFloat

    private typealias Picture = Tokens.Layout.Ipad.Grid.ChoicePicture

    /// The paper around the photo in a picture card (`picture_inset`): the photo's box is the
    /// cell less this on every side.
    static let pictureInset: CGFloat = Picture.pictureInset

    /// The photo's box in a cell of this grid.
    var pictureBox: CGSize {
        CGSize(width: max(cell.width - 2 * Self.pictureInset, 0), height: max(cell.height - 2 * Self.pictureInset, 0))
    }

    /// Columns for `count` choices on a grid (not a column of cards): ≤ 4 one row, 5–6 three,
    /// more four.
    static func columns(count: Int) -> Int {
        let count = max(count, 1)
        if count <= 4 { return count }
        if count <= 6 { return 3 }
        return 4
    }

    /// Picture choices (see the type's note for the sizes).
    static func pictures(count: Int, zones: LayoutMetrics.IPadZones, zoneWidth: CGFloat, explorer: Bool) -> IPadChoiceGrid {
        let count = max(count, 1)
        let landscape = zones == .landscape
        let column = landscape ? Picture.columnLandscape : Picture.columnPortrait
        let columnWidth = landscape ? Picture.columnLandscapeWidth : Picture.columnPortraitWidth
        if explorer {
            if count <= 2 {
                return fitted(columns: count, spec: Picture.pair, width: Picture.pairWidth, zoneWidth: zoneWidth)
            }
            if count == 3 {
                return fitted(columns: 1, spec: column, width: columnWidth, zoneWidth: zoneWidth)
            }
            let square = landscape ? Picture.squareLandscape : Picture.squarePortrait
            return fitted(columns: columns(count: count), spec: square, width: square.cellHeight, zoneWidth: zoneWidth)
        }
        if count <= 3 {
            return fitted(columns: 1, spec: column, width: columnWidth, zoneWidth: zoneWidth)
        }
        let tall = landscape ? Picture.tallLandscape : Picture.tallPortrait
        let tallWidth = landscape ? Picture.tallLandscapeWidth : Picture.tallPortraitWidth
        return fitted(columns: columns(count: count), spec: tall, width: tallWidth, zoneWidth: zoneWidth)
    }

    private static func fitted(columns: Int, spec: Tokens.GridSpec, width: CGFloat, zoneWidth: CGFloat) -> IPadChoiceGrid {
        fitted(columns: columns, most: CGSize(width: width, height: spec.cellHeight),
               rowGap: spec.rowGap, columnGap: spec.columnGap, zoneWidth: zoneWidth)
    }

    /// Text-only choices (`fmt_text`): two columns as wide as the zone allows, `textChoiceHeight`;
    /// the gap of the picture squares (`16`).
    static func texts(count: Int, zoneWidth: CGFloat) -> IPadChoiceGrid {
        let gap = Picture.squarePortrait.columnGap
        return fitted(columns: min(max(count, 1), 2), most: CGSize(width: .greatestFiniteMagnitude, height: IPadQuizMetrics.textChoiceHeight),
                      rowGap: gap, columnGap: gap, zoneWidth: zoneWidth)
    }

    private static func fitted(columns: Int, most: CGSize, rowGap: CGFloat, columnGap: CGFloat, zoneWidth: CGFloat) -> IPadChoiceGrid {
        let count = CGFloat(max(columns, 1))
        let room = (max(zoneWidth, 0) - (count - 1) * columnGap) / count
        return IPadChoiceGrid(columns: columns, cell: CGSize(width: max(min(most.width, room), 0), height: most.height),
                              rowGap: rowGap, columnGap: columnGap)
    }
}

/// `IPadChoiceGrid` as a `Layout` (so a step can switch to it with `AnyLayout` and keep its
/// cards): rows of `columns` fixed cells, each row centred (a short last row too).
struct IPadGridLayout: Layout {
    let grid: IPadChoiceGrid

    private func rows(_ count: Int) -> Int {
        let columns = max(grid.columns, 1)
        return (count + columns - 1) / columns
    }

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let columns = CGFloat(min(max(grid.columns, 1), max(subviews.count, 1)))
        let rows = CGFloat(rows(subviews.count))
        return CGSize(width: columns * grid.cell.width + (columns - 1) * grid.columnGap,
                      height: max(rows * grid.cell.height + (rows - 1) * grid.rowGap, 0))
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let columns = max(grid.columns, 1)
        for (index, view) in subviews.enumerated() {
            let row = index / columns
            let inRow = min(columns, subviews.count - row * columns)
            let rowWidth = CGFloat(inRow) * grid.cell.width + CGFloat(inRow - 1) * grid.columnGap
            let x = bounds.midX - rowWidth / 2 + CGFloat(index % columns) * (grid.cell.width + grid.columnGap)
            let y = bounds.minY + CGFloat(row) * (grid.cell.height + grid.rowGap)
            view.place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(grid.cell))
        }
    }
}

/// A Khởi động or Quiz screen on iPad: the header, then the words zone and the content zone. The
/// content scrolls inside its zone when it is taller (big text sizes, a long chart); the dock
/// stays at the bottom of the content zone, at least `result_dock_height` high.
struct IPadQuestionScreen<Header: View, Lead: View, Content: View, Dock: View>: View {
    let zones: LayoutMetrics.IPadZones
    @ViewBuilder let header: Header
    @ViewBuilder let lead: Lead
    @ViewBuilder let content: Content
    @ViewBuilder let dock: Dock

    var body: some View {
        IPadStepScreen {
            VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                header
                IPadZonesStack(zones: zones) {
                    lead
                } content: {
                    GeometryReader { proxy in
                        ScrollView(.vertical) {
                            VStack(spacing: IPadMetrics.blockGap) { content }
                                .frame(maxWidth: .infinity)
                                .frame(minHeight: proxy.size.height, alignment: .center)
                                // T14: the height above the dock, for a block that flexes into it
                                // (`IPadContentRoom`, the Explorer true / false photo).
                                .environment(\.ipadContentRoom, proxy.size.height)
                        }
                        .scrollBounceBehavior(.basedOnSize)
                        .scrollIndicators(.automatic)
                    }
                    dock
                        .frame(maxWidth: .infinity, minHeight: Tokens.Layout.Ipad.resultDockHeight, alignment: .bottomTrailing)
                }
            }
        }
    }
}

/// T14: the height of the scrolling part of the content zone (above the dock), set by
/// `IPadQuestionScreen`; `nil` outside it.
private struct IPadContentRoomKey: EnvironmentKey {
    static let defaultValue: CGFloat? = nil
}

extension EnvironmentValues {
    var ipadContentRoom: CGFloat? {
        get { self[IPadContentRoomKey.self] }
        set { self[IPadContentRoomKey.self] = newValue }
    }
}

/// Reads `ipadContentRoom` for a block built by a step whose own environment sits above
/// `IPadQuestionScreen` (canvas `flex: 1; min-height: 0; max-height: …`: the photo takes the room
/// the answers leave).
struct IPadContentRoom<Content: View>: View {
    @ViewBuilder let content: (CGFloat?) -> Content
    @Environment(\.ipadContentRoom) private var room

    var body: some View { content(room) }
}

/// The header of an iPad question (`quiz_header`): close, the step squares with their names on
/// the right, then the question counter. Discoverer: the question squares on a paper chip (A2
/// keeps the header without words: squares, not "Câu 3/6"; VoiceOver reads "Câu 3 trên 6").
/// Explorer: the "VI" switch, the steps, then the question pips (no number, D1).
struct IPadQuizHeader: View {
    let session: LessonSession
    let count: Int
    let current: Int
    let closeLabel: LocalizedStringKey
    let onClose: () -> Void

    var body: some View {
        HStack(spacing: Tokens.Space.s16) {
            PaperIconButton(.close, accessibilityLabel: Text(closeLabel, bundle: .main), action: onClose)
                .accessibilityIdentifier("lesson.back")
            Spacer(minLength: 0)
            if session.isExplorer {
                SecondLanguageSwitch(session: session)
            }
            HStack(spacing: IPadQuizMetrics.counterGap) {
                IPadStepSquares(phases: session.phases, current: session.phaseIndex)
                counter
            }
        }
        .frame(height: IPadMetrics.header(explorer: session.isExplorer))
    }

    @ViewBuilder private var counter: some View {
        let a11y = Text("lesson.quiz.progress_a11y \(min(current + 1, count)) \(count)")
        if session.isExplorer {
            HStack(spacing: ExplorerMetrics.pipGap) {
                ForEach(0..<max(count, 0), id: \.self) { index in
                    let size = index == current ? ExplorerMetrics.pipCurrent : ExplorerMetrics.pip
                    RoundedRectangle(cornerRadius: Tokens.Radius.bar, style: .continuous)
                        .fill(index < current ? Tokens.Palette.giDong : (index == current ? Tokens.Role.stateCurrent : Tokens.Role.surfaceInactive))
                        .frame(width: size, height: size)
                        .paperDropShadow(Tokens.Shadow.paper2)
                }
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(a11y)
            .accessibilityIdentifier("lesson.explorer.progress")
        } else {
            // T13: the id sits right on `ProgressSquares` (as on the phone's top bar) so the
            // element it names carries the "Câu n trên m" label, not the chip around it.
            ProgressSquares(count: count, current: current, accessibilityLabel: a11y)
                .accessibilityIdentifier("lesson.progress")
                .padding(.horizontal, IPadQuizMetrics.counterPadding)
                .frame(height: IPadQuizMetrics.counterHeight)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        }
    }
}

/// The Discoverer question in the words zone (`qlead`): the mascot over (landscape) or beside
/// (portrait) the bubble; the bubble holds the printed question and its buttons (the hint's bulb,
/// the speaker) on the right.
struct IPadQuestionBubble<Words: View, Buttons: View>: View {
    let zones: LayoutMetrics.IPadZones
    var mood: ExplorerMood = .talk
    @ViewBuilder let text: Words
    @ViewBuilder let buttons: Buttons

    var body: some View {
        let landscape = zones == .landscape
        let layout = landscape
            ? AnyLayout(VStackLayout(alignment: .leading, spacing: IPadMetrics.mascotGapLandscape))
            : AnyLayout(HStackLayout(alignment: .bottom, spacing: IPadMetrics.mascotGapPortrait))
        let side = IPadMetrics.mascot(zones, explorer: false)
        layout {
            Image(mood.imageName, bundle: .main)
                .resizable()
                .scaledToFit()
                .frame(width: side, height: side)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .padding(.leading, landscape ? Tokens.Space.s4 : 0)
                .accessibilityHidden(true)
            HStack(alignment: .top, spacing: Tokens.Space.s10) {
                text.frame(maxWidth: .infinity, alignment: .leading)
                HStack(alignment: .top, spacing: Tokens.Space.s8) { buttons }
            }
            .padding(IPadMetrics.bubblePadding)
            .frame(maxWidth: .infinity, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: UnevenRoundedRectangle(
                topLeadingRadius: landscape ? Tokens.Radius.bubbleTail : Tokens.Radius.bubble,
                bottomLeadingRadius: landscape ? Tokens.Radius.bubble : Tokens.Radius.bubbleTail,
                bottomTrailingRadius: Tokens.Radius.bubble, topTrailingRadius: Tokens.Radius.bubble, style: .continuous
            ))
        }
    }
}

/// The result sheet in the dock (quyết định 4, `result_sheet`): it rises inside the bottom of the
/// content zone, so the question and the marked cards stay in view; the seal (or the mascot when
/// out of tries), the explanation and its speaker, the XP tag over the sheet's top edge, and the
/// arrow where the check button was. Same ids as the phone's `DiscovererResultSheet`.
struct IPadResultSheet: View {
    let correct: Bool
    let xp: Int?
    let lines: [Spoken]
    let mode: LanguageMode
    let listen: Utterance
    let nextLabel: LocalizedStringKey
    let action: () -> Void

    var body: some View {
        HStack(alignment: .center, spacing: Tokens.Space.s16) {
            if correct {
                Seal(Text("lesson.seal.correct"), tone: .correct, accessibilityLabel: Text("lesson.mark.correct"), delay: Tokens.Motion.Stagger.step * 2)
            } else {
                Image(ExplorerMood.idle.imageName, bundle: .main)
                    .resizable()
                    .scaledToFit()
                    .frame(width: DiscovererMetrics.mascot, height: DiscovererMetrics.mascot)
                    .accessibilityHidden(true)
            }
            Text(verbatim: lines.map { mode.sentence($0) }.joined(separator: " "))
                .typography(Tokens.Typography.itemTitle)
                .fixedSize(horizontal: false, vertical: true)
                .frame(maxWidth: .infinity, alignment: .leading)
                .accessibilityIdentifier("lesson.result.explanation")
            ListenButton(listen, label: "lesson.listen.explanation")
            ArrowButton(label: nextLabel, action: action)
                .frame(width: IPadQuizMetrics.nextWidth(explorer: false))
                .accessibilityIdentifier("lesson.result.next")
        }
        .padding(IPadQuizMetrics.sheetPadding)
        .frame(maxWidth: .infinity, minHeight: Tokens.Layout.Ipad.resultDockHeight, alignment: .leading)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, cornerRadius: Tokens.Radius.discoverer)
        .overlay(alignment: .topTrailing) {
            if let xp, xp > 0 {
                HStack(spacing: Tokens.Space.s4) {
                    PaperIconView(.star, size: PaperMetrics.headerChipIcon, color: Tokens.Role.stateCurrent)
                    Text("lesson.reward.xp \(xp)")
                        .typography(Tokens.Typography.number, fixedBox: true)
                        .lineLimit(1)
                        .fixedSize()
                }
                .padding(.leading, Tokens.Space.s8)
                .padding(.trailing, Tokens.Space.s10)
                .frame(height: PlayXPChip.height)
                .paperSurface(Tokens.Role.stateSelected, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(Text("lesson.xp_plus \(xp)"))
                .accessibilityIdentifier("lesson.result.xp")
                .padding(.trailing, IPadQuizMetrics.sheetXPInset)
                    .offset(y: -IPadQuizMetrics.sheetXPInset)
            }
        }
        .accessibilityElement(children: .contain)
        .motion(Tokens.Motion.Preset.rise)
    }
}
