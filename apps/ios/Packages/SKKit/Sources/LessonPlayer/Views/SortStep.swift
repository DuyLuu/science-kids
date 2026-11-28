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
struct SortStep<Header: View>: View {
    let session: LessonSession
    let sort: SortIntoGroups
    @ViewBuilder let header: Header
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech
    @Environment(\.ageGroup) private var ageGroup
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
    /// PM decision 10: the card last lifted, opened or sorted wrong.
    @State private var lastTouched: String?
    /// The lit basket bounces once each time it lights (per basket, so a basket going dark
    /// does not bounce).
    @State private var bounces: [String: Int] = [:]
    @State private var hintRowHeight: CGFloat?
    @State private var messageRowHeight: CGFloat?
    @State private var lockedShelf: PlayShelfLayout.Shelf?
    @State private var lockedRoom: CGFloat?
    @State private var dragMode: PlayDragMode?
    @State private var zoomNudgeKey: String?
    @AccessibilityFocusState private var focusedCell: String?
    @State private var gate = PlayTouchGate()
    @State private var touchOpen = true
    @State private var touchGeneration = 0
    @GestureState private var pressing = false
    @GestureState private var movedTouch = false

    private static var log: Logger { Logger(subsystem: "vn.sciencekids.app", category: "lesson") }
    private static var now: TimeInterval { ProcessInfo.processInfo.systemUptime }

    private var mode: LanguageMode { session.languageMode }
    private var showsSecond: Bool { session.isExplorer && session.showsSecondLanguage }
    private var state: SortState? { session.sortState }
    private var placed: [SortPlacement] { state?.placed ?? [] }
    private var done: Bool { state?.done == true }
    private var layout: PlayLayout { PlayLayout.of(ageGroup) }
    private var basketLook: SortBasketLook { SortBasketLook.screen(groupCount: sort.groups.count, isRegular: metrics.isRegular) }
    private var litGroup: String? { session.sortLitGroup(focus: drag?.key ?? zoomKey, lastTouched: lastTouched) }

    private var mood: ExplorerMood {
        switch state?.message {
        case .right?, .done?: .happy
        case .wrong?: .think
        default: .talk
        }
    }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: layout.rowGap) {
                header
                    .overlay(alignment: .bottomTrailing) {
                        Image(mood.imageName, bundle: .main)
                            .resizable()
                            .scaledToFit()
                            .frame(width: layout.companion, height: layout.companion)
                            .paperDropShadow(Tokens.Shadow.dropTag)
                            .frame(width: ageGroup.touchTarget, alignment: .center)
                            .accessibilityHidden(true)
                    }
                    .allowsHitTesting(touchOpen)
                    .reveal(order: 0)
                message.allowsHitTesting(touchOpen).reveal(order: 1)
                basketRow
                    .padding(.bottom, SortStepMetrics.basketsToShelf - layout.rowGap)
                    .reveal(order: 2)
                if done {
                    doneButton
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
        .onGeometryChange(for: CGFloat.self) { proxy in
            proxy.frame(in: .global).maxY - proxy.safeAreaInsets.bottom
        } action: { bottom in
            visibleBottom = bottom
        }
        .overlay {
            if let key = zoomKey, let item = sort.item(key) {
                PlayZoomSheet(
                    item: item, picked: false, isExplorer: session.isExplorer, mode: mode, showsSecond: showsSecond,
                    nudgePick: zoomNudgeKey == key, onListen: { sayName(item) }, onPick: {}, onClose: { closeZoom() },
                    choices: AnyView(zoomChoices(item)),
                    choicesHeight: SortBasketLook.mini(isRegular: metrics.isRegular).height,
                    pictureCap: metrics.isRegular ? nil : SortStepMetrics.zoomPictureCap
                )
                .transition(.opacity)
                .zIndex(1)
            }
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
            if let now, !reduced { bounces[now, default: 0] += 1 }
        }
        .onAppear(perform: startHint)
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn { PlayProbe(dragMode: dragMode, detail: dragModeDetail, hand: hint.showing.flatMap { _ in handPoint == nil ? nil : "tap" },
                                         sortLit: litGroup, sortRefused: refusedCount > 0 ? "\(refusedCount)" : nil) }
        }
        #endif
    }

    // MARK: Bubble and hint

    @ViewBuilder private var message: some View {
        if let line = hint.showing {
            PlayBubbleRow(
                text: SortAppLine.spoken(SortAppLine.hintKey(line)), mode: mode, showsSecond: showsSecond,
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

    private func lessonRow(_ text: Spoken) -> some View {
        PlayBubbleRow(text: text, mode: mode, showsSecond: showsSecond, listen: session.utterance("play.message", text), layout: layout,
                      bubbleIdentifier: "lesson.play.message")
    }

    private func hintUtterance(_ line: PlayHintState.Line) -> Utterance {
        let key = SortAppLine.hintKey(line)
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
        HStack(alignment: .top, spacing: SortBasketLook.gap) {
            ForEach(sort.groups, id: \.key) { group in
                basket(group)
            }
        }
        .frame(maxWidth: .infinity)
        .padding(.trailing, metrics.gridTrailingInset)
    }

    private func basket(_ group: SortGroup) -> some View {
        let cards = placed.filter { $0.group == group.key }.compactMap { sort.item($0.item) }
        let over = drag.map { $0.overGroup == group.key && !$0.returning && !$0.landing } ?? false
        let lit = litGroup == group.key
        let dimmed = litGroup != nil && !lit
        let name = mode.name(group.label)
        let look = basketLook
        return Button {
            guard gate.acceptsTap(.groupChip, at: Self.now) else { return }
            tapBasket(group.key, empty: cards.isEmpty)
        } label: {
            SortBasketFace(group: group, name: name, cards: cards, look: look, mouthLit: over, newCard: newCard)
                .background {
                    if over || lit {
                        SortBasketOutline(dip: look.dip)
                            .fill(Tokens.Palette.vangHoe)
                            .offset(x: PlayDragMetrics.litOffset.width, y: PlayDragMetrics.litOffset.height)
                    }
                }
                .phaseAnimator([1.0, PlayDragMetrics.nudgeScale, 1.0], trigger: bounces[group.key, default: 0]) { view, scale in
                    view.scaleEffect(scale)
                } animation: { _ in .easeInOut(duration: SortBasketLook.bounceDuration / 2) }
        }
        .buttonStyle(.paperPress)
        .frame(maxWidth: .infinity)
        .scaleEffect(over && !reduced ? PlayDragMetrics.litTrayScale : 1)
        .opacity(dimmed ? SortBasketLook.dimmedOpacity : 1)
        .animation(reduced ? nil : .easeOut(duration: PlayDragMetrics.lightUp), value: over)
        .animation(reduced ? nil : .easeOut(duration: SortBasketLook.dimDuration), value: dimmed)
        .allowsHitTesting(touchOpen)
        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { basketFrames[group.key] = $0 }
        // One element: "<name>, has <cards>" (the sample photo's `alt` is not read).
        .accessibilityRepresentation {
            Button {
                tapBasket(group.key, empty: cards.isEmpty)
            } label: {
                basketLabel(group, cards: cards)
            }
            .accessibilityIdentifier("lesson.sort.basket.\(group.key)")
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
        let look = SortBasketLook.mini(isRegular: metrics.isRegular)
        return HStack(spacing: metrics.isRegular ? SortBasketLook.miniGapRegular : SortBasketLook.miniGap) {
            ForEach(sort.groups, id: \.key) { group in
                let lit = litGroup == group.key
                let name = mode.name(group.label)
                Button {
                    sortFromZoom(item, into: group.key)
                } label: {
                    SortBasketFace(group: group, name: name, look: look)
                        .background {
                            if lit {
                                SortBasketOutline(dip: look.dip)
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
        .padding(.trailing, metrics.gridTrailingInset)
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
        guard let lockedShelf, let lockedRoom else { return "not measured" }
        let needed = lockedShelf.height(itemCount: session.sortShelfItems.count)
        return "shelf \(Int(needed)) pt, room \(Int(lockedRoom)) pt, \(lockedShelf.columns) columns"
    }

    /// A card on the shelf (neutral paper, no group colour); once in its basket, a sunken hole
    /// keeps its place (the shelf does not close up) and takes no touch.
    @ViewBuilder private func shelfCell(_ item: SortItem, cell: CGFloat) -> some View {
        let isPlaced = placed.contains { $0.item == item.key }
        let shape = RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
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
                ContentPicture(image: item.image, color: nil, size: cell - 2 * Tokens.Space.s6, box: .fillWidth)
                    .clipShape(RoundedRectangle(cornerRadius: radius, style: .continuous))
                    .padding(Tokens.Space.s6)
                    .frame(maxWidth: .infinity, minHeight: cell)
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
        if right, !reduced, drag == nil, let home = cellFrames[key], let target = basketFrames[group] {
            drag = SortDragging(key: key, home: home, location: CGPoint(x: home.midX, y: home.midY), landing: true)
            fly(to: target, then: { answer(key, to: group) })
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
                fly(to: basketFrames[target]!, then: { answer(key, to: target) })
            }
        } else {
            slideBack { answer(key, to: target) }
        }
    }

    /// Into the basket's mouth, 220 ms, then `then` (the move), then the touches settle.
    private func fly(to basket: CGRect, then: @escaping () -> Void) {
        withAnimation(.easeOut(duration: PlayDragMetrics.flyIn)) {
            drag?.location = CGPoint(x: basket.midX, y: basket.minY + basketLook.dip)
        } completion: {
            then()
            if drag?.landing == true { finishDrag() } else { settleTouches() }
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
            let shape = RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
            ContentPicture(image: item.image, color: nil, size: current.home.height - 2 * Tokens.Space.s6, box: .fillWidth)
                .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s6, style: .continuous))
                .padding(Tokens.Space.s6)
                .frame(width: current.home.width, height: current.home.height)
                .background(shape.fill(Tokens.Role.surfacePaper))
                .paperShadow(Tokens.Shadow.offsetAccent, in: shape)
                .scaleEffect(current.returning ? 1 : (over || current.landing ? PlayDragMetrics.overTrayScale : PlayDragMetrics.liftScale))
                .rotationEffect(.degrees(current.returning || current.landing ? 0 : PlayDragMetrics.liftTilt))
                .animation(reduced ? nil : .easeOut(duration: PlayDragMetrics.lightUp), value: over)
                .position(current.location)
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
}

enum SortStepMetrics {
    /// Between the row of baskets and the shelf (designer: 12; the column's gap is 10).
    static let basketsToShelf: CGFloat = 12
    /// The big view's photo on iPhone (designer: "ảnh vuông kẹp ở 300").
    static let zoomPictureCap: CGFloat = 300
}
