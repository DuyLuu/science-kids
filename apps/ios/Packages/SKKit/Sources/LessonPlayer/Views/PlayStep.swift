import AudioKit
import ContentModel
import DesignSystem
import LessonEngine
import Profiles
import SwiftUI
import os

/// Chơi (canvas Discoverer 10): the `build_tray` block (a meal tray in *Ăn uống lành mạnh*,
/// places with water in *Bề mặt Trái Đất*…). The engine (`buildTray`) decides the tray, the `full`
/// and `refused` flags and the message (Duy, 29/10: missing groups in `groups` order; SK-072:
/// `balanced` > refused `has_limited` > `full` > `has_limited` > `start` > `missing`); this screen
/// only shows them. The Discoverer group chips follow `groups` too. "Xong rồi! Làm quiz" appears once the tray succeeds. The
/// interface words stay generic (SK-031: no "mâm", "món"); what the picks are comes from the content.
/// The shelf is neutral (SK-031): no group colour, no content order before the pick.
///
/// SK-059 (Duy 19/11, design `x59-*` / `d59-*`), Explorer and Discoverer:
/// - A tap on a shelf picture opens it big (`PlayZoomSheet`): the whole photo, its name, a
///   speaker, a close button; the tray does not change. An item already picked opens too.
/// - A long press (SK-073: 0.2 s; or a 12 pt move when the page fits) lifts the picture; dropped on the tray it is picked
///   (`LessonSession.addToTray`, the old tap's engine call); dropped anywhere else, or on a full
///   tray (message `full`), it slides back. A picked item does not lift from the shelf.
/// - A tap on a picked item in the tray takes it off (as before); dragging it out does too.
/// - The drag stays in the app (a SwiftUI gesture, not a system drag): Split View gets nothing.
/// - VoiceOver: double tap = see it big; actions "Pick it" / "Remove it".
/// - First time per child on this device: the mascot's hint and the hand; again once after three
///   big views with no pick (`PlayHintState`).
///
/// SK-072 (Duy 25/11):
/// - An item of a `limit` group never goes on the tray (engine `refused`): dropped on the tray it
///   bounces straight home (it never flies into a place), never gets the check, its shelf cell
///   shows the wrong feedback for a moment, and the voice says `messages.has_limited` (the answer
///   to that item, even when the tray's own message stays `balanced`). Reduce Motion: it is back
///   at its place at once, only the wrong feedback shows. The picks no longer bob for it (only
///   for `full`, Discoverer).
/// - Explorer (`fill_no_limit`): no group chips; the tray's places are the counter.
/// - The big view only fades in and out (veil and sheet together), no growing from the cell.
///
/// SK-073 (Duy 27/11: dragging opened the big view by mistake; the big view should have a button):
/// - Touch lock (`PlayTouchGate`): from the lift until 0.3 s after the picture is still again,
///   every other button of the screen ignores touches (shelf, picks, chips, speaker, arrow,
///   header). Only a clean tap (no lift, the finger moved < 12 pt) opens the big view.
/// - Two ways to drag (`PlayDragMode`), chosen once from the measured layout: the page fits the
///   screen → no scrolling, a 12 pt move lifts at once (or a still 0.2 s hold); the page scrolls →
///   hold 0.2 s (20 pt slop), then drag, and a swipe scrolls.
/// - The big view's Pick button (`PlayZoomSheet.onPick`) takes the engine's road of a drop and of
///   VoiceOver "Pick it" (`addOutcome` / `addToTray`): the sheet fades out, then the picture flies
///   into the next place (added), the cell shows wrong and the voice `has_limited` (refused), or
///   the voice says `full`. The first big view of an attempt, tray empty, nudges the button once.
struct PlayStep<Header: View>: View {
    let session: LessonSession
    let tray: BuildTray
    @ViewBuilder let header: Header
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech
    @Environment(\.ageGroup) private var ageGroup
    @ReducedMotion private var reduced

    @State private var zoomKey: String?
    @State private var drag: PlayDragging?
    @State private var frames: [String: CGRect] = [:]
    @State private var trayFrame: CGRect = .zero
    @State private var visibleBottom: CGFloat?
    @State private var shelfTop: CGFloat?
    @State private var hint = PlayHintState(firstTime: false)
    @State private var hintChecked = false
    @State private var liftCount = 0
    @State private var overTrayCount = 0
    @State private var nudge = 0
    /// SK-072: the shelf cell of the `limit` item just refused shows the wrong feedback a moment.
    @State private var refusedKey: String?
    @State private var refusedCount = 0
    /// (1) The bubble's height with the hint and with the lesson's own message (measured hidden
    /// under the hint), so the shelf is laid out for the message, not the hint.
    @State private var hintRowHeight: CGFloat?
    @State private var messageRowHeight: CGFloat?
    /// The shelf's grid, decided once per screen (no jump when the message changes).
    @State private var lockedShelf: PlayShelfLayout.Shelf?
    /// (2) VoiceOver goes back to the cell the big view was opened from.
    @AccessibilityFocusState private var focusedCell: String?
    /// SK-073: the touch lock and the clean-tap rule; `touchOpen` mirrors it for hit testing.
    @State private var gate = PlayTouchGate()
    @State private var touchOpen = true
    @State private var touchGeneration = 0
    /// SK-073 B: the room the shelf's grid was decided for (the lesson's message in the bubble).
    @State private var lockedRoom: CGFloat?
    /// SK-073 B, T4: how pictures are dragged now. From the locked grid and room, and while a hint
    /// makes the bubble taller, from that too (`wantedDragMode`); it changes only between touches.
    @State private var dragMode: PlayDragMode?
    /// SK-073 C6: the Pick button nudges once per attempt (`session.playPickNudged`), on the
    /// first big view with the tray empty.
    @State private var pickNudgeKey: String?
    @GestureState private var pressing = false
    /// A finger on a picture moved 12 pt or more (`PlayTouchGate.fingerMoved`).
    @GestureState private var movedTouch = false

    private static var log: Logger { Logger(subsystem: "vn.sciencekids.app", category: "lesson") }

    private var mode: LanguageMode { session.languageMode }
    /// Discoverer A2: "Cả hai" prints English only.
    private var showsSecond: Bool { session.isExplorer && session.showsSecondLanguage }
    private var state: TrayState? { session.trayState }
    private var picked: [String] { state?.tray ?? [] }
    private var isFull: Bool { picked.count >= tray.capacity }
    /// Round 2 (designer 19/11): the compact layout above the shelf.
    private var layout: PlayLayout { PlayLayout.of(ageGroup) }
    private var succeeded: Bool { state?.success == true }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: layout.rowGap) {
                header
                    // Round 2: the companion moved from the message row into the header's right slot.
                    .overlay(alignment: .bottomTrailing) {
                        Image((succeeded ? ExplorerMood.happy : ExplorerMood.talk).imageName, bundle: .main)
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
                trayRow.reveal(order: 2)
                // SK-072: Explorer has no group chips (any `capacity` right items will do).
                if !session.isExplorer { meters.allowsHitTesting(touchOpen).reveal(order: 3) }
                shelf.reveal(order: 4)
            }
            .coordinateSpace(.named(PlayDragMetrics.space))
            .overlay(alignment: .topLeading) { floating }
            .overlay(alignment: .topLeading) { hintHand }
        }
        // SK-073 B1: a page that fits does not scroll (it would bounce and take the finger). T4:
        // a page that the hint makes too long is in `hold` while the hint shows, so it scrolls.
        .scrollDisabled(drag != nil || dragMode?.disablesScroll == true)
        .onGeometryChange(for: CGFloat.self) { proxy in
            proxy.frame(in: .global).maxY - proxy.safeAreaInsets.bottom
        } action: { bottom in
            visibleBottom = bottom
        }
        .overlay {
            if let key = zoomKey, let item = item(key) {
                PlayZoomSheet(
                    item: item, picked: picked.contains(key), isExplorer: session.isExplorer, mode: mode,
                    showsSecond: showsSecond, nudgePick: pickNudgeKey == key, onListen: { sayName(item) },
                    onPick: { pickFromZoom(item) }, onClose: { closeZoom() }
                )
                // SK-072 (Duy 25/11): the veil and the sheet fade in together, no growing from the cell.
                .transition(.opacity)
                .zIndex(1)
            }
        }
        .sensoryFeedback(.impact(weight: .light), trigger: liftCount)
        .sensoryFeedback(.selection, trigger: overTrayCount)
        .onChange(of: pressing) { _, now in
            // The gesture was cancelled (a call, the system): the lifted item goes back.
            if !now, let drag, !drag.returning, !drag.landing { slideBack() }
            if !now { refreshDragMode() }
        }
        .onChange(of: movedTouch) { _, moved in
            if moved { gate.fingerMoved(at: Self.now) } else { gate.fingerUp(at: Self.now) }
        }
        // SK-073 T4: the mode follows the hint (and the first measure), between touches only.
        .onChange(of: wantedDragMode) { refreshDragMode() }
        .onChange(of: drag == nil) { refreshDragMode() }
        .onChange(of: state?.message.code) { _, code in
            // Content-editor 19/11: the picks bob once while `full` says "tap one". SK-072: not for
            // `has_limited` any more (the refused item never is on the tray).
            if code == TrayMessage.full.code, !reduced { nudge += 1 }
        }
        .onAppear(perform: startHint)
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn { PlayProbe(dragMode: dragMode, detail: dragModeDetail, hand: hint.showing.flatMap(handProbe)) }
        }
        #endif
    }

    // MARK: Bubble and hint

    /// The mascot says the tray's message (`messages`, chosen by the engine); its listen button at
    /// the end of the row. The message plays by itself when Chơi opens (`autoplayUtterance`), not
    /// after each tap. SK-059: while the hint shows, the bubble says the hint instead.
    @ViewBuilder private var message: some View {
        if let line = hint.showing {
            let spoken = PlayHintText.spoken(line, explorer: session.isExplorer)
            PlayBubbleRow(
                text: spoken, mode: mode, showsSecond: showsSecond,
                listen: PlayHintText.utterance(line, explorer: session.isExplorer, session: session), layout: layout,
                bubbleIdentifier: "lesson.play.hint"
            )
            .id("hint.\(line)")
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { hintRowHeight = $0 }
            .background(alignment: .top) {
                // The lesson's message, laid out but not shown: its height sizes the shelf.
                if let text = bubbleText {
                    lessonRow(text).hidden()
                        .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { messageRowHeight = $0 }
                }
            }
        } else if let text = bubbleText {
            lessonRow(text)
                .id(state?.message.code)
                .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { height in
                    if messageRowHeight == nil { messageRowHeight = height }
                }
        }
    }

    /// The bubble with its speaker (round 2: compact, the companion is in the header).
    private func lessonRow(_ text: Spoken) -> some View {
        PlayBubbleRow(text: text, mode: mode, showsSecond: showsSecond, listen: session.utterance("play.message", text), layout: layout,
                      bubbleIdentifier: "lesson.play.message")
    }

    /// Discoverer A2 (`play-start`): before the first pick the bubble prints the tray's prompt
    /// (one short sentence) instead of `messages.start`; the opening voice says both. SK-072: a
    /// refused item on the empty tray prints `has_limited` (the message is no longer `start`).
    private var bubbleText: Spoken? {
        if !session.isExplorer, state.map({ $0.tray.isEmpty && $0.message == .start }) ?? true { return tray.prompt }
        return session.trayMessage
    }

    private func startHint() {
        guard !hintChecked else { return }
        hintChecked = true
        guard session.playHintFirstTime else { return }
        hint = PlayHintState(firstTime: true)
        session.markPlayHintSeen()
        // The hint goes before the lesson's own opening line (prompt + message), in one go.
        let hintVoice = PlayHintText.utterance(.first, explorer: session.isExplorer, session: session)
        let opening = session.autoplayUtterance(for: .play)
        // No app-line clip in this build: leave the step's own opening voice alone.
        guard !hintVoice.isEmpty else { return }
        speech?.autoplay(Utterance(id: "play.hint.opening", clips: hintVoice.clips + (opening?.clips ?? [])))
    }

    /// The hand of the hint (`ArtHintHand`, fingertip at 26, 5) on the first shelf picture, twice
    /// (`PlayHintHand`); Reduce Motion: still. D2 after T5: the first hint's hand only taps (its
    /// words say "tap, then the tick"); the reminder's hand taps, then drags to the tray.
    @ViewBuilder private var hintHand: some View {
        if let line = hint.showing, let points = handPoints {
            PlayHintHand(from: points.from, to: points.to, drags: line.handDrags, reduced: reduced) {
                hint.dismiss()
            }
            .id(line)
            .allowsHitTesting(false)
            .accessibilityHidden(true)
        }
    }

    /// Where the hand starts (the first shelf picture) and drags to (the tray); `nil` until measured.
    private var handPoints: (from: CGPoint, to: CGPoint)? {
        guard let first = session.shelfItems.first, let from = frames[PlayDragPayload(key: first.key, source: .shelf).encoded],
              trayFrame != .zero else { return nil }
        return (CGPoint(x: from.midX, y: from.midY), CGPoint(x: trayFrame.midX, y: trayFrame.midY))
    }

    /// The debug probe's word for the hand on screen (`tap` / `tap,drag`), `nil` while it is not.
    private func handProbe(_ line: PlayHintState.Line) -> String? {
        handPoints == nil ? nil : (line.handDrags ? "tap,drag" : "tap")
    }

    // MARK: Tray

    /// "Em đã chọn": the tray (gỉ đồng oval), the picks on it (tap to take off), the empty places.
    /// SK-059: lights up while a shelf picture is over it (vàng hoè piece, the next place vàng hoè).
    /// Round 2: the tray, and at its right the arrow to the quiz once the tray succeeds (no
    /// bottom bar: it took the shelf's room just when the child was done). The arrow pops in.
    private var trayRow: some View {
        HStack(spacing: layout.arrowGap) {
            trayPlate
            if succeeded {
                ExplorerNextButton(label: "lesson.explorer.play.next") {
                    guard gate.accepts(.quizArrow, at: Self.now) else { return }
                    session.advance()
                }
                    .frame(width: layout.arrow.width, height: layout.arrow.height)
                    .allowsHitTesting(touchOpen)
                    .accessibilityIdentifier("lesson.play.done")
                    .transition(reduced ? .identity : .scale.combined(with: .opacity))
            }
        }
        .frame(maxWidth: .infinity)
        .padding(.trailing, metrics.gridTrailingInset)
        .animation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: PlayDragMetrics.zoomOpen), value: succeeded)
    }

    private var trayPlate: some View {
        let lit = drag.map { $0.payload.source == .shelf && $0.overTray && !$0.returning } ?? false && !isFull
        let width = layout.trayWidth(capacity: tray.capacity)
        return ZStack {
            if lit {
                Capsule()
                    .fill(Tokens.Palette.vangHoe)
                    .frame(width: width, height: layout.trayHeight)
                    .offset(x: PlayDragMetrics.litOffset.width, y: PlayDragMetrics.litOffset.height)
                    .accessibilityHidden(true)
            }
            PlayTrayCapsule()
                .frame(width: width, height: layout.trayHeight)
                .paperDropShadow(Tokens.Shadow.paper2)
                .accessibilityHidden(true)
            HStack(spacing: layout.slotGap) {
                ForEach(picked, id: \.self) { key in
                    if let item = tray.items.first(where: { $0.key == key }) {
                        trayItem(item).motion(Tokens.Motion.Preset.pop)
                    }
                }
                ForEach(0..<max(0, tray.capacity - picked.count), id: \.self) { index in
                    let next = lit && index == 0
                    // The empty place (70 / 58); the next one, while a picture is over the tray, is a
                    // vàng hoè disc as big as a picked one (78 / 64).
                    let side = next ? layout.disc : layout.emptySlot
                    let slot = Circle()
                        .fill(next ? Tokens.Palette.vangHoe : Tokens.Role.surfaceSunken)
                        .frame(width: side, height: side)
                        .paperSurface(next ? Tokens.Palette.vangHoe : Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunken, in: Circle())
                        .frame(width: layout.disc, height: layout.disc)
                        .scaleEffect(next ? PlayDragMetrics.nextSlotScale : 1)
                        .accessibilityHidden(true)
                    slot.onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { frames["slot:\(index)"] = $0 }
                }
            }
        }
        .scaleEffect(lit ? PlayDragMetrics.litTrayScale : 1)
        .animation(reduced ? nil : .easeOut(duration: PlayDragMetrics.lightUp), value: lit)
        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { trayFrame = $0 }
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("lesson.play.tray_a11y \(picked.count) \(tray.capacity)"))
        .accessibilityIdentifier("lesson.play.tray")
    }

    /// SK-043 Explorer-A: the photo fills the round place (96); a `limit` pick is faded with a
    /// folded corner, no word. SK-059: a tap takes it off; a long press lifts it to drag it out.
    private func trayItem(_ item: TrayItem) -> some View {
        let group = tray.groups.first { $0.key == item.group }
        let limited = group?.role == .limit
        let side = layout.disc - 2 * layout.discRing
        let payload = PlayDragPayload(key: item.key, source: .tray)
        return Button {
            // SK-073 A1: not during a drag, nor 0.3 s after; and only a clean tap.
            guard gate.acceptsTap(.trayItem, at: Self.now) else { return }
            hint.dismiss()
            session.removeFromTray(item.key)
            speech?.play(session.explorerTrayTapUtterance(item))
        } label: {
            ContentPicture(image: item.image, color: nil, size: side)
                .frame(width: side, height: side)
                .clipShape(Circle())
                .opacity(limited ? ExplorerMetrics.triedOpacity : 1)
                .padding(layout.discRing)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.onDark, in: Circle())
                .overlay(alignment: .topTrailing) {
                    if limited {
                        FoldFlapShape(fold: Tokens.Shape.foldCornerS * 2)
                            .fill(Tokens.Role.feedbackWrong)
                            .frame(width: Tokens.Shape.foldCornerS * 2, height: Tokens.Shape.foldCornerS * 2)
                            .paperDropShadow(Tokens.Shadow.dropFold)
                            .accessibilityHidden(true)
                    }
                }
                .phaseAnimator([1.0, PlayDragMetrics.nudgeScale, 1.0], trigger: nudge) { view, scale in
                    view.scaleEffect(scale)
                } animation: { _ in .easeInOut(duration: PlayDragMetrics.nudgeStep) }
        }
        .buttonStyle(.paperPress)
        .opacity(drag?.payload == payload ? 0 : 1)
        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { frames[payload.encoded] = $0 }
        .simultaneousGesture(liftGesture(payload, canLift: true), including: gestureMask(payload))
        .accessibilityLabel(Text("lesson.play.remove \(spokenLabel(item.label))"))
        .accessibilityIdentifier("lesson.tray.\(item.key)")
    }

    /// VoiceOver label of a food: the English name (SK-012: choices read their EN label), then
    /// the name shown on screen when it is another language ("Rice, Cơm").
    private func spokenLabel(_ label: Spoken) -> String {
        mode.spokenName(label)
    }

    // MARK: Chips

    /// One chip per required group (lá tre with a check when the tray has it), in `groups` order.
    /// SK-059 (designer 19/11): three groups or fewer share one row, equal widths (so a 2-column
    /// shelf fits under them); more wrap as before.
    @ViewBuilder private var meters: some View {
        let required = tray.groups.filter { $0.role == .required }
        if required.count <= PlayShelfLayout.evenChipsMax {
            HStack(spacing: Tokens.Space.s8) {
                ForEach(required, id: \.key) { group in
                    explorerChip(group, ok: !(state?.missing.contains(group.key) ?? true), even: true)
                }
            }
            .padding(.trailing, metrics.gridTrailingInset)
        } else {
            WrapLayout(spacing: Tokens.Space.s8) {
                ForEach(required, id: \.key) { group in
                    explorerChip(group, ok: !(state?.missing.contains(group.key) ?? true), even: false)
                }
            }
        }
    }

    // MARK: Shelf

    /// The things to choose from. Nothing on the shelf tells an item's group before the child
    /// picks it (SK-031, kệ trung tính): same paper for every picture, the session's shuffle
    /// (`shelfItems`), VoiceOver reads the name only. SK-059: the columns follow
    /// `PlayShelfLayout` (2 big columns when the items fit the first screen).
    private var shelf: some View {
        let layout = lockedShelf ?? PlayShelfLayout.shelf(itemCount: session.shelfItems.count, isRegular: metrics.isRegular, room: shelfRoom)
        let columns = Array(repeating: GridItem(.flexible(), spacing: PlayShelfLayout.gap), count: layout.columns)
        return LazyVGrid(columns: columns, spacing: PlayShelfLayout.gap) {
            ForEach(Array(session.shelfItems.enumerated()), id: \.element.key) { index, item in
                shelfCell(item, cell: layout.cell)
                    .reveal(order: index, step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .onGeometryChange(for: CGFloat.self) { $0.frame(in: .global).minY } action: { top in
            // Measured once, with the page at the top: the room of the first screen.
            if shelfTop == nil { shelfTop = top }
        }
        .onChange(of: shelfRoom) { _, room in
            guard lockedShelf == nil, let room else { return }
            let shelf = PlayShelfLayout.shelf(itemCount: session.shelfItems.count, isRegular: metrics.isRegular, room: room)
            lockedShelf = shelf
            // SK-073 B3: the drag mode from the same room (the lesson's message in the bubble);
            // T4: while the hint shows, from the taller bubble too (`wantedDragMode`).
            lockedRoom = room
            refreshDragMode()
        }
        .padding(.trailing, metrics.gridTrailingInset)
        .padding(.bottom, metrics.gridTrailingInset)
    }

    /// Room under the chips on the first screen, above the bottom margin (round 2: no bottom bar),
    /// with the lesson's message in the bubble: while the hint shows, its extra height is given
    /// back. `nil` until everything is measured.
    private var shelfRoom: CGFloat? {
        guard let visibleBottom, let shelfTop else { return nil }
        var hintExtra: CGFloat = 0
        if hint.showing != nil {
            guard let hintRowHeight, let messageRowHeight else { return nil }
            hintExtra = hintRowHeight - messageRowHeight
        }
        return visibleBottom - shelfTop + hintExtra - layout.bottomMargin
    }

    /// SK-073 T4: the drag mode the page wants now: from the locked grid and room, minus the
    /// hint's extra height while a hint shows (`nil` before the grid is decided).
    private var wantedDragMode: PlayDragMode? {
        guard let lockedShelf, let lockedRoom else { return nil }
        var hintExtra: CGFloat? = 0
        if hint.showing != nil {
            hintExtra = hintRowHeight.flatMap { hint in messageRowHeight.map { hint - $0 } }
        }
        return PlayDragMode.of(shelf: lockedShelf, itemCount: session.shelfItems.count, room: lockedRoom, hintExtra: hintExtra)
    }

    /// Takes `wantedDragMode`, but never in the middle of a touch on a picture (a gesture's
    /// numbers do not change under the finger): a lift that dismisses the hint keeps its mode
    /// until the picture is home.
    private func refreshDragMode() {
        guard drag == nil, !pressing else { return }
        let wanted = wantedDragMode
        guard wanted != dragMode, let wanted else { return }
        dragMode = wanted
        // `notice`, not `info`: kept in the device log (`log show --predicate 'category == "lesson"'`).
        Self.log.notice("play drag mode \(wanted.name, privacy: .public): \(dragModeDetail, privacy: .public)")
    }

    /// The numbers behind the drag mode, for the log and the debug probe.
    private var dragModeDetail: String {
        guard let lockedShelf, let lockedRoom else { return "not measured" }
        let needed = lockedShelf.height(itemCount: session.shelfItems.count)
        var detail = "shelf \(Int(needed)) pt, room \(Int(lockedRoom)) pt, \(lockedShelf.columns) columns"
        if hint.showing != nil, let hintRowHeight, let messageRowHeight {
            detail += ", hint +\(Int(hintRowHeight - messageRowHeight)) pt"
        }
        return detail
    }

    private func shelfCell(_ item: TrayItem, cell: CGFloat) -> some View {
        let onTray = picked.contains(item.key)
        let payload = PlayDragPayload(key: item.key, source: .shelf)
        let lifted = drag?.payload == payload
        let radius = Tokens.Radius.explorer - Tokens.Space.s6
        return Button {
            // SK-073 A2: only a clean tap opens the big view (no lift, the finger moved < 12 pt,
            // not within 0.3 s of a picture settling).
            guard gate.acceptsTap(.shelfCell, at: Self.now) else { return }
            openZoom(item)
        } label: {
            ContentPicture(image: item.image, color: nil, size: cell - 2 * Tokens.Space.s6, box: .fillWidth)
                .clipShape(RoundedRectangle(cornerRadius: radius, style: .continuous))
                .padding(Tokens.Space.s6)
                .frame(maxWidth: .infinity, minHeight: cell)
        }
        .buttonStyle(PaperChoiceStyle(state: onTray ? .selected : (refusedKey == item.key ? .wrong : .idle)))
        .opacity(lifted ? 0 : 1)
        .background {
            // The lifted picture leaves a hole (diệp thẫm, sunken) so the shelf does not move.
            if lifted {
                RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
                    .fill(Tokens.Role.surfaceSunken)
                    .paperShadow(Tokens.Shadow.sunken, in: RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous))
            }
        }
        .overlay(alignment: .topTrailing) {
            if onTray {
                Seal(icon: .check)
                    .padding(LessonMetrics.shelfSealInset)
                    .allowsHitTesting(false)
            }
        }
        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { frames[payload.encoded] = $0 }
        .accessibilityFocused($focusedCell, equals: item.key)
        // A picked item does not lift from the shelf (SK-059 §2): it only opens big (its moves are
        // still watched, so a slip does not open it).
        .simultaneousGesture(liftGesture(payload, canLift: !onTray), including: gestureMask(payload))
        .accessibilityLabel(Text(verbatim: spokenLabel(item.label)))
        .accessibilityValue(onTray ? Text("lesson.play.a11y.picked") : Text(verbatim: ""))
        .accessibilityHint(Text("lesson.play.a11y.shelf_hint"))
        .accessibilityAddTraits(onTray ? .isSelected : [])
        .accessibilityAction(named: Text(onTray ? "lesson.play.a11y.unpick" : "lesson.play.a11y.pick")) {
            if onTray {
                session.removeFromTray(item.key)
            } else {
                switch session.addToTray(item.key) {
                case .added: hint.didPick()
                case .refused: showRefused(item); return
                case .full, .unchanged: break
                }
            }
            announceMessage()
        }
        .accessibilityIdentifier("lesson.shelf.\(item.key)")
    }

    private func item(_ key: String) -> TrayItem? {
        tray.items.first { $0.key == key }
    }

    // MARK: Zoom

    private func openZoom(_ item: TrayItem) {
        hint.dismiss()
        // SK-073 C6: the first big view of the attempt with nothing picked yet nudges Pick once
        // (kept on the session: back to Học and into Chơi again does not nudge it again).
        if !session.playPickNudged, picked.isEmpty {
            session.playPickNudged = true
            pickNudgeKey = reduced ? nil : item.key
        }
        withAnimation(.easeInOut(duration: reduced ? PlayDragMetrics.zoomReduced : PlayDragMetrics.zoomOpen)) {
            zoomKey = item.key
        }
        sayName(item)
    }

    private func sayName(_ item: TrayItem) {
        speech?.play(session.utterance("play.name.\(item.key)", item.label))
    }

    /// `afterPick`: the sheet closes because Pick was pressed; it is not a "look without picking"
    /// for the reminder, and the reminder never speaks over the pick's answer.
    private func closeZoom(afterPick: Bool = false) {
        speech?.stop()
        let opened = zoomKey
        withAnimation(.easeInOut(duration: reduced ? PlayDragMetrics.zoomReduced : PlayDragMetrics.zoomClose)) {
            zoomKey = nil
        }
        pickNudgeKey = nil
        if !afterPick { hint.zoomClosed() }
        // VoiceOver: back on the cell the big view came from (designer 19/11).
        if let opened {
            Task { @MainActor in
                try? await Task.sleep(for: .milliseconds(300))
                focusedCell = opened
            }
        }
        // Content-editor 19/11: `hint.again` plays after the third big view closes, never over
        // the item's name.
        if !afterPick, hint.showing == .again {
            speech?.play(PlayHintText.utterance(.again, explorer: session.isExplorer, session: session))
        }
    }

    /// SK-073 C4: the big view's Pick button. The engine's road of a drop and of VoiceOver "Pick
    /// it" (no third road): the sheet fades out first, then the tray and the shelf answer.
    private func pickFromZoom(_ item: TrayItem) {
        // Once per sheet (the sheet also takes one press only); never during a drag's lock.
        guard zoomKey == item.key, gate.accepts(.zoomPick, at: Self.now) else { return }
        let outcome = session.addOutcome(item.key)
        if outcome == .added { hint.didPick() } else { hint.dismiss() }
        closeZoom(afterPick: true)
        guard outcome != .unchanged else { return }
        // Nothing else takes a touch until the answer is shown and still (as after a drop).
        lockTouches()
        if reduced {
            answerPick(item, outcome)
            return
        }
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayDragMetrics.zoomClose))
            answerPick(item, outcome)
        }
    }

    private func answerPick(_ item: TrayItem, _ outcome: LessonSession.TrayAddOutcome) {
        let payload = PlayDragPayload(key: item.key, source: .shelf)
        switch outcome {
        case .added:
            if !reduced, drag == nil, picked.count < tray.capacity, let home = frames[payload.encoded], let slot = frames["slot:0"] {
                // From its shelf cell into the next place, the drop's 220 ms landing.
                drag = PlayDragging(payload: payload, home: home, location: CGPoint(x: home.midX, y: home.midY), landing: true)
                withAnimation(.easeOut(duration: PlayDragMetrics.flyIn)) {
                    drag?.location = CGPoint(x: slot.midX, y: slot.midY)
                } completion: {
                    pick(item)
                    if drag?.landing == true { finishDrag() } else { settleTouches() }
                }
            } else {
                // Reduce Motion: into the tray at once, no flight.
                pick(item)
                settleTouches()
            }
        case .refused:
            // SK-072: never on the tray; the cell shows wrong, the voice says `has_limited`. The
            // picture never left the shelf, so nothing bounces.
            session.addToTray(item.key)
            showRefused(item)
            settleTouches()
        case .full:
            // The tray stays; the item's name then `full` (Discoverer's picks bob on the message).
            session.addToTray(item.key)
            speech?.play(session.explorerTrayTapUtterance(item))
            announceMessage()
            settleTouches()
        case .unchanged:
            settleTouches()
        }
    }

    // MARK: Touch lock (SK-073 A)

    /// The clock of the touch lock (monotonic, seconds).
    private static var now: TimeInterval { ProcessInfo.processInfo.systemUptime }

    /// A picture leaves its place: every other button stops taking touches.
    private func lockTouches() {
        gate.lifted()
        touchGeneration += 1
        touchOpen = false
    }

    /// The picture is still again: touches open 0.3 s later (unless another lift came first).
    private func settleTouches() {
        gate.settled(at: Self.now)
        let generation = touchGeneration
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayTouchGate.lockAfterSettle))
            if touchGeneration == generation { touchOpen = true }
        }
    }

    /// The drag is over and the picture is at its place.
    private func finishDrag() {
        drag = nil
        settleTouches()
    }

    /// While one picture is dragged (or flying), the other pictures' gestures are off: a second
    /// finger lifts nothing (A3) and cannot end the first finger's drag.
    private func gestureMask(_ payload: PlayDragPayload) -> GestureMask {
        drag == nil || drag?.payload == payload ? .all : .subviews
    }

    // MARK: Drag

    /// SK-073 B. Both modes: holding still `holdDuration` (0.2 s) lifts the picture, then it follows
    /// the finger. `immediate` (the page fits): a move of 12 pt lifts it at once. `hold` (the page
    /// scrolls): the finger may wander 20 pt while holding; a swipe before that scrolls. In both,
    /// a move of 12 pt marks the touch as not a tap (`movedTouch`).
    private func liftGesture(_ payload: PlayDragPayload, canLift: Bool) -> some Gesture {
        let mode = dragMode ?? .hold
        let space = CoordinateSpace.named(PlayDragMetrics.space)
        let hold = LongPressGesture(minimumDuration: mode.holdDuration, maximumDistance: mode.holdSlop)
            .sequenced(before: DragGesture(minimumDistance: 0, coordinateSpace: space))
        let move = DragGesture(minimumDistance: PlayDragMetrics.dragStart, coordinateSpace: space)
        return SimultaneousGesture(hold, move)
            .updating($pressing) { value, active, _ in
                guard canLift else { return }
                if case .second(true, _)? = value.first { active = true }
                if mode.liftsOnMove, value.second != nil { active = true }
            }
            .updating($movedTouch) { value, moved, _ in
                if value.second != nil { moved = true }
            }
            .onChanged { value in
                // T6: a finger still moving keeps its "moved" mark from expiring.
                if value.second != nil, gate.needsMoveRefresh(at: Self.now) { gate.fingerMoved(at: Self.now) }
                guard canLift else { return }
                if case .second(true, let held)? = value.first {
                    lift(payload, to: held?.location ?? (mode.liftsOnMove ? value.second?.location : nil))
                } else if mode.liftsOnMove, let moved = value.second {
                    lift(payload, to: moved.location)
                }
            }
            .onEnded { value in
                // T6: the finger is up; also reported by `movedTouch` going back to false, but a
                // missed state change must never leave the mark on (the second report is a no-op).
                gate.fingerUp(at: Self.now)
                guard canLift, drag?.payload == payload else { return }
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

    private func lift(_ payload: PlayDragPayload, to point: CGPoint?) {
        if var current = drag, current.payload == payload, !current.returning, !current.landing {
            guard let point else { return }
            current.location = point
            let over = PlayDrop.at(point, trayFrame: trayFrame) == .tray
            if over != current.overTray, over { overTrayCount += 1 }
            current.overTray = over
            drag = current
            return
        }
        guard drag == nil, let home = frames[payload.encoded] else { return }
        hint.dismiss()
        lockTouches()
        liftCount += 1
        drag = PlayDragging(payload: payload, home: home, location: point ?? CGPoint(x: home.midX, y: home.midY))
    }

    private func drop(at point: CGPoint) {
        guard let current = drag, !current.returning, !current.landing, let item = item(current.payload.key) else { return }
        gate.dropped(at: Self.now, reduceMotion: reduced)
        let place = PlayDrop.at(point, trayFrame: trayFrame)
        switch place.effect(of: current.payload, onTray: picked.contains(item.key)) {
        case .add:
            if session.addOutcome(item.key) == .refused {
                // SK-072: a `limit` item never reaches a place: it bounces home from the drop.
                session.addToTray(item.key)
                slideBack(bounce: true)
                showRefused(item)
            } else if picked.count < tray.capacity, !reduced, let slot = frames["slot:0"] {
                // (4) Into the next place, 220 ms, then it is picked (the place pops as before).
                var landing = current
                landing.landing = true
                drag = landing
                withAnimation(.easeOut(duration: PlayDragMetrics.flyIn)) {
                    drag?.location = CGPoint(x: slot.midX, y: slot.midY)
                } completion: {
                    pick(item)
                    if drag?.landing == true { finishDrag() } else { settleTouches() }
                }
            } else if session.addToTray(item.key) == .added {
                hint.didPick()
                finishDrag()
                speech?.play(session.explorerTrayTapUtterance(item))
                announceMessage()
            } else {
                slideBack()  // full: the engine's `full` message, the picture goes home
                speech?.play(session.explorerTrayTapUtterance(item))
                announceMessage()
            }
        case .remove:
            session.removeFromTray(item.key)
            finishDrag()
            speech?.play(session.explorerTrayTapUtterance(item))
            announceMessage()
        case .none:
            slideBack()
        }
    }

    private func pick(_ item: TrayItem) {
        if session.addToTray(item.key) == .added { hint.didPick() }
        speech?.play(session.explorerTrayTapUtterance(item))
        announceMessage()
    }

    /// Back to its place (`lay`-like 280 ms; SK-072 a refused item: a light bounce); Reduce
    /// Motion: shown at its place at once. The touch lock counts from when it is home.
    private func slideBack(bounce: Bool = false) {
        guard var current = drag else { return }
        guard !reduced else { finishDrag(); return }
        current.returning = true
        current.overTray = false
        drag = current
        let curve: Animation = bounce
            ? .spring(duration: PlayDragMetrics.refusedBack, bounce: PlayDragMetrics.refusedBounce)
            : .timingCurve(0.2, 0.8, 0.2, 1, duration: PlayDragMetrics.slideBack)
        withAnimation(curve) {
            drag?.location = CGPoint(x: current.home.midX, y: current.home.midY)
        } completion: {
            if drag?.returning == true { finishDrag() } else { settleTouches() }
        }
    }

    /// The lifted picture, under the finger: ×1.08, −3°, `offset_accent`; over the tray, smaller
    /// (×0.7) so the vàng hoè place shows.
    @ViewBuilder private var floating: some View {
        if let current = drag, let item = item(current.payload.key) {
            let over = current.overTray && !current.returning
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

    /// After a VoiceOver action or a drop, the new message is read (designer 19/11).
    private func announceMessage() {
        guard let text = session.trayMessage else { return }
        AccessibilityNotification.Announcement(mode.sentence(text)).post()
    }

    /// SK-072: a refused `limit` item. Its shelf cell shows the wrong feedback a moment (no check,
    /// no shake); the voice and VoiceOver say `has_limited`, whatever the tray's message is.
    private func showRefused(_ item: TrayItem) {
        hint.dismiss()
        refusedKey = item.key
        refusedCount += 1
        let count = refusedCount
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayDragMetrics.refusedFlash))
            if refusedCount == count { refusedKey = nil }
        }
        speech?.play(session.trayRefusedUtterance(item))
        AccessibilityNotification.Announcement(mode.sentence(tray.messages.hasLimited)).post()
    }
}

/// A picture being dragged: where it came from, where it is.
struct PlayDragging: Equatable {
    let payload: PlayDragPayload
    let home: CGRect
    var location: CGPoint
    var overTray = false
    var returning = false
    /// Flying into its place on the tray (220 ms) before it is picked.
    var landing = false
}

/// Numbers of the drag and the big view (designer 19/11, SK-059 "Chuyển động").
enum PlayDragMetrics {
    /// The step's coordinate space: the shelf, the tray and the lifted picture are measured in it.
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
    static let nextSlotScale: CGFloat = 1.08
    static let lightUp: Double = 0.12
    static let slideBack: Double = 0.28
    static let flyIn: Double = 0.22
    /// The big view fades in / out (SK-072), ease-in-out.
    static let zoomOpen: Double = 0.32
    static let zoomClose: Double = 0.24
    static let zoomReduced: Double = 0.15
    static let nudgeScale: CGFloat = 1.08
    static let nudgeStep: Double = 0.14
    /// SK-072: a refused item's way home (a light bounce) and how long its cell shows "wrong".
    static let refusedBack: Double = 0.36
    static let refusedBounce: Double = 0.3
    static let refusedFlash: Double = 0.9
}

extension PlayStep {
    /// Explorer group chip (SK-040 lượt 2): the group's colour dot before its name, a button that
    /// says the name; lá tre with a check once the tray has the group. At least the age group's
    /// touch target high. `even` (SK-059): one of three equal chips on a row, dot 24, two lines.
    fileprivate func explorerChip(_ group: TrayGroup, ok: Bool, even: Bool) -> some View {
        Button {
            guard gate.accepts(.groupChip, at: Self.now) else { return }
            speech?.play(session.utterance("play.group.\(group.key)", group.label))
        } label: {
            HStack(spacing: Tokens.Space.s6) {
                ZStack {
                    Circle().fill(group.color.color)
                    if ok {
                        // SK-060: the check on the group's dot in its `text_on_content` (giấy on vàng hoè 2.02:1).
                        PaperIconView(.check, size: LessonMetrics.meterCheck, color: group.color.textColor)
                    }
                }
                .frame(width: even ? layout.chipDot : PictureBookMetrics.chipDot,
                       height: even ? layout.chipDot : PictureBookMetrics.chipDot)
                // Discoverer A2: "Cả hai" prints English only (the sentence language).
                let name = session.isExplorer ? mode.name(group.label) : mode.sentence(group.label)
                Group {
                    if even {
                        // SK-060 (finding 9): the label rule of SK-047 (`WordFitText`): a word is
                        // never broken ("Carbohydr / ates"); the label shrinks to fit two lines.
                        // `fixedBox` as the bank's word cards: the size follows Dynamic Type up to
                        // the fixed-box cap (audit "partially", allowed) instead of being refitted
                        // back down at every size (audit "unsupported", SK-060 run 20/11).
                        WordFitText(name, style: Tokens.Typography.bodyStrong, width: nil, maxLines: 2,
                                    fixedBox: true, alignment: .leading)
                    } else {
                        Text(verbatim: name)
                            .typography(Tokens.Typography.bodyStrong, fixedBox: true)
                            .lineLimit(1)
                            .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                            .multilineTextAlignment(.leading)
                    }
                }
                .foregroundStyle(ok ? Tokens.Role.textOnAccent : Tokens.Role.textPrimary)
            }
            .padding(.horizontal, even ? Tokens.Space.s8 : Tokens.Space.s10)
            .frame(maxWidth: even ? .infinity : nil, minHeight: ageGroup.touchTarget)
            // SK-043 Explorer-A: "chip nhóm 72 giữ như SK-040".
            .paperSurface(ok ? Tokens.Role.feedbackCorrect : Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: session.isExplorer ? Tokens.Radius.explorer : Tokens.Radius.discoverer)
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(Text(verbatim: spokenLabel(group.label)))
        .accessibilityValue(Text(ok ? "lesson.play.meter_ok" : "lesson.play.meter_missing"))
        .accessibilityAddTraits(.startsMediaSession)
        .accessibilityIdentifier("lesson.meter.\(group.key)")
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
#endif
