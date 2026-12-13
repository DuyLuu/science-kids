import AudioKit
import ContentModel
import DesignSystem
import LessonEngine
import Profiles
import SwiftUI
import os

/// Chơi · xếp vào giỏ (`sort_into_groups`, SK-071; designer 27/11, direction 1 `x71-zoom`).
///
/// Core rules (Duy 25/11): a wrong card never shows in a basket, not even for a moment; a card in
/// a basket stays there (no tap, drag or VoiceOver action takes it out); baskets have no limit;
/// every card has one basket, so sorting each card right always ends the game.
///
/// Layout (iPhone, content 353 wide): header 72 with the companion · the bubble row · the row of
/// 2–3 baskets · the shelf (`PlayShelfLayout`, as the tray's). No bottom bar; once every card is
/// in, the holes fade and the arrow to the quiz shows under the baskets.
///
/// Touches (direction 1; the engine move in brackets):
/// - a clean tap on a card opens it big (`PlayZoomSheet`, the name read), with a row of small
///   baskets in place of the Pick button; a small basket sorts the card (`drag card → basket`):
///   the sheet fades, then the card flies into its basket, or its shelf cell shows the folded
///   corner and the mascot reads the card's `feedback`;
/// - dragging a card (SK-073 rules: touch lock, clean taps, `PlayDragMode`) onto a basket sorts it
///   (`drag card → basket`); a wrong basket sends it home, then the cell folds and the feedback
///   is read; outside every basket it only slides home (`drag card → nil`: no word, no mistake);
/// - a tap on a basket says its name and the cards in it; empty, "Tap a picture first."
///   (`basket`, the engine's `pick_first`).
/// - VoiceOver: each card has "Put in <basket>" actions (`drag card → basket`).
///
/// The engine (`LessonSession.sortMove`) decides every move; this screen only shows it. One basket
/// is lit at a time (PM decision 10, `LessonSession.sortLitGroup`): the others fade to 40 %.
///
/// Direction 2 (a Pick button, then a tap on a basket) would only change `zoomChoices` and the
/// basket tap (`pick` then `basket` moves); the rest of the screen stays.
///
/// SK-079 B (designer 28–29/11, canvas `Discoverer-Play-Sort`): the same screen and engine for
/// Discoverer (every basket at once), with words: the header carries the XP chip (from the caller),
/// the mascot sits in a message row of fixed height (`DiscovererSortLayout`) with the speaker;
/// baskets 110 × 210 with their names (both languages in "Cả hai"), radius 10; the shelf always 3
/// columns (iPad 4), each card with its name in one language. Voice (B4.1 Discoverer): the start
/// and done lines read themselves, a card's name when opened big; a wrong card's `feedback` is
/// printed only, the speaker turns vàng hoè ("Nghe gợi ý") and reads it when tapped. Sizes shrink
/// to fit one screen (`DiscovererSortLayout.of`).
struct SortStep<Header: View>: View {
    let session: LessonSession
    let sort: SortIntoGroups
    @ViewBuilder let header: Header
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    @ReducedMotion private var reduced

    @State private var zoomKey: String?
    @State private var drag: SortDragging?
    @State private var cellFrames: [String: CGRect] = [:]
    @State private var basketFrames: [String: CGRect] = [:]
    @State private var visibleBottom: CGFloat?
    @State private var shelfTop: CGFloat?
    @State private var hint = PlayHintState(firstTime: false)
    @State private var hintChecked = false
    @State private var liftCount = 0
    @State private var overCount = 0
    /// The shelf cell of the card just sorted wrong shows the folded corner a moment.
    @State private var refusedKey: String?
    @State private var refusedCount = 0
    /// The disc that just went in has a lá tre ring a moment.
    @State private var newCard: String?
    @State private var newCardCount = 0
    /// SK-090 (2): cards that went in by a flight; their disc shows at once, no `pop`.
    @State private var flownIn: Set<String> = []
    /// SK-089 L6: the flight under way and the last one that landed (each lands exactly once).
    @State private var flightNumber = 0
    @State private var landedFlight = 0
    /// SK-089 G1: whether the step is on screen. A flight whose timer fires after the step went
    /// away (the lesson closed, Học opened) lands nowhere: no move is written after leaving.
    @State private var onScreen = false
    /// SK-089 G4: the cards already in the baskets when the step opened (back from Học): their
    /// discs are just there, no `pop`. `nil` until the step appears (then every card in is one).
    @State private var settledIn: Set<String>?
    /// Cards landed in each basket so far: the basket nods on each (Duy 30/11).
    @State private var landed: [String: Int] = [:]
    /// PM decision 10: the card last lifted, opened or sorted wrong.
    @State private var lastTouched: String?
    /// The lit basket bounces once each time it lights (per basket, so a basket going dark
    /// does not bounce).
    @State private var bounces: [String: Int] = [:]
    /// SK-084 (Explorer): the card dragged or open big bounces bậc 1 once when its basket lights.
    /// Test-only path (SK-084 tester 29/11 finding 8): Explorer plays `one_group_at_a_time`
    /// (`OneBasketSortStep`), so this screen is Explorer only under `-SKPlayMode all_at_once`.
    @State private var focusBounces = 0
    @State private var hintRowHeight: CGFloat?
    @State private var messageRowHeight: CGFloat?
    @State private var lockedShelf: PlayShelfLayout.Shelf?
    @State private var lockedRoom: CGFloat?
    @State private var dragMode: PlayDragMode?
    @State private var zoomNudgeKey: String?
    /// SK-079 B: the page's height for the content (Discoverer sizes fit it).
    @State private var pageHeight: CGFloat?
    @AccessibilityFocusState private var focusedCell: String?
    @State private var gate = PlayTouchGate()
    @State private var touchOpen = true
    @State private var touchGeneration = 0
    @GestureState private var pressing = false
    @GestureState private var movedTouch = false

    private static var log: Logger { Logger(subsystem: "vn.sciencekids.app", category: "lesson") }
    private static var now: TimeInterval { ProcessInfo.processInfo.systemUptime }

    private var mode: LanguageMode { session.languageMode }
    /// The Vietnamese line under the English one ("Cả hai"): the bubble and the big view; SK-079 B
    /// also Discoverer (designer §1).
    private var showsSecond: Bool { (session.isExplorer || isDiscoverer) && session.showsSecondLanguage }
    /// SK-079 tester 29/11 finding 2: the Discoverer screen for Discoverer topics only, compared
    /// as written. Scientist has no basket screen yet (no `sort_into_groups` in its `play_types`);
    /// should one come, it gets the plain screen and a debug log, not Discoverer's sizes.
    private var isDiscoverer: Bool { session.isDiscovererGroup }
    private var discoverer: DiscovererSortLayout {
        if let zones = ipadZones {
            // SK-112 C: the canvas sizes; the iPad has the room, nothing shrinks or scrolls.
            return DiscovererSortLayout(messageRow: DiscovererSortLayout.messageRowMost, basket: IPadMetrics.sortBasket(zones).height,
                                        columns: Tokens.Layout.Ipad.Grid.shelfDiscoverer.columns, cell: IPadMetrics.sortCell(zones).height, fits: true)
        }
        return DiscovererSortLayout.of(height: pageHeight, itemCount: session.sortShelfItems.count, isRegular: metrics.isRegular)
    }
    /// SK-112 C: the iPad's own layout (Discoverer; Explorer plays one basket at a time, so its
    /// all-at-once screen, a test path, keeps the paper frame).
    private var ipadZones: LayoutMetrics.IPadZones? { isDiscoverer ? metrics.ipadZones : nil }
    /// SK-112 C (designer quyết định 6): on iPad the big card has no row of small baskets; the
    /// real baskets light up and take the tap.
    private var zoomOnBaskets: Bool { ipadZones != nil && zoomKey != nil }
    private var state: SortState? { session.sortState }
    private var placed: [SortPlacement] { state?.placed ?? [] }

    /// Discs shown without a `pop`: those that flew in, and those already in when the step opened.
    private var discsWithoutPop: Set<String> {
        flownIn.union(settledIn ?? Set(placed.map(\.item)))
    }

    private func appearOnScreen() {
        onScreen = true
        if settledIn == nil { settledIn = Set(placed.map(\.item)) }
    }
    private var done: Bool { state?.done == true }
    private var layout: PlayLayout { PlayLayout.of(ageGroup) }
    private var basketLook: SortBasketLook {
        if isDiscoverer { return SortBasketLook.discoverer(height: discoverer.basket, both: showsSecond, isRegular: metrics.isRegular) }
        return SortBasketLook.screen(groupCount: sort.groups.count, isRegular: metrics.isRegular)
    }
    private var miniLook: SortBasketLook {
        isDiscoverer ? SortBasketLook.discovererMini(both: showsSecond, isRegular: metrics.isRegular) : SortBasketLook.mini(isRegular: metrics.isRegular)
    }
    private var litGroup: String? { session.sortLitGroup(focus: drag?.key ?? zoomKey, lastTouched: lastTouched) }

    private var mood: ExplorerMood {
        switch state?.message {
        case .right?, .done?: .happy
        case .wrong?: .think
        default: .talk
        }
    }

    var body: some View {
        Group {
            if let zones = ipadZones {
                ipadBody(zones)
            } else {
                phoneBody
            }
        }
        // SK-079 B: the page's height without the screen's paddings. The page is laid out in
        // the safe area already (iPhone 16: 759 = 852 − 59 − 34; the proxy still reports the
        // insets, which must not be taken off again).
        .onGeometryChange(for: CGFloat.self) { proxy in
            proxy.size.height
        } action: { height in
            let content = height - metrics.contentInsets.top - metrics.contentInsets.bottom
            if content > 0, content != pageHeight { pageHeight = content }
        }
        .onGeometryChange(for: CGFloat.self) { proxy in
            proxy.frame(in: .global).maxY - proxy.safeAreaInsets.bottom
        } action: { bottom in
            visibleBottom = bottom
        }
        .sensoryFeedback(.impact(weight: .light), trigger: liftCount)
        .sensoryFeedback(.selection, trigger: overCount)
        .onChange(of: pressing) { _, now in
            if !now, let drag, !drag.returning, !drag.landing { slideBack() }
            if !now { refreshDragMode() }
        }
        .onChange(of: movedTouch) { _, moved in
            if moved { gate.fingerMoved(at: Self.now) } else { gate.fingerUp(at: Self.now) }
        }
        .onChange(of: wantedDragMode) { refreshDragMode() }
        .onChange(of: drag == nil) { refreshDragMode() }
        .onChange(of: litGroup) { _, now in
            if let now, !reduced {
                bounces[now, default: 0] += 1
                if session.isExplorer, (drag?.key ?? zoomKey) != nil { focusBounces += 1 }
            }
        }
        .onDisappear {
            onScreen = false
            // SK-112 T3: a flight or drag cut off by leaving never lands; clear it, open touches.
            drag = nil
            settleTouches()
        }
        .onAppear {
            appearOnScreen()
            #if DEBUG
            if !session.isExplorer, !isDiscoverer {
                Self.log.debug("baskets for \(session.context.ageGroup, privacy: .public): no screen of its own, the plain one")
            }
            #endif
            startHint()
        }
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn { PlayProbe(dragMode: dragMode, detail: dragModeDetail, hand: hint.showing.flatMap { _ in handPoint == nil ? nil : "tap" },
                                         sortLit: litGroup, sortRefused: refusedCount > 0 ? "\(refusedCount)" : nil,
                                         sortFlown: flownIn.isEmpty ? nil : flownIn.sorted().joined(separator: ",")) }
        }
        #endif
    }

    private var phoneBody: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: layout.rowGap) {
                header
                    .overlay(alignment: .bottomTrailing) {
                        if !isDiscoverer {
                            Image(mood.imageName, bundle: .main)
                                .resizable()
                                .scaledToFit()
                                .frame(width: layout.companion, height: layout.companion)
                                .paperDropShadow(Tokens.Shadow.dropTag)
                                .frame(width: ageGroup.touchTarget, alignment: .center)
                                .accessibilityHidden(true)
                        }
                    }
                    .frame(minHeight: isDiscoverer ? DiscovererSortLayout.header : nil)
                    .allowsHitTesting(touchOpen)
                    .reveal(order: 0)
                message.allowsHitTesting(touchOpen).reveal(order: 1)
                basketRow
                    .padding(.top, isDiscoverer ? DiscovererSortLayout.discRoom : 0)
                    .padding(.bottom, (isDiscoverer ? DiscovererSortLayout.basketsToShelf : SortStepMetrics.basketsToShelf) - layout.rowGap)
                    .reveal(order: 2)
                if done {
                    doneButton
                } else if isDiscoverer {
                    discovererShelf.reveal(order: 3)
                } else {
                    shelf.reveal(order: 3)
                }
            }
            // The holes fade, then the arrow pops in under the baskets.
            .animation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: PlayDragMetrics.zoomOpen), value: done)
            .coordinateSpace(.named(PlayDragMetrics.space))
            .overlay(alignment: .topLeading) { floating }
            .overlay(alignment: .topLeading) { hintHand }
        }
        .scrollDisabled(drag != nil || dragMode?.disablesScroll == true)
        .overlay {
            if let key = zoomKey, let item = sort.item(key) {
                PlayZoomSheet(
                    item: item, picked: false, isExplorer: session.isExplorer, mode: mode, showsSecond: showsSecond,
                    nudgePick: zoomNudgeKey == key, pictureBounce: focusBounces, onListen: { sayName(item) }, onPick: {}, onClose: { closeZoom() },
                    choices: AnyView(zoomChoices(item)),
                    choicesHeight: miniLook.height,
                    pictureCap: metrics.isRegular ? nil : SortStepMetrics.zoomPictureCap
                )
                .transition(.opacity)
                .zIndex(1)
            }
        }
    }

    /// SK-112 C (canvas `iPad-Play-Sort-*`, note `ipad112PlaySort`). Landscape: the column `452`
    /// with the words on top and the three baskets (`136 × 215`) in the middle of the rest; the
    /// shelf (four columns of `146 × 170`) in the middle of the right zone. Portrait: the words, the
    /// baskets (`196 × 309`), the shelf (`172 × 176`). The big card floats over the shelf only.
    /// Done: the arrow to Quiz (`360`) in the shelf's place. One layout both ways.
    private func ipadBody(_ zones: LayoutMetrics.IPadZones) -> some View {
        let play = IPadPlayZones(zones: zones, base: metrics, leadWidth: Tokens.Layout.Ipad.playStageWidth)
        let landscape = zones == .landscape
        return IPadStepScreen {
            VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                header
                    .allowsHitTesting(touchOpen)
                    .reveal(order: 0)
                IPadPlayLayout(zones: play) {
                    message
                        .allowsHitTesting(touchOpen)
                        .reveal(order: 1)
                        .ipadPlay(.words, play)
                    basketRow
                        .padding(.top, DiscovererSortLayout.discRoom)
                        .frame(maxWidth: .infinity, maxHeight: landscape ? .infinity : nil)
                        .reveal(order: 2)
                        .ipadPlay(.lead, play)
                    ZStack {
                        if done {
                            doneButton
                                .frame(width: Tokens.Layout.Ipad.primaryButtonWidth)
                        } else {
                            discovererShelf.reveal(order: 3)
                        }
                        if let key = zoomKey, let item = sort.item(key) {
                            ipadZoom(item)
                                .transition(.opacity)
                                .zIndex(1)
                        }
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .ipadPlay(.content, play)
                }
                .animation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: PlayDragMetrics.zoomOpen), value: done)
                .coordinateSpace(.named(PlayDragMetrics.space))
                .overlay(alignment: .topLeading) { floating }
                .overlay(alignment: .topLeading) { hintHand }
            }
        }
    }

    /// The big card on iPad (designer quyết định 6): over a điệp veil on the shelf's zone only
    /// (a tap on it closes), the whole photo (`290`), the name and its speaker, "Tap a basket to
    /// put it in", close on the card's corner. Not a modal: VoiceOver goes on to the baskets
    /// ("Put in …"). The escape gesture closes.
    private func ipadZoom(_ item: SortItem) -> some View {
        let width = Tokens.Layout.Ipad.zoomCardWidth
        let pad = IPadMetrics.zoomPadding
        let shape = RoundedRectangle(cornerRadius: Tokens.Radius.discoverer, style: .continuous)
        return ZStack {
            Tokens.Role.bgScreen.opacity(IPadMetrics.zoomVeil)
                .contentShape(Rectangle())
                .onTapGesture { closeZoom() }
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                ContentPicture(image: item.image, color: nil, size: width, box: .whole(maxHeight: IPadMetrics.zoomPicture))
                    .frame(maxWidth: .infinity)
                    .frame(height: IPadMetrics.zoomPicture)
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel(Text(verbatim: mode.sentence(item.label)))
                    .accessibilityAddTraits(.isImage)
                HStack(alignment: .center, spacing: Tokens.Space.s10) {
                    VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                        Text(verbatim: mode.sentence(item.label))
                            .typography(Tokens.Typography.titleL)
                            .foregroundStyle(Tokens.Role.textPrimary)
                            .fixedSize(horizontal: false, vertical: true)
                        if showsSecond, mode.secondSentence(item.label) != mode.sentence(item.label) {
                            Text(verbatim: mode.secondSentence(item.label))
                                .typography(Tokens.Typography.bodyS)
                                .foregroundStyle(Tokens.Role.textSecondary)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .accessibilityHidden(true)
                    Button { sayName(item) } label: {
                        ZStack {
                            Circle().fill(Tokens.Palette.giDong).paperDropShadow(Tokens.Shadow.paper2)
                            PaperIconView(.speaker, size: ExplorerMetrics.speakerGlyph, color: Tokens.Role.textOnAccent)
                        }
                        .frame(width: ageGroup.touchTarget, height: ageGroup.touchTarget)
                    }
                    .buttonStyle(.paperPress)
                    .accessibilityLabel(Text("lesson.play.a11y.zoom_speaker"))
                    .accessibilityAddTraits(.startsMediaSession)
                    .accessibilityIdentifier("lesson.play.zoom.listen")
                }
                Text("lesson.play.zoom.tap_basket", bundle: .main)
                    .typography(Tokens.Typography.captionS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            // SK-112 T9a (canvas): the inside `zoom_card_width` (380) and 14 around it, so the
            // card is 408 and its photo 380 wide.
            .frame(width: width)
            .padding(pad)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, in: shape)
            .overlay(alignment: .topTrailing) {
                PaperIconButton(.close, accessibilityLabel: Text("lesson.play.a11y.zoom_close")) { closeZoom() }
                    .accessibilityIdentifier("lesson.play.zoom.close")
                    .offset(x: pad, y: -pad)
            }
            .contentShape(Rectangle())
            .onTapGesture {}  // a tap on the card does not close it
        }
        .accessibilityElement(children: .contain)
        .accessibilityAction(.escape) { closeZoom() }
        .accessibilityIdentifier("lesson.play.zoom")
    }

    // MARK: Bubble and hint

    @ViewBuilder private var message: some View {
        if isDiscoverer {
            discovererMessage
        } else if let line = hint.showing {
            PlayBubbleRow(
                text: SortAppLine.spoken(SortAppLine.hintKey(line, discoverer: isDiscoverer)), mode: mode, showsSecond: showsSecond,
                listen: hintUtterance(line), layout: layout, bubbleIdentifier: "lesson.play.hint"
            )
            .id("hint.\(line)")
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { hintRowHeight = $0 }
            .background(alignment: .top) {
                if let text = session.sortBubble {
                    lessonRow(text).hidden()
                        .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { messageRowHeight = $0 }
                }
            }
        } else if let text = session.sortBubble {
            lessonRow(text)
                .id(state?.message.code)
                .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { height in
                    if messageRowHeight == nil { messageRowHeight = height }
                }
        }
    }

    /// SK-079 B (designer §1): mascot 52 · bubble · speaker 56, the row's height fixed so a long
    /// line never moves the baskets. The hint (first time) shows in the same bubble.
    @ViewBuilder private var discovererMessage: some View {
        if let line = hint.showing {
            DiscovererPlayMessageRow(
                text: SortAppLine.spoken(SortAppLine.hintKey(line, discoverer: isDiscoverer)), mode: mode, showsSecond: showsSecond, listen: hintUtterance(line),
                feedback: false, feedbackCount: refusedCount, mood: mood, sways: false, height: discoverer.messageRow,
                bubbleIdentifier: "lesson.play.hint", isHint: true
            )
            .id("hint.\(line)")
        } else if let text = session.sortBubble {
            let feedback = session.sortShowsFeedback
            DiscovererPlayMessageRow(
                text: text, mode: mode, showsSecond: showsSecond, listen: session.sortBubbleUtterance(text),
                feedback: feedback, feedbackCount: refusedCount, mood: mood, sways: !done && !feedback,
                height: discoverer.messageRow, bubbleIdentifier: "lesson.play.message"
            )
        }
    }

    private func lessonRow(_ text: Spoken) -> some View {
        PlayBubbleRow(text: text, mode: mode, showsSecond: showsSecond, listen: session.utterance("play.message", text), layout: layout,
                      bubbleIdentifier: "lesson.play.message")
    }

    private func hintUtterance(_ line: PlayHintState.Line) -> Utterance {
        let key = SortAppLine.hintKey(line, discoverer: isDiscoverer)
        return session.utterance("play.hint.\(key)", SortAppLine.spoken(key))
    }

    private func startHint() {
        guard !hintChecked else { return }
        hintChecked = true
        guard !done, session.playHintFirstTime else { return }
        hint = PlayHintState(firstTime: true)
        session.markPlayHintSeen()
        let hintVoice = hintUtterance(.first)
        let opening = session.autoplayUtterance(for: .play)
        guard !hintVoice.isEmpty else { return }
        speech?.autoplay(Utterance(id: "play.hint.opening", clips: hintVoice.clips + (opening?.clips ?? [])))
    }

    /// The hint's hand taps the first card still on the shelf (it never drags: the words say
    /// "tap", SK-073 D2).
    @ViewBuilder private var hintHand: some View {
        if hint.showing != nil, let point = handPoint {
            PlayHintHand(from: point, to: point, drags: false, reduced: reduced) {
                hint.dismiss()
            }
            .id(hint.showing)
            .allowsHitTesting(false)
            .accessibilityHidden(true)
        }
    }

    private var handPoint: CGPoint? {
        guard let first = session.sortShelfItems.first(where: { item in !placed.contains { $0.item == item.key } }),
              let frame = cellFrames[first.key] else { return nil }
        return CGPoint(x: frame.midX, y: frame.midY)
    }

    // MARK: Baskets

    private var basketRow: some View {
        let size = ipadZones.map { IPadMetrics.sortBasket($0) }
        return HStack(alignment: .top, spacing: ipadZones.map { IPadMetrics.sortBasketGap($0) } ?? SortBasketLook.gap) {
            ForEach(sort.groups, id: \.key) { group in
                basket(group)
                    .frame(width: size?.width)
            }
        }
        .frame(maxWidth: .infinity)
        // SK-112 T11: no shadow room on iPad (the row stays centred).
        .padding(.trailing, ipadZones == nil ? metrics.gridTrailingInset : 0)
    }

    private func basket(_ group: SortGroup) -> some View {
        let cards = placed.filter { $0.group == group.key }.compactMap { sort.item($0.item) }
        let over = drag.map { $0.overGroup == group.key && !$0.returning && !$0.landing } ?? false
        let onZoom = zoomOnBaskets
        let lit = onZoom ? (litGroup == nil || litGroup == group.key) : litGroup == group.key
        let dimmed = litGroup != nil && litGroup != group.key
        let name = basketName(group.label)
        let look = basketLook
        return Button {
            if onZoom, let key = zoomKey, let item = sort.item(key) {
                sortFromZoom(item, into: group.key)
                return
            }
            guard gate.acceptsTap(.groupChip, at: Self.now) else { return }
            tapBasket(group.key, empty: cards.isEmpty)
        } label: {
            SortBasketFace(group: group, name: name, secondName: basketSecondName(group.label), cards: cards, look: look,
                           mouthLit: over, newCard: newCard,
                           reserved: drag.map { $0.landing && $0.overGroup == group.key && $0.launch != nil } == true,
                           flownIn: discsWithoutPop)
                .background {
                    if over || lit {
                        SortBasketOutline(dip: look.dip, corner: look.corner)
                            .fill(Tokens.Palette.vangHoe)
                            .offset(x: PlayDragMetrics.litOffset.width, y: PlayDragMetrics.litOffset.height)
                    }
                }
                .phaseAnimator([1.0, PlayDragMetrics.nudgeScale, 1.0], trigger: bounces[group.key, default: 0]) { view, scale in
                    view.scaleEffect(scale)
                } animation: { _ in .easeInOut(duration: SortBasketLook.bounceDuration / 2) }
        }
        .buttonStyle(.paperPress)
        .modifier(BasketNod(trigger: landed[group.key, default: 0], reduced: reduced))
        .frame(maxWidth: .infinity)
        .scaleEffect(over && !reduced ? PlayDragMetrics.litTrayScale : 1)
        .opacity(dimmed ? SortBasketLook.dimmedOpacity : 1)
        .animation(reduced ? nil : .easeOut(duration: PlayDragMetrics.lightUp), value: over)
        .animation(reduced ? nil : .easeOut(duration: SortBasketLook.dimDuration), value: dimmed)
        .allowsHitTesting(touchOpen)
        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { basketFrames[group.key] = $0 }
        .offset(y: onZoom && lit && !reduced ? -PlayDragMetrics.litOffset.height : 0)
        // One element: "<name>, has <cards>" (the sample photo's `alt` is not read). iPad with a
        // card open big: "Put in <name>", as the small baskets of the phone's big view (the same
        // identifier, so a test picks a basket the same way on both).
        .accessibilityRepresentation {
            if onZoom, let key = zoomKey, let item = sort.item(key) {
                Button {
                    sortFromZoom(item, into: group.key)
                } label: {
                    Text("lesson.play.a11y.sort_into \(spokenLabel(group.label))", bundle: .main)
                }
                .accessibilityIdentifier("lesson.play.zoom.sort.\(group.key)")
            } else {
                Button {
                    tapBasket(group.key, empty: cards.isEmpty)
                } label: {
                    basketLabel(group, cards: cards)
                }
                .accessibilityIdentifier("lesson.sort.basket.\(group.key)")
            }
        }
    }

    /// A basket tapped with no card in hand: its name and its cards; empty, "Tap a picture
    /// first." too (printed in the bubble by the engine's `pick_first`).
    private func tapBasket(_ key: String, empty: Bool) {
        hint.dismiss()
        if let utterance = session.tapSortBasket(key) { speech?.play(utterance) }
        if empty, let bubble = session.sortBubble {
            AccessibilityNotification.Announcement(mode.sentence(bubble)).post()
        }
    }

    /// The name printed on a basket: Explorer the name language (`mode.name`); SK-079 B Discoverer
    /// the sentence language (English in "Cả hai" and English, Vietnamese in Tiếng Việt), with
    /// the Vietnamese name under it in "Cả hai" (`basketSecondName`).
    private func basketName(_ label: Spoken) -> String {
        isDiscoverer ? mode.sentence(label) : mode.name(label)
    }

    private func basketSecondName(_ label: Spoken) -> String? {
        guard isDiscoverer, showsSecond else { return nil }
        let second = mode.secondSentence(label)
        return second == mode.sentence(label) ? nil : second
    }

    /// SK-071 tester đợt 2: the frame in the device language, every name as `spokenLabel` (the
    /// tray's rule), so a basket never reads "Biết đi, has con mèo".
    private func basketLabel(_ group: SortGroup, cards: [SortItem]) -> Text {
        let name = spokenLabel(group.label)
        if cards.isEmpty { return Text("lesson.play.a11y.basket_empty \(name)", bundle: .main) }
        let names = cards.map { spokenLabel($0.label) }.joined(separator: "; ")
        return Text("lesson.play.a11y.basket_with \(name) \(names)", bundle: .main)
    }

    /// The small baskets of the big view (direction 1): the same faces, no cards, one press.
    private func zoomChoices(_ item: SortItem) -> some View {
        let look = miniLook
        return HStack(spacing: metrics.isRegular ? SortBasketLook.miniGapRegular : SortBasketLook.miniGap) {
            ForEach(sort.groups, id: \.key) { group in
                let lit = litGroup == group.key
                let name = basketName(group.label)
                Button {
                    sortFromZoom(item, into: group.key)
                } label: {
                    SortBasketFace(group: group, name: name, secondName: basketSecondName(group.label), look: look)
                        .background {
                            if lit {
                                SortBasketOutline(dip: look.dip, corner: look.corner)
                                    .fill(Tokens.Palette.vangHoe)
                                    .offset(x: PlayDragMetrics.litOffset.width, y: PlayDragMetrics.litOffset.height)
                            }
                        }
                }
                .buttonStyle(.paperPress)
                .frame(maxWidth: .infinity)
                .opacity(litGroup != nil && !lit ? SortBasketLook.dimmedOpacity : 1)
                .accessibilityRepresentation {
                    Button {
                        sortFromZoom(item, into: group.key)
                    } label: {
                        Text("lesson.play.a11y.sort_into \(spokenLabel(group.label))", bundle: .main)
                    }
                    .accessibilityIdentifier("lesson.play.zoom.sort.\(group.key)")
                }
                .accessibilitySortPriority(PlayZoomMetrics.focusPick)
            }
        }
    }

    // MARK: Done

    private var doneButton: some View {
        ExplorerNextButton(label: "lesson.explorer.play.next") {
            guard gate.accepts(.quizArrow, at: Self.now) else { return }
            session.advance()
        }
        .frame(maxWidth: .infinity)
        .frame(height: layout.arrow.height)
        // The phone's grid inset only: on iPad the caller sets the width (360, SK-112 T6).
        .padding(.trailing, metrics.ipadZones == nil ? metrics.gridTrailingInset : 0)
        .allowsHitTesting(touchOpen)
        .accessibilityIdentifier("lesson.play.done")
        .transition(reduced ? .identity : .scale.combined(with: .opacity))
    }

    // MARK: Shelf

    private var shelf: some View {
        let layout = lockedShelf ?? PlayShelfLayout.shelf(itemCount: session.sortShelfItems.count, isRegular: metrics.isRegular, room: shelfRoom)
        let columns = Array(repeating: GridItem(.flexible(), spacing: PlayShelfLayout.gap), count: layout.columns)
        return LazyVGrid(columns: columns, spacing: PlayShelfLayout.gap) {
            ForEach(Array(session.sortShelfItems.enumerated()), id: \.element.key) { index, item in
                shelfCell(item, cell: layout.cell)
                    .reveal(order: index, step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .onGeometryChange(for: CGFloat.self) { $0.frame(in: .global).minY } action: { top in
            if shelfTop == nil { shelfTop = top }
        }
        .onChange(of: shelfRoom) { _, room in
            guard lockedShelf == nil, let room else { return }
            lockedShelf = PlayShelfLayout.shelf(itemCount: session.sortShelfItems.count, isRegular: metrics.isRegular, room: room)
            lockedRoom = room
            refreshDragMode()
        }
        .padding(.trailing, metrics.gridTrailingInset)
        .padding(.bottom, metrics.gridTrailingInset)
        .transition(.opacity.animation(reduced ? nil : .easeOut(duration: SortBasketLook.holesFade)))
    }

    private var shelfRoom: CGFloat? {
        guard let visibleBottom, let shelfTop else { return nil }
        var hintExtra: CGFloat = 0
        if hint.showing != nil {
            guard let hintRowHeight, let messageRowHeight else { return nil }
            hintExtra = hintRowHeight - messageRowHeight
        }
        return visibleBottom - shelfTop + hintExtra - layout.bottomMargin
    }

    private var wantedDragMode: PlayDragMode? {
        if isDiscoverer {
            // SK-079 B: the sizes fit the page (no scroll) or the page scrolls; the message row's
            // height is fixed, so the hint never changes it.
            guard pageHeight != nil else { return nil }
            // SK-019 vòng 2: at large text the message row grows, so the page may scroll.
            return discoverer.fits && !DiscovererPlayMessageRow.grows(dynamicTypeSize) ? .immediate : .hold
        }
        guard let lockedShelf, let lockedRoom else { return nil }
        var hintExtra: CGFloat? = 0
        if hint.showing != nil {
            hintExtra = hintRowHeight.flatMap { hint in messageRowHeight.map { hint - $0 } }
        }
        return PlayDragMode.of(shelf: lockedShelf, itemCount: session.sortShelfItems.count, room: lockedRoom, hintExtra: hintExtra)
    }

    private func refreshDragMode() {
        guard drag == nil, !pressing else { return }
        let wanted = wantedDragMode
        guard wanted != dragMode, let wanted else { return }
        dragMode = wanted
        Self.log.notice("sort drag mode \(wanted.name, privacy: .public): \(dragModeDetail, privacy: .public)")
    }

    private var dragModeDetail: String {
        if isDiscoverer {
            guard let pageHeight else { return "not measured" }
            let layout = discoverer
            return "column \(Int(layout.height(itemCount: session.sortShelfItems.count))) pt, page \(Int(pageHeight)) pt, \(layout.columns) columns of \(Int(layout.cell))"
        }
        guard let lockedShelf, let lockedRoom else { return "not measured" }
        let needed = lockedShelf.height(itemCount: session.sortShelfItems.count)
        return "shelf \(Int(needed)) pt, room \(Int(lockedRoom)) pt, \(lockedShelf.columns) columns"
    }

    /// A card on the shelf (neutral paper, no group colour); once in its basket, a sunken hole
    /// keeps its place (the shelf does not close up) and takes no touch.
    @ViewBuilder private func shelfCell(_ item: SortItem, cell: CGFloat) -> some View {
        let isPlaced = placed.contains { $0.item == item.key }
        let shape = RoundedRectangle(cornerRadius: ageGroup.radius, style: .continuous)
        if isPlaced {
            shape.fill(Tokens.Role.surfaceSunken)
                .paperShadow(Tokens.Shadow.sunken, in: shape)
                .frame(maxWidth: .infinity, minHeight: cell, maxHeight: cell)
                .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { cellFrames[item.key] = $0 }
                .accessibilityHidden(true)
        } else {
            let lifted = drag?.key == item.key
            let radius = Tokens.Radius.explorer - Tokens.Space.s6
            Button {
                guard gate.acceptsTap(.shelfCell, at: Self.now) else { return }
                openZoom(item)
            } label: {
                if isDiscoverer {
                    discovererCardFace(item, cell: cell)
                } else {
                    ContentPicture(image: item.image, color: nil, size: cell - 2 * Tokens.Space.s6, box: .fillWidth)
                        .clipShape(RoundedRectangle(cornerRadius: radius, style: .continuous))
                        .padding(Tokens.Space.s6)
                        .frame(maxWidth: .infinity, minHeight: cell)
                }
            }
            .buttonStyle(PaperChoiceStyle(state: refusedKey == item.key ? .wrong : .idle))
            .opacity(lifted ? 0 : 1)
            .background {
                if lifted {
                    shape.fill(Tokens.Role.surfaceSunken).paperShadow(Tokens.Shadow.sunken, in: shape)
                }
            }
            .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { cellFrames[item.key] = $0 }
            .accessibilityFocused($focusedCell, equals: item.key)
            .simultaneousGesture(liftGesture(item.key), including: drag == nil || drag?.key == item.key ? .all : .subviews)
            // SK-054: the card's name only, never its basket.
            .accessibilityLabel(Text(verbatim: spokenLabel(item.label)))
            .accessibilityHint(Text("lesson.play.a11y.shelf_hint"))
            .accessibilityActions {
                ForEach(sort.groups, id: \.key) { group in
                    Button {
                        answer(item.key, to: group.key)
                    } label: {
                        Text("lesson.play.a11y.sort_into \(spokenLabel(group.label))", bundle: .main)
                    }
                }
            }
            .accessibilityIdentifier("lesson.shelf.\(item.key)")
        }
    }

    // MARK: Shelf (Discoverer, SK-079 B)

    /// Always 3 columns (iPad 4), cells from `DiscovererSortLayout`; a card shows its name.
    private var discovererShelf: some View {
        let layout = discoverer
        // iPad (SK-112 C): fixed cells `146` / `172` wide, gap 16, the grid as wide as its columns.
        let ipadGap = Tokens.Layout.Ipad.Grid.shelfDiscoverer.columnGap
        let gap = ipadZones == nil ? DiscovererSortLayout.gap : ipadGap
        let item = ipadZones.map { GridItem(.fixed(IPadMetrics.sortCell($0).width), spacing: ipadGap) } ?? GridItem(.flexible(), spacing: gap)
        let columns = Array(repeating: item, count: layout.columns)
        return LazyVGrid(columns: columns, spacing: gap) {
            ForEach(Array(session.sortShelfItems.enumerated()), id: \.element.key) { index, item in
                shelfCell(item, cell: layout.cell)
                    .reveal(order: index, step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .fixedSize(horizontal: ipadZones != nil, vertical: false)
        // SK-112 T11: the fixed iPad grid stays centred (the inset is the phone's shadow room).
        .padding(.trailing, ipadZones == nil ? metrics.gridTrailingInset : 0)
        .padding(.bottom, ipadZones == nil ? metrics.gridTrailingInset : 0)
        .transition(.opacity.animation(reduced ? nil : .easeOut(duration: SortBasketLook.holesFade)))
    }

    /// The card's name on the shelf (designer §3): one language, English in "Cả hai" (the A2
    /// rule); the Vietnamese name is in the big view and the voice.
    private func cardName(_ label: Spoken) -> String {
        mode.sentence(label)
    }

    /// A Discoverer card: the picture (rounded 7), its name under it (13 bold, two lines).
    private func discovererCardFace(_ item: SortItem, cell: CGFloat) -> some View {
        let picture = max(0, cell - DiscovererSortLayout.cellTextAndPadding)
        return VStack(spacing: SortStepMetrics.cardNameGap) {
            ContentPicture(image: item.image, color: nil, size: picture, box: .fillWidth)
                .frame(height: picture)
                .clipShape(RoundedRectangle(cornerRadius: SortStepMetrics.cardPictureRadius, style: .continuous))
            Text(verbatim: cardName(item.label))
                .typography(SortStepMetrics.cardName, fixedBox: true)
                .foregroundStyle(Tokens.Role.textPrimary)
                .multilineTextAlignment(.center)
                .lineLimit(2)
                .minimumScaleFactor(PlayLayout.minimumScale)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
        }
        .padding(SortStepMetrics.cardPadding)
        .frame(maxWidth: .infinity, minHeight: cell, maxHeight: cell)
    }

    private func spokenLabel(_ label: Spoken) -> String {
        mode.spokenName(label)
    }

    // MARK: Zoom

    private func openZoom(_ item: SortItem) {
        hint.dismiss()
        lastTouched = item.key
        // The first big view of the attempt with no card sorted nudges the small baskets once.
        if !session.playPickNudged, placed.isEmpty {
            session.playPickNudged = true
            zoomNudgeKey = reduced ? nil : item.key
        }
        withAnimation(.easeInOut(duration: reduced ? PlayDragMetrics.zoomReduced : PlayDragMetrics.zoomOpen)) {
            zoomKey = item.key
        }
        sayName(item)
    }

    private func sayName(_ item: SortItem) {
        speech?.play(session.utterance("play.name.\(item.key)", item.label))
    }

    private func closeZoom(afterSort: Bool = false) {
        speech?.stop()
        let opened = zoomKey
        withAnimation(.easeInOut(duration: reduced ? PlayDragMetrics.zoomReduced : PlayDragMetrics.zoomClose)) {
            zoomKey = nil
        }
        zoomNudgeKey = nil
        if !afterSort { hint.zoomClosed() }
        if let opened, !afterSort {
            Task { @MainActor in
                try? await Task.sleep(for: .milliseconds(300))
                focusedCell = opened
            }
        }
        if !afterSort, hint.showing == .again {
            speech?.play(hintUtterance(.again))
        }
    }

    /// A small basket of the big view: the sheet fades out first, then the screen answers (right:
    /// the card flies from its shelf cell into the basket; wrong: the cell folds, the feedback).
    private func sortFromZoom(_ item: SortItem, into group: String) {
        guard zoomKey == item.key, gate.accepts(.zoomPick, at: Self.now) else { return }
        let preview = session.sortPreview(.drag(item.key, to: group))
        hint.dismiss()
        closeZoom(afterSort: true)
        guard let preview else { return }
        lockTouches()
        let right = Self.isRight(preview.message)
        if reduced {
            answerZoomSort(item.key, into: group, right: right)
        } else {
            Task { @MainActor in
                try? await Task.sleep(for: .seconds(PlayDragMetrics.zoomClose))
                answerZoomSort(item.key, into: group, right: right)
            }
        }
    }

    private func answerZoomSort(_ key: String, into group: String, right: Bool) {
        if right, !reduced, drag == nil, let home = cellFrames[key], basketFrames[group] != nil {
            let start = CGPoint(x: home.midX, y: home.midY)
            drag = SortDragging(key: key, home: home, location: start, overGroup: group, landing: true)
            fly(into: group, from: start, scale: 1, tilt: 0, duration: PlayDragMetrics.flight(isRegular: metrics.isRegular), then: { answer(key, to: group) })
        } else {
            // Wrong: the card never left the shelf, so nothing slides; the cell folds.
            answer(key, to: group)
            settleTouches()
        }
    }

    // MARK: Moves

    private static func isRight(_ message: SortMessage) -> Bool {
        switch message {
        case .right, .done: true
        default: false
        }
    }

    /// One move through the engine, then what the screen says and shows.
    private func answer(_ key: String, to group: String?) {
        let move = SortAction.drag(key, to: group)
        guard let state = session.sortMove(move) else { return }
        lastTouched = key
        switch state.message {
        case .right, .done:
            hint.didPick()
            if let group { landed[group, default: 0] += 1 }
            showNewCard(key)
        case .wrong:
            hint.dismiss()
            showRefused(key)
        default:
            break
        }
        if let utterance = session.sortMoveUtterance(state, move: move) { speech?.play(utterance) }
        announce(state)
    }

    private func announce(_ state: SortState) {
        let text: String?
        switch state.message {
        case .right(let group): text = sort.group(group).map { spokenLabel($0.label) }
        case .wrong, .done: text = session.sortBubble.map { mode.sentence($0) }
        default: text = nil
        }
        if let text { AccessibilityNotification.Announcement(text).post() }
    }

    private func showRefused(_ key: String) {
        refusedKey = key
        refusedCount += 1
        let count = refusedCount
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayDragMetrics.refusedFlash))
            if refusedCount == count { refusedKey = nil }
        }
    }

    private func showNewCard(_ key: String) {
        newCard = key
        newCardCount += 1
        let count = newCardCount
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(SortBasketLook.newRing))
            if newCardCount == count { newCard = nil }
        }
    }

    // MARK: Touch lock (SK-073 A)

    private func lockTouches() {
        gate.lifted()
        touchGeneration += 1
        touchOpen = false
    }

    private func settleTouches() {
        gate.settled(at: Self.now)
        let generation = touchGeneration
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayTouchGate.lockAfterSettle))
            if touchGeneration == generation { touchOpen = true }
        }
    }

    private func finishDrag() {
        drag = nil
        settleTouches()
    }

    // MARK: Drag (SK-073 B)

    private func liftGesture(_ key: String) -> some Gesture {
        let mode = dragMode ?? .hold
        let space = CoordinateSpace.named(PlayDragMetrics.space)
        let hold = LongPressGesture(minimumDuration: mode.holdDuration, maximumDistance: mode.holdSlop)
            .sequenced(before: DragGesture(minimumDistance: 0, coordinateSpace: space))
        let move = DragGesture(minimumDistance: PlayDragMetrics.dragStart, coordinateSpace: space)
        return SimultaneousGesture(hold, move)
            .updating($pressing) { value, active, _ in
                if case .second(true, _)? = value.first { active = true }
                if mode.liftsOnMove, value.second != nil { active = true }
            }
            .updating($movedTouch) { value, moved, _ in
                if value.second != nil { moved = true }
            }
            .onChanged { value in
                if value.second != nil, gate.needsMoveRefresh(at: Self.now) { gate.fingerMoved(at: Self.now) }
                if case .second(true, let held)? = value.first {
                    lift(key, to: held?.location ?? (mode.liftsOnMove ? value.second?.location : nil))
                } else if mode.liftsOnMove, let moved = value.second {
                    lift(key, to: moved.location)
                }
            }
            .onEnded { value in
                gate.fingerUp(at: Self.now)
                guard drag?.key == key else { return }
                var location: CGPoint?
                if case .second(true, let held?)? = value.first { location = held.location }
                if location == nil, mode.liftsOnMove { location = value.second?.location }
                if let location {
                    drop(at: location)
                } else {
                    slideBack()
                }
            }
    }

    private var basketFrameList: [(key: String, frame: CGRect)] {
        sort.groups.compactMap { group in basketFrames[group.key].map { (key: group.key, frame: $0) } }
    }

    private func lift(_ key: String, to point: CGPoint?) {
        if var current = drag, current.key == key, !current.returning, !current.landing {
            guard let point else { return }
            current.location = point
            let over = SortDropTarget.group(at: point, frames: basketFrameList)
            if over != current.overGroup, over != nil { overCount += 1 }
            current.overGroup = over
            drag = current
            return
        }
        guard drag == nil, let home = cellFrames[key] else { return }
        hint.dismiss()
        lastTouched = key
        lockTouches()
        liftCount += 1
        drag = SortDragging(key: key, home: home, location: point ?? CGPoint(x: home.midX, y: home.midY))
    }

    /// On the right basket: the card flies into its mouth, then goes in. On a wrong basket: home,
    /// then the cell folds and the feedback is read (the card never shows in that basket). Outside
    /// every basket: home, nothing said, not a mistake.
    private func drop(at point: CGPoint) {
        guard let current = drag, !current.returning, !current.landing else { return }
        gate.dropped(at: Self.now, reduceMotion: reduced)
        let key = current.key
        guard let target = SortDropTarget.group(at: point, frames: basketFrameList) else {
            answer(key, to: nil)
            slideBack()
            return
        }
        guard let preview = session.sortPreview(.drag(key, to: target)) else {
            slideBack()
            return
        }
        if Self.isRight(preview.message) {
            if reduced || basketFrames[target] == nil {
                answer(key, to: target)
                finishDrag()
            } else {
                var landing = current
                landing.landing = true
                landing.overGroup = target
                drag = landing
                fly(into: target, from: current.location, scale: PlayDragMetrics.overTrayScale, tilt: PlayDragMetrics.liftTilt,
                    duration: PlayDragMetrics.flightFromDrop, then: { answer(key, to: target) })
            }
        } else {
            slideBack { answer(key, to: target) }
        }
    }

    /// Duy 30/11: one arc from `start` into the slot of the basket's next disc (ease-in-out),
    /// shrinking to the disc's size, then `then` (the move), then the touches settle. The card is
    /// drawn at its start for one frame before it moves, so the arc starts where the card is.
    private func fly(into group: String, from start: CGPoint, scale: CGFloat, tilt: Double, duration: Double,
                     then: @escaping () -> Void) {
        guard let basket = basketFrames[group], var current = drag else {
            then()
            finishDrag()
            return
        }
        let look = basketLook
        let count = placed.filter { $0.group == group }.count
        let slot = SortBasketFace.discCenter(index: count, count: count + 1, width: basket.width, look: look)
        current.location = CGPoint(x: basket.minX + slot.x, y: basket.minY + slot.y)
        current.launch = start
        current.launchScale = scale
        current.launchTilt = tilt
        current.landScale = min(1, look.disc / max(current.home.width, 1))
        current.progress = 0
        let key = current.key
        flightNumber += 1
        let flight = flightNumber
        // SK-089 L6: the card lands once, by the clock's last frame (Duy 07/12: `FlightClock`,
        // run by the drawn frames, no `withAnimation` 16 ms after the card appeared) or, if no
        // frame is drawn, by a timer after the flight's end.
        let land = {
            guard onScreen, landedFlight < flight else { return }
            landedFlight = flight
            flownIn.insert(key)
            then()
            if drag?.landing == true { finishDrag() } else { settleTouches() }
        }
        current.clock = FlightClock(duration: duration, onFinish: land)
        drag = current
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayDragMetrics.flightFallback(duration: duration)))
            land()
        }
    }

    /// Back to its cell (280 ms); `then` runs once it is home. Reduce Motion: home at once.
    private func slideBack(then: (() -> Void)? = nil) {
        guard var current = drag else { then?(); return }
        guard !reduced else {
            finishDrag()
            then?()
            return
        }
        current.returning = true
        current.overGroup = nil
        drag = current
        withAnimation(.timingCurve(0.2, 0.8, 0.2, 1, duration: PlayDragMetrics.slideBack)) {
            drag?.location = CGPoint(x: current.home.midX, y: current.home.midY)
        } completion: {
            if drag?.returning == true { finishDrag() } else { settleTouches() }
            then?()
        }
    }

    @ViewBuilder private var floating: some View {
        if let current = drag, let item = sort.item(current.key) {
            let over = current.overGroup != nil && !current.returning
            let heldScale = current.returning ? 1 : (over ? PlayDragMetrics.overTrayScale : PlayDragMetrics.liftScale)
            let heldTilt = current.returning ? 0 : PlayDragMetrics.liftTilt
            let shape = RoundedRectangle(cornerRadius: ageGroup.radius, style: .continuous)
            // Duy 07/12: flying, the progress comes from the card's `FlightClock`, frame by frame.
            FlightFrames(clock: current.clock, still: current.progress) { progress in
                Group {
                    if isDiscoverer {
                        discovererCardFace(item, cell: current.home.height)
                    } else {
                        ContentPicture(image: item.image, color: nil, size: current.home.height - 2 * Tokens.Space.s6, box: .fillWidth)
                            .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s6, style: .continuous))
                            .padding(Tokens.Space.s6)
                    }
                }
                .frame(width: current.home.width, height: current.home.height)
                .background(shape.fill(Tokens.Role.surfacePaper))
                .paperShadow(Tokens.Shadow.offsetAccent, in: shape)
                .choiceHintBounce(.soft, trigger: focusBounces)
                // Held or sliding home: at `location` (progress 0, from = to). Flying in: along
                // the arc (`FlightPath`). One modifier for both, so the card keeps its identity.
                .modifier(FlightPath(progress: progress, from: current.launch ?? current.location, to: current.location,
                                     fromScale: current.launch == nil ? heldScale : current.launchScale,
                                     toScale: current.launch == nil ? heldScale : current.landScale,
                                     fromTilt: current.launch == nil ? heldTilt : current.launchTilt))
                .position(current.location)
                .animation(reduced ? nil : .easeOut(duration: PlayDragMetrics.lightUp), value: over)
            }
            .allowsHitTesting(false)
            .accessibilityHidden(true)
        }
    }
}

/// A card being dragged (or flying into its basket).
struct SortDragging: Equatable {
    let key: String
    let home: CGRect
    var location: CGPoint
    var overGroup: String?
    var returning = false
    var landing = false
    /// Flying into a basket (Duy 30/11): where it set off, its scale and tilt there, its scale on
    /// landing (the disc's size), how far along the arc (0 → 1, animated). `location` is then
    /// the landing point. `nil` while held or sliding home.
    var launch: CGPoint?
    var launchScale: CGFloat = 1
    var launchTilt: Double = 0
    var landScale: CGFloat = 1
    var progress: CGFloat = 0
    /// Duy 07/12: the flight's clock (set while flying in): the arc's progress, frame by frame.
    var clock: FlightClock?
}

enum SortStepMetrics {
    /// Between the row of baskets and the shelf (designer: 12; the column's gap is 10).
    static let basketsToShelf: CGFloat = 12
    /// The big view's photo on iPhone (designer: "ảnh vuông kẹp ở 300").
    static let zoomPictureCap: CGFloat = 300
    /// SK-079 B (designer §3): a Discoverer card, padding 5, picture radius 7, gap 4, name 13/1.22
    /// bold.
    static let cardPadding: CGFloat = 5
    static let cardPictureRadius: CGFloat = 7
    static let cardNameGap: CGFloat = 4
    static let cardName = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 13, weight: Tokens.FontWeight.textBold, lineHeight: 1.22, letterSpacing: 0, textCase: nil
    )
}
