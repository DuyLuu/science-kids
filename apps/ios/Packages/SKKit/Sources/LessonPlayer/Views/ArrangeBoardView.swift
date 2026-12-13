import ContentModel
import DesignSystem
import LessonEngine
import Profiles
import SwiftUI

/// SK-080 đợt 1: the "put a card in a place" board, one component for Chơi and the question, two
/// behaviours by age group (designer đợt 0 §1; quiz-system 4.2):
///
/// - Explorer `one_slot_at_a_time`: the place to fill is lit (vàng hoè nhạt, the lower layer 7,
///   lifted 4); other empty places are sunken. A tap on a bank card is the answer (no place tap);
///   right → it goes in and the next place lights; wrong → it hops back (Reduce Motion: no hop),
///   its picture faded for 0.9 s, no mark. A card that went wrong `max_tries` times in the lit
///   place's turn shows bậc 2 of SK-084 on its card. No check button, nothing comes out.
/// - Discoverer `check_all`: tap a card (it lifts: −6, −3°, × 1.06), then a place (or drag it);
///   a full place swaps (the old card goes back); a card in a place taps out. The screen checks
///   (the caller's button); right places lock (lá tre layer and a check seal); out of checks the
///   right card shows in each place still wrong, on vàng hoè nhạt (`feedback_missed`).
/// - Fixed places show their card from the start with a paper pin (nâu đất), not touchable.
///
/// The board is drawn by `ArrangeBoardGeometry` (four layouts); arrows are paper strips (filled
/// shapes, no stroke), the axis a paper wedge, the background picture under `stack` / `cycle`.
/// VoiceOver: the board is one group named by the prompt; places in `slots[]` order ("Place 2 of
/// 4, empty", "Empty place: Soil", "<card>, tap to take it out", "<card>, locked", "<card>,
/// placed already"; Explorer's lit place says so); bank cards say their name and have one action
/// per empty place ("Put in <place>"; Explorer only "Put in the lit place"). Names never give the
/// answer away (SK-054): a place says its own word, never its card's.
struct ArrangeBoardView: View {
    let board: ArrangeBoardFields
    let bank: [ArrangeCard]
    let state: ArrangeState
    let oneAtATime: Bool
    /// Explorer: the place lit now.
    let litSlot: String?
    /// Out of checks: the right card shows in every place not locked.
    let reveal: Bool
    let editable: Bool
    let mode: LanguageMode
    /// The board's name for VoiceOver (the prompt).
    let title: Spoken
    /// Explorer: the card faded after a wrong tap, and a counter per card for its hop.
    var refused: String? = nil
    var hops: [String: Int] = [:]
    /// The sizes that fit the page (designer 29/11 chiều A; `nil`: canvas sizes, as on iPad and
    /// the Discoverer question, whose page holds more than the board).
    var fit: ArrangeFit? = nil
    /// SK-112 C (iPad): the board and the bank drawn apart, each in its zone (`.board`, `.bank`).
    var parts: Parts = .all
    /// SK-112 C (iPad): the bank's columns and fixed cell (`150 × 176` / `160 × 160`, gap 16).
    var ipadBank: (columns: Int, cell: CGSize)? = nil
    /// SK-112 T5 (iPad): the height of the board's zone; the board shrinks to fit it.
    var heightLimit: CGFloat? = nil
    @Binding var selected: String?
    let onCard: (String) -> Void
    let onPlace: (String, String) -> Void
    let onTake: (String) -> Void

    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.ageGroup) private var ageGroup
    @ReducedMotion private var reduced

    private var isExplorer: Bool { ageGroup == .explorer }
    private var radius: CGFloat { isExplorer ? Tokens.Radius.explorer : Tokens.Radius.discoverer }
    private var width: CGFloat { max(metrics.contentWidth - metrics.gridTrailingInset, 120) }

    /// SK-116 S4: the Discoverer `stack` on iPhone shrinks its tiers' height only (landscape faces
    /// 150 wide need the width; the background picture is cut top and bottom).
    private var stackShrinksHeight: Bool { board.layout == .stack && !isExplorer && !metrics.isRegular }

    /// A `cycle` / `stack` board shrunk by the fit keeps its canvas shape: narrower, centred.
    private var boardWidth: CGFloat {
        guard let fit, fit.boardScale < 1, board.layout == .cycle || board.layout == .stack, !stackShrinksHeight else { return width }
        return min(width, ArrangeBoardGeometry.canvasWidth * fit.boardScale)
    }

    private var geometry: ArrangeBoardGeometry {
        ArrangeBoardGeometry.of(layout: board.layout.rawValue, count: board.slots.count, width: boardWidth, isExplorer: isExplorer,
                                isRegular: metrics.isRegular, named: !board.arrows.isEmpty, ticks: !(board.axis?.ticks ?? []).isEmpty,
                                heightScale: stackShrinksHeight ? (fit?.boardScale ?? 1) : 1, heightLimit: heightLimit)
    }

    /// SK-116 S3: the `stack` places on iPhone show a landscape face (picture left, name right).
    private var landscapeFaces: Bool { stackShrinksHeight }

    /// SK-116 S6: a Discoverer bank of 5–6 cards on iPhone is one horizontal strip.
    private var strip: Bool {
        !isExplorer && !metrics.isRegular && ipadBank == nil && bank.count >= ArrangeFit.stripFrom
    }

    private var hasBackground: Bool {
        board.backgroundImage != nil && (board.layout == .stack || board.layout == .cycle)
    }

    enum Parts { case all, board, bank }

    var body: some View {
        switch parts {
        case .all:
            VStack(alignment: .leading, spacing: isExplorer ? Tokens.Space.s12 : Tokens.Space.s10) {
                boardView
                    .frame(width: width)
                bankView
            }
        case .board:
            boardView
                .frame(width: width)
        case .bank:
            bankView
        }
    }

    // MARK: Board

    private var boardView: some View {
        let geometry = geometry
        return ZStack(alignment: .topLeading) {
            backdrop(geometry)
            ArrangeArrowsShape(geometry: geometry)
                .fill(hasBackground ? Tokens.Palette.giay : Tokens.Palette.giayLomDeep)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .allowsHitTesting(false)
                .accessibilityHidden(true)
            if let wedge = geometry.wedge {
                ArrangeWedgeShape()
                    .fill(Tokens.Palette.giayLomDeep)
                    .frame(width: wedge.width, height: wedge.height)
                    .offset(x: wedge.minX, y: wedge.minY)
                    .accessibilityHidden(true)
                // SK-116 S5: the paper feet joining the staggered places to the wedge.
                ForEach(Array(geometry.feet.enumerated()), id: \.offset) { _, foot in
                    Rectangle()
                        .fill(Tokens.Palette.giayLomDeep)
                        .frame(width: foot.width, height: foot.height)
                        .offset(x: foot.minX, y: foot.minY)
                        .accessibilityHidden(true)
                }
                axisEnds(geometry, wedge: wedge)
            }
            tierWords(geometry)
            arrowWords(geometry)
            ForEach(Array(board.slots.enumerated()), id: \.element.key) { index, slot in
                if geometry.slots.indices.contains(index) {
                    let frame = geometry.slots[index]
                    slotView(slot, index: index, size: frame.size)
                        .frame(width: frame.width, height: frame.height)
                        .offset(x: frame.minX, y: frame.minY)
                }
            }
        }
        .frame(width: geometry.size.width, height: geometry.size.height, alignment: .topLeading)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text(verbatim: mode.sentence(title)))
        .accessibilityIdentifier("lesson.arrange.board")
    }

    @ViewBuilder private func backdrop(_ geometry: ArrangeBoardGeometry) -> some View {
        let shape = RoundedRectangle(cornerRadius: radius, style: .continuous)
        if hasBackground, let image = board.backgroundImage {
            ContentPicture(image: image, color: nil, size: geometry.size.height, box: .fillWidth)
                .frame(width: geometry.size.width, height: geometry.size.height)
                .clipShape(shape)
                .paperShadow(Tokens.Shadow.paper3, in: shape)
                .accessibilityHidden(true)
        } else if board.layout == .stack {
            VStack(spacing: 0) {
                ForEach(Array(geometry.tiers.enumerated()), id: \.offset) { index, tier in
                    Rectangle()
                        .fill(index.isMultiple(of: 2) ? Tokens.Role.surfacePaper : Tokens.Role.surfaceInactive)
                        .frame(height: tier.height)
                }
            }
            .clipShape(shape)
            .paperShadow(Tokens.Shadow.paper2, in: shape)
            .accessibilityHidden(true)
        }
    }

    /// Discoverer `stack`: each tier's word on a paper tag at its left (designer §7.7).
    @ViewBuilder private func tierWords(_ geometry: ArrangeBoardGeometry) -> some View {
        if board.layout == .stack {
            ForEach(Array(board.slots.enumerated()), id: \.element.key) { index, slot in
                if let label = slot.label, geometry.tiers.indices.contains(index), geometry.slots.indices.contains(index) {
                    let tier = geometry.tiers[index]
                    let room = max(geometry.slots[index].minX - 20 * geometry.scale, 60)
                    ArrangeWordTag(text: label, mode: mode, scale: geometry.scale, big: true)
                        .frame(maxWidth: room, alignment: .leading)
                        .position(x: 10 * geometry.scale + room / 2, y: tier.midY)
                        .accessibilityHidden(true)
                }
            }
        }
    }

    /// Named arrows: a paper tag in the arrow's middle (cycle), under the arrow (row).
    @ViewBuilder private func arrowWords(_ geometry: ArrangeBoardGeometry) -> some View {
        ForEach(Array(geometry.arrows.enumerated()), id: \.offset) { _, arrow in
            if board.slots.indices.contains(arrow.to), let named = board.arrow(into: board.slots[arrow.to].key),
               let path = geometry.arrowPath(arrow) {
                if !arrow.curved, geometry.columns == 2, abs(path.start.y - path.end.y) < 1 {
                    // SK-116 S4 (`row` 4 folded 2 × 2): the tag on the arrow between the columns,
                    // clear of the turn's tag in the gap under the top row.
                    ArrangeWordTag(text: named.label, mode: mode, scale: geometry.scale, big: false)
                        .frame(maxWidth: max(abs(path.end.x - path.start.x) + 8, 60))
                        .fixedSize(horizontal: false, vertical: true)
                        .position(path.control)
                        .accessibilityHidden(true)
                } else if !arrow.curved, abs(path.start.x - path.end.x) < 1 {
                    // The snake's turn (designer A3): the tag in the gap, left of the arrow.
                    let room = max(path.start.x - 8 * geometry.scale, 60)
                    ArrangeWordTag(text: named.label, mode: mode, scale: geometry.scale, big: false)
                        .frame(maxWidth: room, alignment: .trailing)
                        .position(x: room / 2, y: path.control.y)
                        .accessibilityHidden(true)
                } else {
                    let point = arrow.curved
                        ? CGPoint(x: 0.25 * path.start.x + 0.5 * path.control.x + 0.25 * path.end.x,
                                  y: 0.25 * path.start.y + 0.5 * path.control.y + 0.25 * path.end.y)
                        : CGPoint(x: path.control.x, y: geometry.slots[arrow.from].maxY + ArrangeBoardGeometry.arrowTagRoom * geometry.scale / 2 + 4)
                    ArrangeWordTag(text: named.label, mode: mode, scale: geometry.scale, big: false)
                        .fixedSize()
                        .position(point)
                        .accessibilityHidden(true)
                }
            }
        }
    }

    /// `axis`: Explorer a small and a big paper dot at the ends; Discoverer the two end words.
    @ViewBuilder private func axisEnds(_ geometry: ArrangeBoardGeometry, wedge: CGRect) -> some View {
        let y = geometry.axisFoot ?? (wedge.maxY + 10 * geometry.scale)
        if isExplorer {
            Circle().fill(Tokens.Palette.nauDat).frame(width: 10, height: 10)
                .position(x: wedge.minX + 5, y: y + 6).accessibilityHidden(true)
            Circle().fill(Tokens.Palette.nauDat).frame(width: 22, height: 22)
                .position(x: wedge.maxX - 11, y: y + 10).accessibilityHidden(true)
        } else if let ends = board.axis?.ends {
            let ticks = board.axis?.ticks ?? []
            let wordsY = y + (ticks.isEmpty ? 0 : ArrangeBoardGeometry.tickRoom * geometry.scale)
            ArrangeWordTag(text: ends.low, mode: mode, scale: geometry.scale, big: false)
                .fixedSize()
                .position(x: wedge.minX + 50 * geometry.scale, y: wordsY + 12)
            ArrangeWordTag(text: ends.high, mode: mode, scale: geometry.scale, big: false)
                .fixedSize()
                .position(x: wedge.maxX - 50 * geometry.scale, y: wordsY + 12)
            ForEach(ticks, id: \.slot) { tick in
                if let index = board.slots.firstIndex(where: { $0.key == tick.slot }), geometry.slots.indices.contains(index) {
                    ArrangeWordTag(text: tick.label, mode: mode, scale: geometry.scale, big: false)
                        .fixedSize()
                        .position(x: geometry.slots[index].midX, y: y + 8)
                        .accessibilityHidden(true)
                }
            }
        }
    }

    // MARK: Places

    @ViewBuilder private func slotView(_ slot: ArrangeSlot, index: Int, size: CGSize) -> some View {
        let shape = RoundedRectangle(cornerRadius: radius, style: .continuous)
        let card = state.card(in: slot.key).flatMap(board.card)
        if board.isFixed(slot.key), let card {
            ArrangeCardFace(card: card, size: size, showsName: !isExplorer, mode: mode, fill: nil, landscape: landscapeFaces)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: shape)
                .overlay(alignment: .top) { pin }
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(Text("lesson.arrange.a11y.fixed \(mode.spokenName(card.label))", bundle: .main))
                .accessibilityIdentifier("lesson.arrange.slot.\(slot.key)")
                .modifier(ArrangeFaceProbes(card: card, size: size, showsName: !isExplorer, landscape: landscapeFaces, mode: mode,
                                            identifier: "lesson.arrange.slot.\(slot.key)"))
        } else if let card {
            let locked = state.isLocked(slot.key)
            Button {
                tapPlace(slot.key, filled: true)
            } label: {
                ArrangeCardFace(card: card, size: size, showsName: !isExplorer, mode: mode, fill: nil, landscape: landscapeFaces)
                    .paperSurface(Tokens.Role.surfacePaper, shadow: locked ? Tokens.Shadow.offsetCorrect : Tokens.Shadow.paper2, in: shape)
                    .overlay(alignment: .topTrailing) {
                        if locked, !isExplorer {
                            Seal(icon: .check, size: .small, tone: .correct)
                                .offset(x: Tokens.Space.s6, y: -Tokens.Space.s6)
                        }
                    }
            }
            .buttonStyle(.paperPress)
            .disabled(!editable || locked)
            .modifier(ArrangeDrag(key: card.key, enabled: editable && !locked && !oneAtATime) { dragPreview(card) })
            .dropDestination(for: String.self) { keys, _ in drop(keys, on: slot.key) }
            .motion(Tokens.Motion.Preset.pop)
            .accessibilityLabel(Text(locked ? "lesson.arrange.a11y.locked \(mode.spokenName(card.label))" : "lesson.arrange.a11y.filled \(mode.spokenName(card.label))", bundle: .main))
            .accessibilityHint(arrowHint(slot.key))
            .accessibilityIdentifier("lesson.arrange.slot.\(slot.key)")
            .modifier(ArrangeFaceProbes(card: card, size: size, showsName: !isExplorer, landscape: landscapeFaces, mode: mode,
                                        identifier: "lesson.arrange.slot.\(slot.key)"))
        } else if reveal, let answer = board.card(slot.answer) {
            // Out of checks: the right card, on vàng hoè nhạt (not the child's own lá tre).
            ArrangeCardFace(card: answer, size: size, showsName: !isExplorer, mode: mode, fill: Tokens.Role.feedbackMissed, landscape: landscapeFaces)
                .paperSurface(Tokens.Role.feedbackMissed, shadow: Tokens.Shadow.offsetAccent, in: shape)
                .accessibilityElement(children: .ignore)
                .accessibilityLabel(Text("lesson.arrange.a11y.shown \(mode.spokenName(answer.label))", bundle: .main))
                .accessibilityIdentifier("lesson.arrange.slot.\(slot.key)")
                .modifier(ArrangeFaceProbes(card: answer, size: size, showsName: !isExplorer, landscape: landscapeFaces, mode: mode,
                                            identifier: "lesson.arrange.slot.\(slot.key)"))
        } else {
            let lit = slot.key == litSlot
            let takes = !oneAtATime && selected != nil && editable
            Button {
                tapPlace(slot.key, filled: false)
            } label: {
                ZStack {
                    if lit {
                        shape.fill(Tokens.Palette.vangHoe).offset(y: 7)
                        shape.fill(Tokens.Palette.vangHoeLight)
                    } else {
                        shape.fill(takes ? Tokens.Palette.vangHoeLight.opacity(0.55) : Tokens.Role.surfaceInactive)
                            .paperShadow(Tokens.Shadow.sunken, in: shape)
                    }
                    if board.layout != .stack, let label = slot.label {
                        ArrangeWordTag(text: label, mode: mode, scale: 1, big: false).padding(4)
                    }
                }
                .offset(y: lit ? -4 : 0)
            }
            .buttonStyle(.paperPress)
            .disabled(!editable)
            .dropDestination(for: String.self) { keys, _ in drop(keys, on: slot.key) }
            .accessibilityLabel(emptyLabel(slot, index: index))
            .accessibilityValue(lit ? Text("lesson.arrange.a11y.lit", bundle: .main) : Text(verbatim: ""))
            .accessibilityHint(arrowHint(slot.key))
            .accessibilityIdentifier("lesson.arrange.slot.\(slot.key)")
        }
    }

    /// The paper pin of a fixed place (designer §7.1: nâu đất 28, on the top edge).
    private var pin: some View {
        Circle()
            .fill(Tokens.Palette.nauDat)
            .frame(width: 28, height: 28)
            .paperDropShadow(Tokens.Shadow.dropTag)
            .offset(y: -12)
            .accessibilityHidden(true)
    }

    private func emptyLabel(_ slot: ArrangeSlot, index: Int) -> Text {
        if let label = slot.label { return Text("lesson.arrange.a11y.empty_named \(mode.spokenName(label))", bundle: .main) }
        return Text("lesson.arrange.a11y.empty \(index + 1) \(board.slots.count)", bundle: .main)
    }

    /// The name of a place in "Put in <place>": its word, else "place n".
    private func placeName(_ slot: ArrangeSlot) -> String {
        if let label = slot.label { return mode.spokenName(label) }
        let index = (board.slots.firstIndex { $0.key == slot.key } ?? 0) + 1
        // SK-093: in the lesson's language (`LessonChrome`), like the `Text` labels around it.
        return LessonChrome.format("lesson.arrange.a11y.place_n %lld", language: LessonChrome.language(for: mode), index)
    }

    private func arrowHint(_ slot: String) -> Text {
        guard let arrow = board.arrow(into: slot) else { return Text(verbatim: "") }
        return Text("lesson.arrange.a11y.after_arrow \(mode.spokenName(arrow.label))", bundle: .main)
    }

    // MARK: Bank

    private var columns: Int { ArrangeFit.bankColumns(count: bank.count, isExplorer: isExplorer) }

    private var cardHeight: CGFloat {
        if let ipadBank { return ipadBank.cell.height }
        if metrics.isRegular { return 150 }
        if let fit { return fit.bankCell }
        return isExplorer ? (bank.count <= 3 ? 108 : 100) : (bank.count >= 6 && !strip ? 96 : ArrangeFit.Discoverer.bankMost)
    }

    @ViewBuilder private var bankView: some View {
        if strip {
            stripView
        } else {
            gridView
        }
    }

    /// SK-116 S6 (canvas `Discoverer-Arrange-LongLabels`, state 1–2): the cards in one row that
    /// scrolls sideways, no bar, no fade, no arrow. The strip runs to the screen's right edge (over
    /// the grid inset and the page margin) so three cards show and the fourth peeks out, which
    /// says "more". Not clipped, so a lifted card and its shadow show whole; a placed card leaves
    /// its hole, the strip never closes up. Nothing scrolls by itself when a card goes in or comes
    /// out, except a card sent back by a check that is off screen (no animation under Reduce
    /// Motion). The system drag starts with a long press, so it does not fight the swipe.
    ///
    /// SK-166 (`sk151-l6-02-play`): the strip rests on card edges (view aligned) and its trailing
    /// room makes the end stop a card stop (`ArrangeFit.stripTrailingRoom`), so the first card in
    /// view always starts at the page margin; the card before it (its last `gap` points sat on the
    /// screen's left edge) is masked from half a gap left of the margin. The mask stays wide on
    /// the other three sides, so a lifted card's shadow is not clipped.
    private var stripView: some View {
        let extra = metrics.gridTrailingInset + metrics.contentInsets.trailing
        let gap = Tokens.Space.s10
        let room = ArrangeFit.stripTrailingRoom(view: width + extra, count: bank.count, gap: gap, least: Tokens.Space.s20)
        let bleed = Tokens.Space.s20 * 3
        return ScrollViewReader { proxy in
            ScrollView(.horizontal) {
                HStack(spacing: gap) {
                    ForEach(Array(bank.enumerated()), id: \.element.key) { order, card in
                        bankCard(card)
                            .frame(width: ArrangeFit.stripCardWidth, height: cardHeight)
                            .id(card.key)
                            .reveal(order: 3 + order, step: Tokens.Motion.Stagger.stepDense)
                    }
                }
                .scrollTargetLayout()
            }
            .scrollIndicators(.hidden)
            .scrollTargetBehavior(.viewAligned(limitBehavior: .never))
            .contentMargins(.trailing, room, for: .scrollContent)
            .scrollClipDisabled()
            .frame(width: width + extra, height: cardHeight, alignment: .leading)
            .mask {
                Rectangle()
                    .padding(.leading, -gap / 2)
                    .padding([.top, .bottom, .trailing], -bleed)
            }
            .padding(.trailing, -extra)
            .onChange(of: state) { old, new in
                guard new.tries > old.tries else { return }
                let back = old.placed.map(\.card).filter { new.slot(of: $0) == nil }
                guard let first = bank.first(where: { back.contains($0.key) }) else { return }
                if reduced {
                    proxy.scrollTo(first.key, anchor: .leading)
                } else {
                    withAnimation(.easeOut(duration: 0.25)) { proxy.scrollTo(first.key, anchor: .leading) }
                }
            }
        }
        .frame(width: width, height: cardHeight, alignment: .leading)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("lesson.arrange.a11y.bank", bundle: .main))
        .accessibilityIdentifier("lesson.arrange.bank")
    }

    private var gridView: some View {
        let gap = ipadBank == nil ? Tokens.Space.s10 : IPadMetrics.arrangeBankGap
        let item = ipadBank.map { GridItem(.fixed($0.cell.width), spacing: gap) } ?? GridItem(.flexible(), spacing: gap)
        let grid = Array(repeating: item, count: ipadBank.map { max(min($0.columns, bank.count), 1) } ?? columns)
        return LazyVGrid(columns: grid, spacing: gap) {
            ForEach(Array(bank.enumerated()), id: \.element.key) { order, card in
                bankCard(card)
                    .frame(height: cardHeight)
                    .reveal(order: 3 + order, step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .fixedSize(horizontal: ipadBank != nil, vertical: false)
        // SK-112 T11: the fixed iPad bank stays centred (the inset is the phone's shadow room).
        .padding(.trailing, ipadBank == nil ? metrics.gridTrailingInset : 0)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("lesson.arrange.a11y.bank", bundle: .main))
    }

    @ViewBuilder private func bankCard(_ card: ArrangeCard) -> some View {
        let shape = RoundedRectangle(cornerRadius: radius, style: .continuous)
        if state.slot(of: card.key) != nil {
            // A placed card leaves a sunken hole (the bank does not close up).
            shape.fill(Tokens.Role.surfaceSunken)
                .paperShadow(Tokens.Shadow.sunken, in: shape)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .modifier(ArrangeHoleProbe(identifier: "lesson.arrange.hole.\(card.key)"))
        } else {
            let hint: ChoiceHintLevel = state.hinted.contains(card.key) ? .strong : .off
            let isSelected = selected == card.key
            let still = reduced
            Button {
                tapCard(card.key)
            } label: {
                GeometryReader { proxy in
                    ArrangeCardFace(card: card, size: proxy.size, showsName: !isExplorer, mode: mode,
                                    fill: ChoiceHintLook.fill(hint, reduced: reduced))
                        .opacity(refused == card.key ? 0.5 : 1)
                        .paperSurface(ChoiceHintLook.fill(hint, reduced: reduced) ?? Tokens.Role.surfacePaper,
                                      shadow: isSelected ? Tokens.Shadow.offsetAccent : (ChoiceHintLook.shadow(hint) ?? Tokens.Shadow.paper2), in: shape)
                }
            }
            .buttonStyle(.paperPress)
            .disabled(!editable)
            .scaleEffect(isSelected && !reduced ? 1.06 : 1)
            .rotationEffect(.degrees(isSelected && !reduced ? -3 : 0))
            .offset(y: isSelected ? -6 : 0)
            .animation(reduced ? nil : .easeOut(duration: 0.16), value: isSelected)
            // Designer A4: the Explorer card lit after `max_tries` wrong (one card) shows the
            // still hand under Reduce Motion, sized to the card; Discoverer has no `hinted`.
            .choiceHint(hint, hand: isExplorer ? .fitted : .none)
            .keyframeAnimator(initialValue: CGFloat.zero, trigger: hops[card.key, default: 0]) { view, y in
                view.offset(y: still ? 0 : y)
            } keyframes: { _ in
                KeyframeTrack {
                    CubicKeyframe(0, duration: 0.01)
                    CubicKeyframe(-22, duration: 0.16)
                    SpringKeyframe(0, duration: 0.28)
                }
            }
            .modifier(ArrangeDrag(key: card.key, enabled: editable) { dragPreview(card) })
            .accessibilityLabel(Text(verbatim: mode.spokenName(card.label)))
            .accessibilityValue(isSelected ? Text("lesson.arrange.a11y.lifted", bundle: .main) : Text(verbatim: ""))
            .accessibilityAddTraits(isSelected ? .isSelected : [])
            .accessibilityHint(hint == .strong ? ChoiceHintLook.accessibilityHint(hint) : Text(verbatim: ""))
            .modifier(PutInActions(actions: putInActions(card.key)))
            .accessibilityIdentifier("lesson.arrange.card.\(card.key)")
            .modifier(ArrangeFaceProbes(card: card, size: CGSize(width: strip ? ArrangeFit.stripCardWidth : 0, height: cardHeight),
                                        showsName: !isExplorer, landscape: false, mode: mode,
                                        identifier: "lesson.arrange.card.\(card.key)", measuresWidth: !strip))
        }
    }

    /// VoiceOver: Explorer "Put in the lit place"; Discoverer "Put in <place>" per open place.
    private func putInActions(_ card: String) -> [(label: Text, run: () -> Void)] {
        guard editable else { return [] }
        if oneAtATime {
            return litSlot == nil ? [] : [(Text("lesson.arrange.a11y.put_in_lit", bundle: .main), { onCard(card) })]
        }
        return board.slots.filter { !board.isFixed($0.key) && !state.isLocked($0.key) }.map { slot in
            (Text("lesson.arrange.a11y.put_in \(placeName(slot))", bundle: .main), { onPlace(card, slot.key) })
        }
    }

    private func dragPreview(_ card: ArrangeCard) -> some View {
        ArrangeCardFace(card: card, size: CGSize(width: 88, height: isExplorer ? 88 : 104), showsName: !isExplorer, mode: mode, fill: nil)
            .frame(width: 88, height: isExplorer ? 88 : 104)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.offsetAccent, cornerRadius: radius)
            .rotationEffect(.degrees(-3))
    }

    // MARK: Taps

    private func tapCard(_ key: String) {
        guard editable else { return }
        if oneAtATime {
            onCard(key)
            return
        }
        selected = selected == key ? nil : key
        if selected != nil { onCard(key) }
    }

    private func tapPlace(_ slot: String, filled: Bool) {
        guard editable, !oneAtATime else { return }
        if let card = selected {
            selected = nil
            onPlace(card, slot)
        } else if filled {
            onTake(slot)
        }
    }

    private func drop(_ keys: [String], on slot: String) -> Bool {
        guard editable, let key = keys.first, board.card(key) != nil else { return false }
        selected = nil
        if oneAtATime {
            guard slot == litSlot else { return false }
            onCard(key)
        } else {
            onPlace(key, slot)
        }
        return true
    }
}

/// A card's face: its picture, and (Discoverer) its name under it, one language (A2: English in
/// "Cả hai").
///
/// SK-116 S3 (designer 04/12): the name is `SortStepMetrics.cardName` (Bold 13 / 1.22), at most
/// three lines, broken at words; `minimumScaleFactor 0.85` is only slack for Dynamic Type (the
/// fixed box grows to × 1.12): at the default size a name within the rules prints whole at 1.0.
/// Portrait face (bank; `row`, `axis`, `cycle` places): padding 5, picture on top, name under
/// it, gap 3; the picture takes the height the name leaves, never under 40. Landscape face
/// (`stack` places on iPhone): a square picture at the left, side min(height − 10, 56), gap 6,
/// the name at the right, leading, centred vertically: the picture always shows whole.
struct ArrangeCardFace: View {
    let card: ArrangeCard
    let size: CGSize
    let showsName: Bool
    let mode: LanguageMode
    let fill: Color?
    var landscape = false

    nonisolated static let nameLines = 3
    nonisolated static let padding: CGFloat = 5
    nonisolated static let landscapeGap: CGFloat = 6
    nonisolated static let landscapePictureMost: CGFloat = 56
    nonisolated static let leastPicture: CGFloat = 40

    /// The landscape face's picture side.
    nonisolated static func landscapePicture(height: CGFloat) -> CGFloat {
        max(0, min(height - 2 * padding, landscapePictureMost))
    }

    /// The width the name has on a face of `size`.
    nonisolated static func nameWidth(size: CGSize, landscape: Bool) -> CGFloat {
        let inner = size.width - 2 * padding
        guard landscape else { return max(inner, 0) }
        return max(inner - landscapePicture(height: size.height) - landscapeGap, 0)
    }

    var body: some View {
        if landscape {
            let side = Self.landscapePicture(height: size.height)
            HStack(spacing: Self.landscapeGap) {
                ContentPicture(image: card.image, color: nil, size: side, box: .fillWidth)
                    .frame(width: side, height: side)
                    .clipShape(RoundedRectangle(cornerRadius: 7, style: .continuous))
                if showsName {
                    name
                        .multilineTextAlignment(.leading)
                        .frame(maxWidth: .infinity, alignment: .leading)
                }
            }
            .padding(Self.padding)
            .frame(width: size.width, height: size.height)
        } else {
            let nameRoom: CGFloat = showsName ? 34 : 0
            let picture = max(0, min(size.width, size.height - nameRoom) - 2 * Self.padding)
            // SK-101 nợ: a long name ("Light packed in a small patch") was cut at two lines. The
            // name takes up to three lines first (layout priority) and the picture gives up the
            // height, so the card keeps its size and no word is cut.
            VStack(spacing: 3) {
                ContentPicture(image: card.image, color: nil, size: picture, box: .fillWidth)
                    .frame(minHeight: min(Self.leastPicture, picture), maxHeight: picture)
                    .clipShape(RoundedRectangle(cornerRadius: 7, style: .continuous))
                if showsName {
                    name
                        .multilineTextAlignment(.center)
                        .frame(maxWidth: .infinity)
                        .layoutPriority(1)
                }
            }
            .padding(Self.padding)
            .frame(width: size.width, height: size.height)
        }
    }

    private var name: some View {
        Text(verbatim: mode.sentence(card.label))
            .typography(SortStepMetrics.cardName, fixedBox: true)
            .foregroundStyle(Tokens.Role.textPrimary)
            .lineLimit(Self.nameLines)
            .minimumScaleFactor(PlayLayout.minimumScale)
            .fixedSize(horizontal: false, vertical: true)
    }
}

/// SK-166: a bank hole (a placed card's sunken cell) is hidden from VoiceOver; under
/// `-SKPlayProbe YES` (debug builds) it is an element `lesson.arrange.hole.<key>` instead, so a UI
/// test reads its frame (the strip's cells stay inside the page).
///
/// SK-166 (tester lượt máy 11/12): the element is an invisible overlay filling the cell's layout
/// frame, not the sunken shape itself, whose accessibility frame took in its shadow (110 wide for
/// a 96 cell). The hole stays hidden; the overlay's frame is exactly the cell.
struct ArrangeHoleProbe: ViewModifier {
    let identifier: String

    func body(content: Content) -> some View {
        #if DEBUG
        if PlayProbe.isOn {
            content.accessibilityHidden(true).overlay {
                // A filled shape: its accessibility frame is its path, i.e. the whole cell (a
                // `Text` in a wide frame kept the 1 pt glyph's frame, tester lượt máy 2).
                Rectangle()
                    .fill(Tokens.Role.surfaceSunken.opacity(0.01))
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel(Text(verbatim: "probe"))
                    .accessibilityIdentifier(identifier)
                    .allowsHitTesting(false)
            }
        } else {
            content.accessibilityHidden(true)
        }
        #else
        content.accessibilityHidden(true)
        #endif
    }
}

/// SK-116 S9: the debug probes of a card face (`-SKPlayProbe YES`, debug builds only); nothing
/// in release. A face sits inside a button, whose children are not in the accessibility tree, so
/// the probes are small invisible elements beside it:
///
/// - `<id>.name`: value `whole|cut;shown=<h>;needs=<h>;width=<w>;word=fits|breaks`: the name at
///   1.0 (no shrink) in three lines against the whole name, in the face's name column; `word`
///   tells whether the longest word fits one line (else it breaks inside the word).
/// - `<id>.picture` (landscape faces): value `ok|short;side=<s>;least=<l>`, the picture's side
///   against 0.6 × (height − 10) (criterion 3: ≥ 60 % of the picture shows).
struct ArrangeFaceProbes: ViewModifier {
    let card: ArrangeCard
    let size: CGSize
    let showsName: Bool
    let landscape: Bool
    let mode: LanguageMode
    let identifier: String
    /// The face's width is its own (a grid cell): measured, not given.
    var measuresWidth = false

    func body(content: Content) -> some View {
        #if DEBUG
        if PlayProbe.isOn, showsName {
            if measuresWidth {
                content.overlay {
                    GeometryReader { proxy in
                        probes(width: ArrangeCardFace.nameWidth(size: proxy.size, landscape: landscape), height: proxy.size.height)
                    }
                }
            } else {
                content.overlay { probes(width: ArrangeCardFace.nameWidth(size: size, landscape: landscape), height: size.height) }
            }
        } else {
            content
        }
        #else
        content
        #endif
    }

    #if DEBUG
    private func probes(width: CGFloat, height: CGFloat) -> some View {
        ZStack(alignment: .topLeading) {
            ArrangeNameProbe(text: mode.sentence(card.label), width: width, identifier: "\(identifier).name")
            if landscape {
                let side = ArrangeCardFace.landscapePicture(height: height)
                let least = 0.6 * (height - 2 * ArrangeCardFace.padding)
                ProbeMarker(identifier: "\(identifier).picture",
                            value: "\(side + 0.5 >= least ? "ok" : "short");side=\(Int(side.rounded()));least=\(Int(least.rounded(.up)))")
            }
        }
        .allowsHitTesting(false)
    }
    #endif
}

#if DEBUG
/// An invisible element for a UI test: its value says what the eye cannot measure.
struct ProbeMarker: View {
    let identifier: String
    let value: String

    var body: some View {
        Text(verbatim: " ")
            .font(.system(size: 1))
            .frame(width: 1, height: 1)
            .opacity(0.01)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text(verbatim: "probe"))
            .accessibilityValue(Text(verbatim: value))
            .accessibilityIdentifier(identifier)
            .allowsHitTesting(false)
    }
}

/// SK-116 S9: a card's name measured in `width`: three lines against the whole name, at 1.0 and
/// at the shrink the face allows (`PlayLayout.minimumScale`, 0.85). The text at 0.85 in `width`
/// wraps as the text at 1.0 in `width / 0.85`, so both are measured at 1.0 (pm 05/12, tester
/// vòng 1: the sweep's criterion is `fit85`, what the child sees).
///
/// Every measuring text is `hidden()` (laid out, never drawn) inside a 1 × 1 clipped box, so
/// nothing shows on the face (tester 05/12 lỗi 4: the longest word drew over the name).
struct ArrangeNameProbe: View {
    let text: String
    let width: CGFloat
    let identifier: String
    @State private var shown: CGFloat?
    @State private var needs: CGFloat?
    @State private var needsWide: CGFloat?
    @State private var shownWide: CGFloat?
    @State private var longestWord: CGFloat?

    private static var scale: CGFloat { PlayLayout.minimumScale }

    /// The longest word, split as `content-cli validate` does (`labelWords`): at spaces and after
    /// a hyphen ("Brush-turkey" → "Brush-", "turkey"), tester 05/12 góp ý 1.
    static func longestWord(_ text: String) -> String {
        var words: [String] = []
        for spaced in text.split(whereSeparator: { $0.isWhitespace }) {
            var current = ""
            for character in spaced {
                current.append(character)
                if character == "-" || character == "\u{2010}" || character == "\u{2011}" {
                    words.append(current)
                    current = ""
                }
            }
            if !current.isEmpty { words.append(current) }
        }
        return words.max { $0.count < $1.count } ?? text
    }

    var body: some View {
        ZStack(alignment: .topLeading) {
            Group {
                measured(lines: ArrangeCardFace.nameLines, width: width) { shown = $0 }
                measured(lines: nil, width: width) { needs = $0 }
                measured(lines: ArrangeCardFace.nameLines, width: width / Self.scale) { shownWide = $0 }
                measured(lines: nil, width: width / Self.scale) { needsWide = $0 }
                Text(verbatim: Self.longestWord(text))
                    .typography(SortStepMetrics.cardName, fixedBox: true)
                    .fixedSize()
                    .onGeometryChange(for: CGFloat.self) { $0.size.width } action: { longestWord = $0 }
            }
            .hidden()
            .accessibilityHidden(true)
            if let shown, let needs, let shownWide, let needsWide {
                ProbeMarker(identifier: identifier, value: Self.value(shown: shown, needs: needs, shownWide: shownWide,
                                                                     needsWide: needsWide, word: longestWord ?? 0, width: width))
            }
        }
        .hiddenMeasures()
        .allowsHitTesting(false)
    }

    /// `whole|cut;fit85=whole|cut;shown=…;needs=…;width=…;word=fits|breaks;word85=fits|breaks`
    /// (the first token stays the 1.0 result, as SK-116 vòng 1 read it).
    static func value(shown: CGFloat, needs: CGFloat, shownWide: CGFloat, needsWide: CGFloat, word: CGFloat, width: CGFloat) -> String {
        let whole = needs <= shown + 1
        let whole85 = whole || needsWide <= shownWide + 1
        let fits = word <= width + 0.5
        let fits85 = word * scale <= width + 0.5
        return "\(whole ? "whole" : "cut");fit85=\(whole85 ? "whole" : "cut");shown=\(Int(shown.rounded()));needs=\(Int(needs.rounded(.up)))"
            + ";width=\(Int(width.rounded(.down)));word=\(fits ? "fits" : "breaks");word85=\(fits85 ? "fits" : "breaks")"
    }

    private func measured(lines: Int?, width: CGFloat, action: @escaping (CGFloat) -> Void) -> some View {
        Text(verbatim: text)
            .typography(SortStepMetrics.cardName, fixedBox: true)
            .multilineTextAlignment(.center)
            .lineLimit(lines)
            .fixedSize(horizontal: false, vertical: true)
            .frame(width: width)
            .onGeometryChange(for: CGFloat.self, of: { $0.size.height }, action: action)
    }
}

private extension View {
    /// The measuring texts draw nothing, take no room in the face and are clipped to 1 × 1.
    func hiddenMeasures() -> some View {
        frame(width: 1, height: 1, alignment: .topLeading)
            .clipped()
    }
}
#endif

/// A word on a paper tag (a tier's name, a named arrow, the axis's ends): EN Phudu and, in
/// "Cả hai", VI under it.
struct ArrangeWordTag: View {
    let text: Spoken
    let mode: LanguageMode
    let scale: CGFloat
    let big: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            let first = Self.first(big: big, scale: scale)
            let second = Self.second(scale: scale)
            Text(verbatim: mode.sentence(text))
                .typography(first)
                .foregroundStyle(Tokens.Role.textPrimary)
                .lineLimit(2)
                .minimumScaleFactor(min(1, Self.firstLeast / first.size))
            if mode == .bilingual, mode.secondSentence(text) != mode.sentence(text) {
                Text(verbatim: mode.secondSentence(text))
                    .typography(second)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .lineLimit(2)
                    .minimumScaleFactor(min(1, Self.secondLeast / second.size))
            }
        }
        .padding(.horizontal, 6)
        .padding(.vertical, 3)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
    }
}

extension ArrangeWordTag {
    /// Designer 29/11 chiều A: on a shrunk board the words never go under EN 13, VI 11.
    static let firstLeast: CGFloat = 13
    static let secondLeast: CGFloat = 11

    /// Designer §2: EN Phudu 15 (a tier) or 13 (an arrow, an end), VI 12; iPad up to × 1.3.
    static func first(big: Bool, scale: CGFloat) -> Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.display, size: max(firstLeast, (big ? 15 : 13) * min(scale, 1.3)),
                          weight: Tokens.FontWeight.displayBold, lineHeight: 1.15, letterSpacing: 0, textCase: nil)
    }

    static func second(scale: CGFloat) -> Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.text, size: max(secondLeast, 12 * min(scale, 1.3)), weight: Tokens.FontWeight.textRegular,
                          lineHeight: 1.2, letterSpacing: 0, textCase: nil)
    }
}

/// The arrows of a board as paper strips: a thick curve made into a filled shape, and a head.
struct ArrangeArrowsShape: SwiftUI.Shape {
    let geometry: ArrangeBoardGeometry

    func path(in rect: CGRect) -> Path {
        var all = Path()
        let thick = 9 * geometry.scale
        let head = CGSize(width: 18 * geometry.scale, height: 13 * geometry.scale)
        for arrow in geometry.arrows {
            guard let p = geometry.arrowPath(arrow) else { continue }
            let dx = p.end.x - p.control.x, dy = p.end.y - p.control.y
            let length = max(hypot(dx, dy), 0.001)
            let unit = CGPoint(x: dx / length, y: dy / length)
            let base = CGPoint(x: p.end.x - unit.x * head.width, y: p.end.y - unit.y * head.width)
            var line = Path()
            line.move(to: p.start)
            if arrow.curved {
                line.addQuadCurve(to: base, control: p.control)
            } else {
                line.addLine(to: base)
            }
            all.addPath(line.strokedPath(StrokeStyle(lineWidth: thick, lineCap: .round)))
            let normal = CGPoint(x: -unit.y, y: unit.x)
            var tip = Path()
            tip.move(to: p.end)
            tip.addLine(to: CGPoint(x: base.x + normal.x * head.height / 2 * 1.3, y: base.y + normal.y * head.height / 2 * 1.3))
            tip.addLine(to: CGPoint(x: base.x - normal.x * head.height / 2 * 1.3, y: base.y - normal.y * head.height / 2 * 1.3))
            tip.closeSubpath()
            all.addPath(tip)
        }
        return all
    }
}

/// The axis: a paper wedge, thin at the low end, thick at the high end.
struct ArrangeWedgeShape: SwiftUI.Shape {
    func path(in rect: CGRect) -> Path {
        var path = Path()
        path.move(to: CGPoint(x: rect.minX, y: rect.midY - 1.5))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.minY))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        path.addLine(to: CGPoint(x: rect.minX, y: rect.midY + 1.5))
        path.closeSubpath()
        return path
    }
}

/// A card that can be dragged (system drag), unless locked.
private struct ArrangeDrag<Preview: View>: ViewModifier {
    let key: String
    let enabled: Bool
    @ViewBuilder let preview: () -> Preview

    func body(content: Content) -> some View {
        if enabled {
            content.draggable(key) { preview() }
        } else {
            content
        }
    }
}

/// VoiceOver actions "Put in <place>" on a bank card.
private struct PutInActions: ViewModifier {
    let actions: [(label: Text, run: () -> Void)]

    func body(content: Content) -> some View {
        actions.reduce(AnyView(content)) { view, action in
            AnyView(view.accessibilityAction(named: action.label, action.run))
        }
    }
}
