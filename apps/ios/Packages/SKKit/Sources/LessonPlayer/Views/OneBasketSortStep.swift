import AudioKit
import ContentModel
import DesignSystem
import LessonEngine
import Profiles
import SwiftUI
import os

/// Chơi · xếp vào giỏ, **từng giỏ một** (SK-071 step 2, Duy 28/11; designer 28–29/11
/// `Explorer-Play-OneBasket`, spec "Spec màn một giỏ mở"). Used when the age group's rules say
/// `play_mode: one_group_at_a_time` (Explorer); every basket at once stays on `SortStep`.
///
/// One basket is open, big in the middle with its photo and name; the baskets done sit small on
/// the left with a lid and a seal, the baskets waiting small on the right, faded; each has a slip
/// `n/N`. A tap on a card is the whole answer, a yes/no ("is this a bird?"): it belongs to the
/// open basket → it flies in and the voice says its name; it does not → it hops towards the
/// basket and back, the cell shows the folded corner, the mascot reads the card's `feedback`.
/// The basket full → a lid falls, a seal, "Basket done! Great job!", then the next basket opens
/// (the last basket: `messages.done` and the arrow to the quiz). No Done button.
///
/// Two wrong taps in the open basket (`max_tries`, T7) → every card of that basket still on the
/// shelf lights (vàng hoè, lifted, one bounce). A drag onto the open basket is a tap; onto a
/// small basket or outside, the card slides home, nothing said, not a mistake (SK-073 rules).
/// A tap on the open basket says its name, `pick_group`, then the cards in it.
///
/// The engine (`LessonSession.sortMove`, `.pick`) decides every move; this screen shows it.
/// Reduce Motion: no fly, hop, lid fall, bounce or slide; the states show at once.
struct OneBasketSortStep<Header: View>: View {
    let session: LessonSession
    let sort: SortIntoGroups
    @ViewBuilder let header: Header
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech
    @ReducedMotion private var reduced

    /// The full basket kept big while it closes (the engine has already opened the next one,
    /// or finished): set in the same turn as the move, so no frame shows the next basket early.
    @State private var heldOpen: String?
    /// The basket whose lid is down (closing, before the next opens).
    @State private var closing: String?
    @State private var height: CGFloat?
    @State private var cellFrames: [String: CGRect] = [:]
    /// Each basket's frame in the step's space, by group key (Duy 09/12: one shared `openFrame`
    /// took whichever basket reported last; the first basket, shrinking to the left as the second
    /// opened, could report after it, and the second basket's cards flew left first).
    @State private var basketFrames: [String: CGRect] = [:]
    @State private var flying: Flying?
    @State private var drag: Flying?
    @State private var refusedKey: String?
    @State private var refusedCount = 0
    /// The card hopping towards the basket (wrong), and how many hops so far (the trigger).
    @State private var hops: [String: Int] = [:]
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
    @State private var litBounces = 0
    @State private var hint: PlayHintState.Line?
    @State private var hintChecked = false
    @State private var reminded = false
    @State private var idleGeneration = 0
    @State private var gate = PlayTouchGate()
    @State private var touchOpen = true
    @State private var touchGeneration = 0
    @GestureState private var movedTouch = false
    @AccessibilityFocusState private var openFocused: Bool
    /// SK-164: the height of each possible line's row (bubble and paddings), measured once per
    /// `messageKey`. Kept with the key it was measured for (tester vòng 1 #2): a view reused
    /// for another lesson or mode starts from nothing, and no reset can clear a fresh number.
    @State private var measuredNeed: MeasuredNeed?
    /// SK-164 (tester vòng 1 #3): the screen shows once the sizes are final (the row measured and,
    /// on the phone, the page's height), so the basket never jumps on entry; or after
    /// `settleWait`, whatever happens (never a blank screen).
    @State private var waitedToSettle = false
    /// SK-164 (tester lượt máy 2 #1): the sizes stood still for `stableWait` once known; latched.
    @State private var sizesStable = false
    @State private var sizeGeneration = 0
    #if DEBUG
    /// SK-164 probe: the bubble's lines as drawn against their whole height.
    @State private var firstMeasure: OneBasketLineMeasure?
    @State private var secondMeasure: OneBasketLineMeasure?
    /// SK-164 probe: every possible line measured (`index.first|second`) and those cut.
    @State private var longestMeasured: Set<String> = []
    @State private var longestCut: Set<String> = []
    /// SK-164 probe: how many times the message row's height changed after the screen showed,
    /// against the height it had on the first frame shown (`shownRow`).
    @State private var rowMovesShown = 0
    @State private var shownRow: CGFloat?
    /// SK-164 probe (self-diagnosis): what made the screen show (`need`: sizes stood still;
    /// `wait`: the 300 ms fallback) and the page heights seen, `<pt>@<ms since appear>`.
    @State private var shownVia: String?
    @State private var pageLog: [String] = []
    @State private var appearedAt: TimeInterval?
    #endif

    /// Each possible line's row height (by its index in `SortLine.all`), for `key`.
    private struct MeasuredNeed {
        var key: String
        var heights: [Int: CGFloat] = [:]
    }

    /// The tallest row, once **every** possible line has reported (tester lượt máy 11/12 #1:
    /// the first report alone made the screen show, the taller ones then moved the row).
    private var messageNeed: CGFloat? {
        guard let measuredNeed, measuredNeed.key == messageKey,
              measuredNeed.heights.count >= sortLines.count else { return nil }
        return measuredNeed.heights.values.max()
    }
    /// Every line the bubble can show on this screen.
    private var sortLines: [LessonSession.SortLine] { LessonSession.SortLine.all(in: sort) }
    static var settleWait: Duration { .milliseconds(300) }
    /// How long the sizes must stand still before the screen shows.
    static var stableWait: Duration { .milliseconds(120) }
    /// Every size the layout reads is known: the row's need and, on the phone, the page height.
    private var sizesKnown: Bool { messageNeed != nil && (metrics.ipadZones != nil || height != nil) }
    /// SK-164 (tester lượt máy 2 #1): the screen shows once the sizes are known **and** stood
    /// still for `stableWait` (the page height can be reported again after the first pass; with
    /// a need between 108 and 122, as `vi_first`, the row follows the page: 122 → 112), or after
    /// `settleWait`. Latched: once shown it stays shown.
    private var settled: Bool { waitedToSettle || sizesStable }

    /// A size the layout reads changed: wait `stableWait`; no further change → show.
    private func sizesChanged() {
        guard !sizesStable else { return }
        sizeGeneration += 1
        let generation = sizeGeneration
        guard sizesKnown else { return }
        Task { @MainActor in
            try? await Task.sleep(for: Self.stableWait)
            if generation == sizeGeneration, sizesKnown { sizesStable = true }
        }
    }

    private static var log: Logger { Logger(subsystem: "vn.sciencekids.app", category: "lesson") }
    private static var now: TimeInterval { ProcessInfo.processInfo.systemUptime }
    /// Content-editor §3: the reminder plays when the open basket got no card for this long.
    static var reminderDelay: Duration { .seconds(10) }

    private var mode: LanguageMode { session.languageMode }
    private var showsSecond: Bool { session.isExplorer && session.showsSecondLanguage }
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
    private var layout: OneBasketLayout {
        if let zones = metrics.ipadZones {
            return OneBasketLayout.ipad(
                sideGap: IPadMetrics.oneBasketSideGap(zones), cellWidth: IPadMetrics.oneBasketCellWidth(zones),
                finishedWidth: IPadMetrics.oneBasketFinished(zones), finishedGap: IPadMetrics.oneBasketFinishedGap,
                messageNeed: messageNeed
            )
        }
        return OneBasketLayout.of(height: height, itemCount: session.sortShelfItems.count, isRegular: metrics.isRegular,
                                  messageNeed: messageNeed)
    }
    /// The basket drawn big: the engine's open basket, except while a full one closes.
    private var shownOpen: String? { heldOpen ?? state?.currentGroup }
    /// The frame of the basket shown open (big, in the middle), from its own report.
    private var openFrame: CGRect? { shownOpen.flatMap { basketFrames[$0] } }
    /// Every basket closed and the last lid down: the done row and the arrow.
    private var showsDone: Bool { state?.done == true && heldOpen == nil }

    private var groupIndex: [String: Int] {
        Dictionary(uniqueKeysWithValues: sort.groups.enumerated().map { ($0.element.key, $0.offset) })
    }

    private var mood: ExplorerMood {
        switch state?.message {
        case .placed?, .groupDone?, .done?: .happy
        case .wrong?: .think
        default: .talk
        }
    }

    var body: some View {
        Group {
            if let zones = metrics.ipadZones {
                ipadBody(zones)
            } else {
                phoneBody
            }
        }
        .sensoryFeedback(.impact(weight: .light), trigger: drag?.key)
        .onChange(of: movedTouch) { _, moved in
            if moved { gate.fingerMoved(at: Self.now) } else { gate.fingerUp(at: Self.now) }
            // A drag the system cancelled never calls `onEnded`: end it here (SortStep does the
            // same with its `pressing` state), so the touches never stay locked.
            if !moved, let key = drag?.key {
                Task { @MainActor in
                    try? await Task.sleep(for: .milliseconds(80))
                    if drag?.key == key, drag?.ending == false { endDrag(key) }
                }
            }
        }
        .onChange(of: session.sortLitCards.isEmpty) { _, empty in
            if !empty, !reduced { litBounces += 1 }
        }
        .onAppear {
            appearOnScreen()
            appear()
        }
        .task {
            try? await Task.sleep(for: Self.settleWait)
            waitedToSettle = true
        }
        .onChange(of: height) { sizesChanged() }
        .onChange(of: messageNeed) { sizesChanged() }
        .onChange(of: metrics.ipadZones != nil) { sizesChanged() }
        .onDisappear {
            onScreen = false
            idleGeneration += 1
            // SK-112 T3 (tester 01/12, after SK-089 G1): a flight or drag cut off by leaving
            // never lands, so clear it and open the touches, or a screen kept under a cover
            // would show the card stuck mid-air and take no touch.
            flying = nil
            drag = nil
            settleTouches()
        }
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn {
                PlayProbe(dragMode: .immediate, detail: "one basket", hand: hint.flatMap { _ in handPoint == nil ? nil : "tap" },
                          sortLit: session.sortLitCards.isEmpty ? nil : session.sortLitCards.sorted().joined(separator: ","),
                          sortRefused: refusedCount > 0 ? "\(refusedCount)" : nil,
                          sortFlown: flownIn.isEmpty ? nil : flownIn.sorted().joined(separator: ","))
                OneBasketProbe(open: shownOpen, engineOpen: state?.currentGroup, closing: closing, done: showsDone)
            }
        }
        #endif
    }

    private var phoneBody: some View {
        PaperFrame {
            VStack(alignment: .leading, spacing: OneBasketLayout.gap) {
                header
                    .frame(height: OneBasketLayout.header)
                    .allowsHitTesting(touchOpen)
                    .reveal(order: 0)
                messageRow.allowsHitTesting(touchOpen).reveal(order: 1)
                stage(width: metrics.contentWidth).reveal(order: 2)
                if showsDone {
                    doneArrow
                } else {
                    shelf
                }
            }
            // minHeight 0: the frame is the page's height even when the content is taller (else
            // it would grow with the content and the sizes would never shrink to fit).
            .frame(minHeight: 0, maxHeight: .infinity, alignment: .top)
            .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { height = $0 }
            .opacity(settled ? 1 : 0)
            .coordinateSpace(.named(PlayDragMetrics.space))
            .overlay(alignment: .topLeading) { floating }
            .overlay(alignment: .topLeading) { hintHand }
        }
    }

    /// SK-112 C (canvas `iPad-Play-OneBasket-*`, note `ipad112PlayOneBasket`). Landscape: the
    /// basket stage `452` on the left (the words on top, the baskets at the column's bottom), the
    /// shelf (three columns of `190 × 180`) in the middle of the right zone. Portrait: the words,
    /// the stage, the shelf (`200 × 180`). Done: the three closed baskets in the stage, the arrow
    /// `280 × 84` in the middle of the shelf's place. One layout both ways (`IPadPlayLayout`).
    private func ipadBody(_ zones: LayoutMetrics.IPadZones) -> some View {
        let play = IPadPlayZones(zones: zones, base: metrics, leadWidth: Tokens.Layout.Ipad.playStageWidth)
        let landscape = zones == .landscape
        return IPadStepScreen {
            VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                header
                    .allowsHitTesting(touchOpen)
                    .reveal(order: 0)
                IPadPlayLayout(zones: play) {
                    messageRow
                        .allowsHitTesting(touchOpen)
                        .reveal(order: 1)
                        .ipadPlay(.words, play)
                    stage(width: play.width(for: .lead))
                        .frame(maxWidth: .infinity, maxHeight: landscape ? .infinity : nil, alignment: .bottom)
                        .reveal(order: 2)
                        .ipadPlay(.lead, play)
                    Group {
                        if showsDone {
                            doneArrow
                                .frame(width: IPadMetrics.oneBasketArrowWidth)
                                .frame(maxWidth: .infinity)
                                .frame(height: landscape ? nil : IPadMetrics.oneBasketDoneBand)
                        } else {
                            shelf
                        }
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: landscape ? .center : .top)
                    .ipadPlay(.content, play)
                }
                .opacity(settled ? 1 : 0)
                .coordinateSpace(.named(PlayDragMetrics.space))
                .overlay(alignment: .topLeading) { floating }
                .overlay(alignment: .topLeading) { hintHand }
            }
        }
    }

    private func appear() {
        guard !hintChecked else { return }
        hintChecked = true
        armReminder()
        guard !showsDone, session.playHintFirstTime else { return }
        hint = .first
        session.markPlayHintSeen()
        let hintVoice = hintUtterance(.first)
        let opening = session.autoplayUtterance(for: .play)
        guard !hintVoice.isEmpty else { return }
        speech?.autoplay(Utterance(id: "play.hint.opening", clips: hintVoice.clips + (opening?.clips ?? [])))
    }

    // MARK: Message row (designer §1: mascot 88, the bubble a replay button, 122 high)

    private var line: LessonSession.SortLine? {
        if let hint { return .line(SortAppLine.spoken(SortAppLine.hintKey(hint))) }
        // While a full basket closes, the praise stays (the engine already opened the next).
        if closing != nil, case .groupDone? = state?.message { return .line(SortAppLine.groupDone()) }
        return session.sortOneBasketLine
    }

    private var lineUtterance: Utterance {
        switch line {
        case .pickGroup(let group)?: session.sortPickGroupUtterance(group)
        case .line(let spoken)?: session.utterance("play.message", spoken)
        case nil: Utterance(id: "play.message", clips: [])
        }
    }

    /// SK-164 (đề xuất A, designer 11/12): hidden rows, one per line the bubble can show on this
    /// screen (`SortLine.all`), laid out as the message row at its width; the tallest sets
    /// `messageNeed` once for the screen (only ever grows, so the row settles in the first layout
    /// pass, before the reveal): no line is cut and the row never moves while the child plays.
    private var messageMeasures: some View {
        let ipad = metrics.ipadZones != nil
        let key = messageKey
        return ZStack(alignment: .topLeading) {
            ForEach(Array(sortLines.enumerated()), id: \.offset) { index, line in
                measuredRow(line, index: index, ipad: ipad)
                    .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { noteMessage($0, index: index, key: key) }
            }
        }
        .frame(maxWidth: .infinity, maxHeight: 1, alignment: .topLeading)
        .hidden()
        .accessibilityHidden(true)
        .allowsHitTesting(false)
    }

    @ViewBuilder private func measuredRow(_ line: LessonSession.SortLine, index: Int, ipad: Bool) -> some View {
        #if DEBUG
        OneBasketMeasuredRow(line: line, mode: mode, showsSecond: showsSecond, ipad: ipad, probes: PlayProbe.isOn) { which, measure in
            let id = "\(index).\(which == .first ? "first" : "second")"
            longestMeasured.insert(id)
            if measure.fits { longestCut.remove(id) } else { longestCut.insert(id) }
        }
        #else
        OneBasketMeasuredRow(line: line, mode: mode, showsSecond: showsSecond, ipad: ipad)
        #endif
    }

    /// Line `index`'s row for `key` (the key the rows were built for; numbers for another key
    /// start over). Each line's number only grows.
    private func noteMessage(_ height: CGFloat, index: Int, key: String) {
        let rounded = height.rounded(.up)
        if measuredNeed?.key != key { measuredNeed = MeasuredNeed(key: key) }
        if rounded > (measuredNeed?.heights[index] ?? 0) { measuredNeed?.heights[index] = rounded }
    }

    /// `messageNeed` only grows within one lesson, one language mode and one form (phone, iPad);
    /// a view reused for another measures again from nothing (as `ArrangeStep`, SK-116).
    private var messageKey: String {
        "\(session.lesson.id)|\(mode.rawValue)|\(showsSecond)|\(metrics.ipadZones != nil)"
    }

    /// SK-112 T8: on iPad the speaker sits inside the bubble, on its right and centred in its
    /// height (canvas `say_row`); on the phone it pokes out of the top right corner (designer §1).
    private var messageRow: some View {
        let ipad = metrics.ipadZones != nil
        return HStack(alignment: .bottom, spacing: Tokens.Space.s6) {
            Image(mood.imageName, bundle: .main)
                .resizable()
                .scaledToFit()
                .frame(width: OneBasketLayout.mascot, height: OneBasketLayout.mascot)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .accessibilityHidden(true)
            Button {
                speech?.play(lineUtterance)
            } label: {
                bubbleText
                    .padding(OneBasketMetrics.bubbleInsets(ipad: ipad))
                    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
                    .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: UnevenRoundedRectangle(
                        topLeadingRadius: OneBasketMetrics.bubbleRadius, bottomLeadingRadius: OneBasketMetrics.bubbleTailRadius,
                        bottomTrailingRadius: OneBasketMetrics.bubbleRadius, topTrailingRadius: OneBasketMetrics.bubbleRadius, style: .continuous
                    ))
                    .overlay(alignment: ipad ? .trailing : .topTrailing) {
                        speakerBadge
                            .offset(ipad ? CGSize(width: -Tokens.Space.s12, height: 0) : OneBasketMetrics.badgeOffset)
                    }
            }
            .buttonStyle(.paperPress)
            .disabled(lineUtterance.isEmpty)
            .accessibilityLabel(Text(verbatim: PlayBubbleAccessibility.label(bubbleAccessibility, then: bubbleSecondLine)))
            .accessibilityAddTraits(.startsMediaSession)
            .accessibilityIdentifier(hint == nil ? "lesson.play.message" : "lesson.play.hint")
        }
        .frame(height: layout.messageRow)
        .background(alignment: .topLeading) { messageMeasures.id(messageKey) }
        #if DEBUG
        // The frame where `settled` turns true is already drawn at its final row height (the
        // content was at opacity 0 before): that height is the one shown; only a later change
        // is a move, whichever of the two changes SwiftUI reports first.
        .onChange(of: settled, initial: true) { _, now in
            if now, shownRow == nil {
                shownRow = layout.messageRow
                shownVia = sizesStable ? "need" : "wait"
            }
        }
        .onChange(of: height, initial: true) { _, page in
            if appearedAt == nil { appearedAt = Self.now }
            guard let page, pageLog.count < 6 else { return }
            let ms = Int(((Self.now - (appearedAt ?? Self.now)) * 1000).rounded())
            pageLog.append("\(Int(page.rounded()))@\(ms)")
        }
        .onChange(of: layout.messageRow) { _, row in
            if let shown = shownRow, row != shown {
                rowMovesShown += 1
                shownRow = row
            }
        }
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn {
                VStack(spacing: 0) {
                    ProbeMarker(identifier: "lesson.play.message.longest", value: longestValue)
                    if let firstMeasure {
                        ProbeMarker(identifier: "lesson.play.message.first", value: firstMeasure.value(second: showsSecond))
                    }
                    if showsSecond, let secondMeasure {
                        ProbeMarker(identifier: "lesson.play.message.second", value: secondMeasure.value(second: true))
                    }
                }
            }
        }
        #endif
    }

    #if DEBUG
    /// `whole|cut;lines=<possible lines>;measured=<lines measured>;row=<pt>;need=<pt>;moves=<n>;cut=<ids>`:
    /// `whole` when every possible line prints whole (no shrink) in its row and the row is at
    /// least the longest line; `moves`: row height changes after the screen showed (0 expected).
    private var longestValue: String {
        let need = messageNeed ?? 0
        let whole = longestCut.isEmpty && messageNeed != nil && layout.messageRow + 0.5 >= need
        return "\(whole ? "whole" : "cut");lines=\(sortLines.count);measured=\(longestMeasured.count)"
            + ";row=\(Int(layout.messageRow.rounded()));need=\(Int(need));moves=\(rowMovesShown)"
            + ";shown=\(shownRow.map { String(Int($0.rounded())) } ?? "-");via=\(shownVia ?? "-");pages=\(pageLog.joined(separator: ">"))"
            + ";cut=\(longestCut.sorted().joined(separator: ","))"
    }
    #endif

    @ViewBuilder private var bubbleText: some View {
        if let line {
            #if DEBUG
            OneBasketBubbleText(line: line, mode: mode, showsSecond: showsSecond, probes: PlayProbe.isOn) { which, measure in
                if which == .first { firstMeasure = measure } else { secondMeasure = measure }
            }
            #else
            OneBasketBubbleText(line: line, mode: mode, showsSecond: showsSecond)
            #endif
        }
    }

    private var bubbleAccessibility: String {
        switch line {
        case .pickGroup(let group)?: "\(mode.sentence(group.label)). \(mode.sentence(SortAppLine.pickGroup()))"
        case .line(let spoken)?: mode.sentence(spoken)
        case nil: ""
        }
    }

    /// SK-186: the bubble's second line as drawn (`OneBasketBubbleText`, "Cả hai"), for its label.
    private var bubbleSecondLine: String? {
        guard showsSecond, let line else { return nil }
        switch line {
        case .pickGroup(let group): return OneBasketBubbleText.secondLine(SortAppLine.pickGroup(), name: group, mode: mode)
        case .line(let spoken): return OneBasketBubbleText.secondLine(spoken, name: nil, mode: mode)
        }
    }

    private var speakerBadge: some View {
        let speaking = speech?.speaking != nil
        return ZStack {
            Circle()
                .fill(speaking ? Tokens.Role.stateCurrent : Tokens.Palette.giDong)
                .paperDropShadow(Tokens.Shadow.paper2)
            PaperIconView(.speaker, size: OneBasketMetrics.badgeGlyph, color: speaking ? Tokens.Role.textPrimary : Tokens.Role.textOnAccent)
        }
        .frame(width: OneBasketMetrics.badge, height: OneBasketMetrics.badge)
        .accessibilityHidden(true)
    }

    private func hintUtterance(_ line: PlayHintState.Line) -> Utterance {
        let key = SortAppLine.hintKey(line)
        return session.utterance("play.hint.\(key)", SortAppLine.spoken(key))
    }

    /// Content-editor §3: the hand taps a card of the open basket (never one of another basket:
    /// that would teach a wrong tap); it only shows, it never sorts.
    @ViewBuilder private var hintHand: some View {
        if hint != nil, let point = handPoint {
            PlayHintHand(from: point, to: point, drags: false, reduced: reduced) {
                hint = nil
            }
            .id(hint)
            .allowsHitTesting(false)
            .accessibilityHidden(true)
        }
    }

    private var handPoint: CGPoint? {
        guard let open = state?.currentGroup,
              let card = session.sortShelfItems.first(where: { $0.group == open && !isPlaced($0.key) }),
              let frame = cellFrames[card.key] else { return nil }
        return CGPoint(x: frame.midX, y: frame.midY)
    }

    /// The reminder (`hint.again.sort`) once per visit, when the open basket got no card for
    /// `reminderDelay` and the child did not touch the screen meanwhile.
    private func armReminder() {
        idleGeneration += 1
        let generation = idleGeneration
        guard !reminded, session.playRemindersOn else { return }
        Task { @MainActor in
            try? await Task.sleep(for: Self.reminderDelay)
            guard idleGeneration == generation, !reminded, !showsDone, closing == nil, flying == nil, drag == nil else { return }
            reminded = true
            hint = .again
            speech?.play(hintUtterance(.again))
        }
    }

    // MARK: Baskets (designer §1, §2)

    private enum Role: Equatable {
        case open, done, waiting, finished
    }

    private func role(of index: Int) -> Role {
        if showsDone { return .finished }
        guard let open = shownOpen.flatMap({ groupIndex[$0] }) else { return .finished }
        if index == open { return .open }
        return index < open ? .done : .waiting
    }

    /// Where a basket stands in the stage (stage coordinates, bottoms on the stage's bottom).
    private func frame(of index: Int, width: CGFloat) -> CGRect {
        let look = layout
        let count = sort.groups.count
        switch role(of: index) {
        case .finished:
            let gap = look.finishedGap ?? OneBasketMetrics.finishedGap
            let w = min((width - gap * CGFloat(count - 1)) / CGFloat(count), look.finishedWidth ?? look.open.width * OneBasketMetrics.finishedScale)
            let h = w * OneBasketLayout.sheet.height / OneBasketLayout.sheet.width
            let total = w * CGFloat(count) + gap * CGFloat(count - 1)
            let x = (width - total) / 2 + CGFloat(index) * (w + gap)
            return CGRect(x: x, y: look.stage - h - OneBasketMetrics.finishedBottom, width: w, height: h)
        case .open:
            return CGRect(x: (width - look.open.width) / 2, y: look.stage - look.open.height, width: look.open.width, height: look.open.height)
        case .done, .waiting:
            let open = shownOpen.flatMap { groupIndex[$0] } ?? 0
            let left = role(of: index) == .done
            // Left column: the baskets done, the first done on top. Right: the next basket on top.
            let column = left ? Array(0..<open) : Array((open + 1)..<count)
            let place = column.firstIndex(of: index) ?? 0
            let fromBottom = column.count == 1 ? 0 : (column.count - 1 - place)
            let y = look.stage - look.mini.height - CGFloat(fromBottom) * (look.mini.height + OneBasketLayout.gap)
            let openX = (width - look.open.width) / 2
            let x = left ? max(0, openX - look.sideGap - look.mini.width) : min(width - look.mini.width, openX + look.open.width + look.sideGap)
            return CGRect(x: x, y: y, width: look.mini.width, height: look.mini.height)
        }
    }

    private func stage(width: CGFloat) -> some View {
        ZStack(alignment: .topLeading) {
            ForEach(Array(sort.groups.enumerated()), id: \.element.key) { index, group in
                let rect = frame(of: index, width: width)
                basket(group, index: index, role: role(of: index), size: rect.size)
                    .frame(width: rect.width, height: rect.height)
                    .position(x: rect.midX, y: rect.midY)
            }
        }
        .frame(width: width, height: layout.stage, alignment: .topLeading)
    }

    @ViewBuilder private func basket(_ group: SortGroup, index: Int, role: Role, size: CGSize) -> some View {
        let isClosed = role == .done || role == .finished || closing == group.key
        let cards = placed.filter { $0.group == group.key }.compactMap { sort.item($0.item) }
        let face = OneBasketFace(
            group: group, name: role == .open ? basketName(group) : nil, cards: role == .open ? cards : [],
            lidDown: isClosed, animatesLid: role == .open && closing == group.key && !reduced,
            mouthLit: role == .open && drag.map { $0.overOpen } == true, newCard: role == .open ? newCard : nil, flownIn: discsWithoutPop,
            // A card on its way in: the discs already make room for it (no jump when it lands).
            reserved: role == .open && flying != nil
        )
        .frame(width: OneBasketLayout.sheet.width, height: OneBasketLayout.sheet.height)
        .scaleEffect(size.height / OneBasketLayout.sheet.height, anchor: .topLeading)
        .frame(width: size.width, height: size.height, alignment: .topLeading)
        .opacity(role == .waiting ? OneBasketMetrics.waitingOpacity : 1)
        .modifier(BasketNod(trigger: landed[group.key, default: 0], reduced: reduced))
        let tag = OneBasketTag(text: "\(index + 1)/\(sort.groups.count)", size: tagSize(role))
        let seal = sealSize(role)
        Group {
            if role == .open {
                Button {
                    guard gate.acceptsTap(.groupChip, at: Self.now) else { return }
                    tapOpenBasket()
                } label: { face }
                    .buttonStyle(.paperPress)
                    .allowsHitTesting(touchOpen)
                    .accessibilityRepresentation {
                        Button { tapOpenBasket() } label: { openLabel(group, index: index, cards: cards) }
                            .accessibilityIdentifier("lesson.sort.basket.\(group.key)")
                    }
                    .accessibilityFocused($openFocused)
            } else {
                face
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel(smallLabel(group, index: index, done: isClosed))
                    .accessibilityAddTraits(.isImage)
                    .accessibilityIdentifier("lesson.sort.basket.\(group.key)")
            }
        }
        // Every role reports, under its own key: a basket's frame never stands in for another's.
        .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { basketFrames[group.key] = $0 }
        .overlay(alignment: .topTrailing) {
            if isClosed, let seal {
                Seal(icon: .check, size: seal, tone: .correct, animated: !reduced, delay: role == .open ? OneBasketMetrics.sealDelay : 0)
                    .offset(x: sealOffset(role).width, y: sealOffset(role).height)
                    .accessibilityHidden(true)
            }
        }
        .overlay(alignment: .topLeading) {
            tag.offset(x: tagOffset(role, height: size.height).width, y: tagOffset(role, height: size.height).height)
        }
    }

    private func basketName(_ group: SortGroup) -> (top: String, sub: String?) {
        showsSecond ? (group.label.en, group.label.vi) : (mode.name(group.label), nil)
    }

    private func tagSize(_ role: Role) -> CGFloat {
        switch role {
        case .open: 19
        case .finished: 17
        case .done, .waiting: 15
        }
    }

    private func tagOffset(_ role: Role, height: CGFloat) -> CGSize {
        switch role {
        case .open: CGSize(width: -10, height: 66 * height / OneBasketLayout.sheet.height)
        case .finished: CGSize(width: -4, height: -8)
        case .done, .waiting: CGSize(width: -6, height: -6)
        }
    }

    private func sealSize(_ role: Role) -> Seal.Size? {
        switch role {
        case .open: .large
        case .finished: .goal
        case .done: .medium
        case .waiting: nil
        }
    }

    private func sealOffset(_ role: Role) -> CGSize {
        switch role {
        case .open: CGSize(width: -6, height: 70)
        case .finished: CGSize(width: 6, height: 46)
        case .done, .waiting: CGSize(width: 6, height: 30)
        }
    }

    /// Designer §5: "Basket 2 of 3, open: Flies, has parakeet" / "…, no pictures yet". Names as
    /// `spokenName` (EN, then the name shown when it differs; Quyết định 20).
    private func openLabel(_ group: SortGroup, index: Int, cards: [SortItem]) -> Text {
        let name = mode.spokenName(group.label)
        let total = sort.groups.count
        if cards.isEmpty { return Text("lesson.play.a11y.basket_open_empty \(index + 1) \(total) \(name)", bundle: .main) }
        let names = cards.map { mode.spokenName($0.label) }.joined(separator: "; ")
        return Text("lesson.play.a11y.basket_open_with \(index + 1) \(total) \(name) \(names)", bundle: .main)
    }

    /// Designer §5: "Basket 1 of 3: Walks, done" / "Basket 3 of 3: Swims, not open yet".
    private func smallLabel(_ group: SortGroup, index: Int, done: Bool) -> Text {
        let name = mode.spokenName(group.label)
        let total = sort.groups.count
        return done
            ? Text("lesson.play.a11y.basket_done \(index + 1) \(total) \(name)", bundle: .main)
            : Text("lesson.play.a11y.basket_waiting \(index + 1) \(total) \(name)", bundle: .main)
    }

    private func tapOpenBasket() {
        hint = nil
        armReminder()
        if let utterance = session.tapOpenBasket() { speech?.play(utterance) }
        AccessibilityNotification.Announcement(bubbleAccessibility).post()
    }

    // MARK: Done (designer §2 "Màn xong")

    private var doneArrow: some View {
        ExplorerNextButton(label: "lesson.explorer.play.next") {
            guard gate.accepts(.quizArrow, at: Self.now) else { return }
            session.advance()
        }
        .frame(maxWidth: .infinity)
        .frame(height: OneBasketMetrics.arrowHeight)
        // The phone's grid inset only: on iPad the caller sets the width (280, SK-112 T6).
        .padding(.trailing, metrics.ipadZones == nil ? metrics.gridTrailingInset : 0)
        .allowsHitTesting(touchOpen)
        .accessibilityIdentifier("lesson.play.done")
        .motion(Tokens.Motion.Preset.rise, delay: OneBasketMetrics.arrowDelay)
    }

    // MARK: Shelf (designer §1)

    private func isPlaced(_ key: String) -> Bool { placed.contains { $0.item == key } }

    private var shelf: some View {
        let look = layout
        let gap = look.shelfGap ?? PlayShelfLayout.gapOneBasket
        // iPad (SK-112 C): fixed cells, the grid as wide as its columns (centred by the caller).
        let item: GridItem = look.cellWidth.map { GridItem(.fixed($0), spacing: gap) } ?? GridItem(.flexible(), spacing: gap)
        let columns = Array(repeating: item, count: look.columns)
        return LazyVGrid(columns: columns, spacing: gap) {
            ForEach(Array(session.sortShelfItems.enumerated()), id: \.element.key) { index, item in
                card(item, cell: look.cell)
                    .reveal(order: index + 3, step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .fixedSize(horizontal: look.cellWidth != nil, vertical: false)
        // SK-112 T11: the phone's room for the cells' shadow only; the fixed iPad grid stays centred.
        .padding(.trailing, metrics.ipadZones == nil ? metrics.gridTrailingInset : 0)
        .transition(.opacity.animation(reduced ? nil : .easeOut(duration: OneBasketMetrics.shelfFade)))
    }

    @ViewBuilder private func card(_ item: SortItem, cell: CGFloat) -> some View {
        let shape = RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
        if isPlaced(item.key) {
            shape.fill(Tokens.Role.surfaceSunken)
                .paperShadow(Tokens.Shadow.sunken, in: shape)
                .frame(maxWidth: .infinity, minHeight: cell, maxHeight: cell)
                .accessibilityHidden(true)
        } else {
            let lit = session.sortLitCards.contains(item.key)
            let away = flying?.key == item.key || drag?.key == item.key
            let picture = metrics.ipadZones != nil ? OneBasketMetrics.pictureIPad
                : (metrics.isRegular ? OneBasketMetrics.pictureRegular : (layout.columns == 2 ? OneBasketMetrics.picture : OneBasketMetrics.pictureDense))
            Button {
                guard touchOpen, gate.acceptsTap(.shelfCell, at: Self.now) else { return }
                tap(item)
            } label: {
                ContentPicture(image: item.image, color: nil, size: min(picture, cell - 2 * Tokens.Space.s8), box: .fillWidth)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s6, style: .continuous))
                    .opacity(refusedKey == item.key ? OneBasketMetrics.refusedPicture : 1)
                    .padding(Tokens.Space.s6)
                    .frame(maxWidth: .infinity, minHeight: cell, maxHeight: cell)
            }
            .buttonStyle(OneBasketCardStyle(refused: refusedKey == item.key, lit: lit))
            .offset(y: lit ? -OneBasketMetrics.litLift : 0)
            // SK-084 §2.4: the lit cards take bậc 2's paper and lift and bounce bậc 1 once (no
            // loop: several cards may be lit); Reduce Motion: no bounce.
            .choiceHintBounce(.soft, trigger: lit ? litBounces : 0)
            .zIndex(lit ? 1 : 0)
            .keyframeAnimator(initialValue: CGSize.zero, trigger: hops[item.key, default: 0]) { view, offset in
                view.offset(offset)
            } keyframes: { _ in
                let toward = hopDirection(item.key)
                KeyframeTrack {
                    CubicKeyframe(.zero, duration: 0.01)
                    CubicKeyframe(CGSize(width: toward * OneBasketMetrics.hop.width, height: -OneBasketMetrics.hop.height), duration: 0.15)
                    SpringKeyframe(.zero, duration: 0.28)
                }
            }
            .animation(reduced ? nil : .easeOut(duration: OneBasketMetrics.litFade), value: lit)
            // Away (dragged or flying): a hole covers it; the card stays under it so its drag
            // gesture is never cut off (an invisible view takes no touches).
            .overlay {
                if away {
                    shape.fill(Tokens.Role.surfaceSunken).paperShadow(Tokens.Shadow.sunken, in: shape).allowsHitTesting(false)
                }
            }
            .onGeometryChange(for: CGRect.self) { $0.frame(in: .named(PlayDragMetrics.space)) } action: { cellFrames[item.key] = $0 }
            .simultaneousGesture(dragGesture(item.key), including: (touchOpen && drag == nil) || drag?.key == item.key ? .all : .subviews)
            // SK-054: the card's name only, never its basket. SK-084 tester 29/11 finding 6: a
            // lit card (two wrong tries) says "Answer" as its value, like the right card of bậc 2.
            .accessibilityLabel(Text(verbatim: mode.spokenName(item.label)))
            .accessibilityValue(lit ? ChoiceHintLook.accessibilityHint(.strong) : Text(verbatim: ""))
            .accessibilityHint(Text("lesson.play.a11y.sort_into_open", bundle: .main))
            .accessibilityIdentifier("lesson.shelf.\(item.key)")
        }
    }

    /// The hop goes towards the open basket: right for a card on the left half, left otherwise.
    private func hopDirection(_ key: String) -> CGFloat {
        guard let frame = cellFrames[key], let open = openFrame else { return 0 }
        return frame.midX < open.midX ? 1 : -1
    }

    // MARK: Moves

    private func tap(_ item: SortItem) {
        hint = nil
        armReminder()
        guard let preview = session.sortPreview(.pick(item.key)) else { return }
        if Self.goesIn(preview.message) {
            lockTouches()
            if reduced || cellFrames[item.key] == nil || openFrame == nil {
                answer(.pick(item.key))
                settleTouches()
            } else {
                let home = cellFrames[item.key]!
                let start = CGPoint(x: home.midX, y: home.midY)
                flyIn(Flying(key: item.key, home: home, location: start), from: start, scale: 1, tilt: 0,
                      duration: PlayDragMetrics.flight(isRegular: metrics.isRegular)) { answer(.pick(item.key)) }
            }
        } else {
            answer(.pick(item.key))
        }
    }

    private static func goesIn(_ message: SortMessage) -> Bool {
        switch message {
        case .placed, .groupDone, .done: true
        default: false
        }
    }

    /// One move through the engine, then what the screen says and shows.
    private func answer(_ move: SortAction) {
        guard let state = session.sortMove(move) else { return }
        switch state.message {
        case .placed(let key):
            showNewCard(key)
            say(state)
        case .groupDone(let group):
            if case .pick(let key) = move { showNewCard(key) } else if case .drag(let key, _) = move { showNewCard(key) }
            say(state)
            close(group, last: false)
        case .done:
            if case .pick(let key) = move { showNewCard(key) } else if case .drag(let key, _) = move { showNewCard(key) }
            say(state)
            // SK-071 tester 29/11: no silent "" (no basket would match, the lid would not fall).
            guard let group = shownOpen ?? state.placed.last?.group else {
                Self.log.error("baskets done with no basket to close")
                return
            }
            close(group, last: true)
        case .wrong(let key):
            refuse(key, state: state)
        default:
            if let utterance = session.sortOneBasketUtterance(state) { speech?.play(utterance) }
        }
    }

    private func say(_ state: SortState) {
        if let utterance = session.sortOneBasketUtterance(state) { speech?.play(utterance) }
        let text: String? = switch state.message {
        case .placed(let key): sort.item(key).map { mode.spokenName($0.label) }
        case .groupDone: mode.sentence(SortAppLine.groupDone())
        case .done: mode.sentence(sort.messages.done)
        default: nil
        }
        if let text { AccessibilityNotification.Announcement(text).post() }
    }

    /// Wrong: the card hops towards the basket and back (440 ms), then the folded corner and the
    /// faded picture for 900 ms, and the feedback starts (designer §4, option A). Reduce Motion:
    /// no hop, the mark and the feedback at once.
    private func refuse(_ key: String, state: SortState) {
        let utterance = session.sortOneBasketUtterance(state)
        let feedback = session.sortOneBasketLine
        let mark = {
            refusedKey = key
            refusedCount += 1
            let count = refusedCount
            if let utterance { speech?.play(utterance) }
            if case .line(let spoken)? = feedback { AccessibilityNotification.Announcement(mode.sentence(spoken)).post() }
            Task { @MainActor in
                try? await Task.sleep(for: .seconds(PlayDragMetrics.refusedFlash))
                if refusedCount == count { refusedKey = nil }
            }
        }
        if reduced {
            mark()
        } else {
            hops[key, default: 0] += 1
            Task { @MainActor in
                try? await Task.sleep(for: .seconds(OneBasketMetrics.hopDuration))
                mark()
            }
        }
    }

    private func showNewCard(_ key: String) {
        if let group = sort.items.first(where: { $0.key == key })?.group { landed[group, default: 0] += 1 }
        newCard = key
        newCardCount += 1
        let count = newCardCount
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(SortBasketLook.newRing))
            if newCardCount == count { newCard = nil }
        }
    }

    /// A full basket (designer §4): the last disc pops, 200 ms, the lid falls (280) and the seal
    /// stamps; the praise plays; then, once it is said (+300, at least 1200 after the lid), the
    /// baskets move (480) and the next one asks for its cards. The last basket: the lid and the
    /// seal, then the three baskets in a row and the arrow. Touches stay locked meanwhile.
    private func close(_ group: String, last: Bool) {
        lockTouches()
        heldOpen = group
        Task { @MainActor in
            if !reduced { try? await Task.sleep(for: .seconds(OneBasketMetrics.lidWait)) }
            closing = group
            let lidStart = Self.now
            if last {
                if !reduced { try? await Task.sleep(for: .seconds(OneBasketMetrics.lidFall + OneBasketMetrics.sealDelay + 0.3)) }
                withAnimation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: OneBasketMetrics.move)) {
                    heldOpen = nil
                    closing = nil
                }
                settleTouches()
                return
            }
            // Wait for the praise to end (at most a few seconds), then 300 ms.
            let deadline = lidStart + OneBasketMetrics.praiseMost
            try? await Task.sleep(for: .seconds(0.25))
            while speech?.speaking != nil, Self.now < deadline { try? await Task.sleep(for: .seconds(0.1)) }
            let waited = Self.now - lidStart
            let rest = max(OneBasketMetrics.afterPraise, OneBasketMetrics.lidToMoveLeast - waited)
            try? await Task.sleep(for: .seconds(reduced ? OneBasketMetrics.afterPraise : rest))
            withAnimation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: OneBasketMetrics.move)) {
                closing = nil
                heldOpen = nil
            }
            if !reduced { try? await Task.sleep(for: .seconds(OneBasketMetrics.move)) }
            if let utterance = session.sortOpenNextBasket() { speech?.play(utterance) }
            AccessibilityNotification.Announcement(bubbleAccessibility).post()
            openFocused = true
            settleTouches()
            armReminder()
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

    // MARK: Fly and drag (SK-073 B: the page fits, a drag starts at once after 12 pt)

    /// Where the next card lands: its disc's slot in the open basket's mouth (the slot after
    /// the cards already in), in the step's space, and the disc's side there.
    private var landing: (point: CGPoint, side: CGFloat)? {
        guard let openFrame, let open = shownOpen else { return nil }
        let count = placed.filter { $0.group == open }.count
        let scale = openFrame.height / OneBasketLayout.sheet.height
        let slot = OneBasketFace.discCenter(index: count, count: count + 1)
        return (CGPoint(x: openFrame.minX + slot.x * scale, y: openFrame.minY + slot.y * scale), OneBasketFace.discSide * scale)
    }

    /// Duy 30/11: one arc from `from` into the slot of the open basket's mouth (`flight`, ease-in-
    /// out), then `then` (the move), then the touches settle. Duy 07/12: the arc runs on a
    /// `FlightClock` driven by the drawn frames (`FlightFrames`), not a `withAnimation` 16 ms after
    /// the card appeared: its first frame is always the card where it was, no frame skips a
    /// stretch of the arc, and the frame that reaches the slot lands it.
    private func flyIn(_ card: Flying, from start: CGPoint, scale: CGFloat, tilt: Double, duration: Double,
                       then: @escaping () -> Void) {
        guard let landing else {
            flying = nil
            then()
            settleTouches()
            return
        }
        var card = card
        card.location = landing.point
        card.launch = start
        card.launchScale = scale
        card.launchTilt = tilt
        card.landScale = min(1, landing.side / max(card.home.width, 1))
        card.progress = 0
        let key = card.key
        flightNumber += 1
        let flight = flightNumber
        // SK-089 L6: lands once, by the clock's last frame or by a timer if no frame is drawn.
        let land = {
            guard onScreen, landedFlight < flight else { return }
            landedFlight = flight
            flying = nil
            flownIn.insert(key)
            then()
            settleTouches()
        }
        card.clock = FlightClock(duration: duration, onFinish: land)
        flying = card
        Task { @MainActor in
            try? await Task.sleep(for: .seconds(PlayDragMetrics.flightFallback(duration: duration)))
            land()
        }
    }

    private func dragGesture(_ key: String) -> some Gesture {
        DragGesture(minimumDistance: PlayDragMetrics.dragStart, coordinateSpace: .named(PlayDragMetrics.space))
            .updating($movedTouch) { _, moved, _ in moved = true }
            .onChanged { value in
                guard touchOpen || drag?.key == key, flying == nil else { return }
                if drag == nil {
                    guard let home = cellFrames[key] else { return }
                    hint = nil
                    lockTouches()
                    drag = Flying(key: key, home: home, location: value.location)
                }
                guard drag?.key == key, drag?.ending == false else { return }
                drag?.location = value.location
                drag?.overOpen = openFrame.map { $0.insetBy(dx: -SortDropTarget.outset, dy: -SortDropTarget.outset).contains(value.location) } ?? false
            }
            .onEnded { _ in
                gate.fingerUp(at: Self.now)
                endDrag(key)
            }
    }

    /// The finger is up (or the gesture was cancelled, see `movedTouch`): the dragged card goes
    /// into the open basket, or home.
    private func endDrag(_ key: String) {
                guard var current = drag, current.key == key, !current.ending else { return }
                current.ending = true
                drag = current
                gate.dropped(at: Self.now, reduceMotion: reduced)
                armReminder()
                guard current.overOpen, let open = state?.currentGroup else {
                    // Outside, or on a small basket: home, nothing said, not a mistake.
                    session.sortMove(.drag(key, to: nil))
                    slideHome()
                    return
                }
                let move = SortAction.drag(key, to: open)
                guard let preview = session.sortPreview(move) else { slideHome(); return }
                if Self.goesIn(preview.message) {
                    if reduced {
                        drag = nil
                        answer(move)
                        settleTouches()
                    } else {
                        let scale = current.overOpen ? PlayDragMetrics.overTrayScale : PlayDragMetrics.liftScale
                        drag = nil
                        flyIn(current, from: current.location, scale: scale, tilt: PlayDragMetrics.liftTilt,
                              duration: PlayDragMetrics.flightFromDrop) { answer(move) }
                    }
                } else {
                    slideHome { answer(move) }
                }
    }

    /// Back to its cell (280 ms); `then` once it is home. Reduce Motion: home at once.
    private func slideHome(then: (() -> Void)? = nil) {
        guard let current = drag else { then?(); return }
        guard !reduced else {
            drag = nil
            settleTouches()
            then?()
            return
        }
        drag?.overOpen = false
        withAnimation(.timingCurve(0.2, 0.8, 0.2, 1, duration: PlayDragMetrics.slideBack)) {
            drag?.location = CGPoint(x: current.home.midX, y: current.home.midY)
        } completion: {
            drag = nil
            settleTouches()
            then?()
        }
    }

    @ViewBuilder private var floating: some View {
        if let current = drag ?? flying, let item = sort.item(current.key) {
            let shape = RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
            // Held: at the finger (progress 0, from = to). Flying: along the arc (`FlightPath`).
            // One modifier for both, so the card keeps its identity from the drop to the landing.
            // Duy 07/12: flying, the progress comes from the card's `FlightClock`, frame by frame.
            let held = current.overOpen ? PlayDragMetrics.overTrayScale : PlayDragMetrics.liftScale
            FlightFrames(clock: current.clock, still: current.progress) { progress in
                ContentPicture(image: item.image, color: nil, size: current.home.height - 2 * Tokens.Space.s8, box: .fillWidth)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s6, style: .continuous))
                    .padding(Tokens.Space.s6)
                    .frame(width: current.home.width, height: current.home.height)
                    .background(shape.fill(Tokens.Role.surfacePaper))
                    .paperShadow(Tokens.Shadow.offsetAccent, in: shape)
                    .modifier(FlightPath(progress: progress, from: current.launch ?? current.location, to: current.location,
                                         fromScale: current.launch == nil ? held : current.launchScale,
                                         toScale: current.launch == nil ? held : current.landScale,
                                         fromTilt: current.launch == nil ? PlayDragMetrics.liftTilt : current.launchTilt))
                    .position(current.location)
            }
            .allowsHitTesting(false)
            .accessibilityHidden(true)
        }
    }
}

/// A card dragged or flying into the open basket.
struct Flying: Equatable {
    let key: String
    let home: CGRect
    var location: CGPoint
    var overOpen = false
    /// The drop is being answered (home or into the basket): ending it again does nothing.
    var ending = false
    /// Flying into the open basket (Duy 30/11): where it set off, its scale and tilt there, its
    /// scale on landing (the disc's size), and how far along the arc (0 → 1, animated).
    /// `location` is then the landing point. `nil` while held under the finger.
    var launch: CGPoint?
    var launchScale: CGFloat = 1
    var launchTilt: Double = 0
    var landScale: CGFloat = 1
    var progress: CGFloat = 0
    /// Duy 07/12: the flight's clock (set while flying in): the arc's progress, frame by frame.
    var clock: FlightClock?
}

/// Numbers of the one-basket screen (designer 28–29/11 §1–§4).
enum OneBasketMetrics {
    static let bubbleRadius: CGFloat = 22
    /// The bubble's tail corner, bottom left, towards the mascot.
    static let bubbleTailRadius: CGFloat = 6
    static let badge: CGFloat = 48
    static let badgeGlyph: CGFloat = 26
    static let badgeOffset = CGSize(width: 10, height: -14)
    /// The bubble's paddings around its lines: on the phone the speaker pokes out of the top
    /// right corner (30 on the right), on iPad it sits inside on the right (SK-112 T8).
    static func bubbleInsets(ipad: Bool) -> EdgeInsets {
        EdgeInsets(top: 10, leading: 14, bottom: 10, trailing: ipad ? badge + 2 * Tokens.Space.s12 : 30)
    }
    /// EN 18/22 bold; VI 14/18.5 (designer §1).
    static let firstLine = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 18, weight: Tokens.FontWeight.textBold, lineHeight: 22.0 / 18.0, letterSpacing: 0, textCase: nil
    )
    static let secondLine = Tokens.Typography(
        family: Tokens.FontFamily.text, size: 14, weight: Tokens.FontWeight.textRegular, lineHeight: 18.5 / 14.0, letterSpacing: 0, textCase: nil
    )
    /// The basket's name on its slip in the bubble: Phudu 900.
    static let chip = Tokens.Typography(
        family: Tokens.FontFamily.display, size: 18, weight: Tokens.FontWeight.displayBlack, lineHeight: 1.1, letterSpacing: 0, textCase: nil
    )
    /// Waiting baskets fade to 45 % (the slip `n/N` does not).
    static let waitingOpacity: Double = 0.45
    static let picture: CGFloat = 96
    static let pictureDense: CGFloat = 80
    static let pictureRegular: CGFloat = 120
    /// SK-112 C: the picture in a `190 × 180` iPad cell (canvas `min(w − 30, h − 24)`).
    static let pictureIPad: CGFloat = 156
    static let refusedPicture: Double = 0.45
    static let litLift: CGFloat = 6
    /// The lit card's colour and lift (designer §4: 160 / 220 ms).
    static let litFade: Double = 0.2
    static let hop = CGSize(width: 30, height: 30)
    static let hopDuration: Double = 0.44
    static let lidWait: Double = 0.58
    static let lidFall: Double = 0.28
    static let sealDelay: Double = 0.4
    static let praiseMost: Double = 5
    static let afterPraise: Double = 0.3
    static let lidToMoveLeast: Double = 1.2
    static let move: Double = 0.48
    static let shelfFade: Double = 0.16
    static let arrowHeight: CGFloat = 84
    static let arrowDelay: Double = 0.16
    /// The done row: 110 × 174 on 350 (× 0.58 of the open basket), 10 apart, 8 above the bottom.
    static let finishedScale: CGFloat = 0.58
    static let finishedGap: CGFloat = 10
    static let finishedBottom: CGFloat = 8
}

/// The cards of the one-basket shelf: paper; lit (designer §4: two wrong taps in the basket)
/// vàng hoè nhạt on a vàng hoè layer 7 below; a wrong tap shows the folded corner of SK-044
/// (`PaperChoiceStyle(.wrong)`).
struct OneBasketCardStyle: ButtonStyle {
    let refused: Bool
    let lit: Bool

    func makeBody(configuration: Configuration) -> some View {
        if refused {
            return AnyView(PaperChoiceStyle(state: .wrong).makeBody(configuration: configuration))
        } else if lit {
            let shape = RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
            return AnyView(
                configuration.label
                    // SK-084 tester 29/11 finding 7: the hint's role colours, as `ChoiceHintLook`.
                    .background(shape.fill(ChoiceHintLook.fill(.strong, reduced: false) ?? Tokens.Role.feedbackMissed))
                    .background(shape.fill(ChoiceHintLook.strongUnder).offset(y: OneBasketMetrics.litUnder))
                    .paperDropShadow(Tokens.Shadow.dropSheet)
                    .scaleEffect(configuration.isPressed ? 0.97 : 1)
            )
        } else {
            return AnyView(PaperChoiceStyle(state: .idle).makeBody(configuration: configuration))
        }
    }
}

extension OneBasketMetrics {
    static let litUnder: CGFloat = 7
    /// The discs make room for a card on its way in.
    static let discShift: Double = 0.24
}

/// The slip `n/N` on a basket: light paper, tag radius, tilted −2°, never faded.
struct OneBasketTag: View {
    let text: String
    let size: CGFloat

    var body: some View {
        Text(verbatim: text)
            .typography(Tokens.Typography(family: Tokens.FontFamily.display, size: size, weight: Tokens.FontWeight.displayBold,
                                          lineHeight: 1.1, letterSpacing: 0, textCase: nil), fixedBox: true)
            .foregroundStyle(Tokens.Role.textPrimary)
            .padding(EdgeInsets(top: 3, leading: 7, bottom: 2, trailing: 7))
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.dropTag, cornerRadius: Tokens.Radius.tag)
            .rotationEffect(.degrees(-2))
            .fixedSize()
            .accessibilityHidden(true)
    }
}

/// A basket drawn on its 190 × 300 sheet (designer §2), scaled by the screen: the mouth (oval
/// 186 × 44 at y 50, giấy lõm đậm), the discs of the cards in it, the body in the group's colour
/// from y 50 with a front rim 10 high (group colour under than tre 20 %) and a band 8 % darker at
/// the bottom, the sample photo on light paper (140 × 112 at 25, 86), the name (y 204–262); a lid
/// once full. No stroke.
struct OneBasketFace: View {
    let group: SortGroup
    /// EN on top and VI under it (both languages), or one line; `nil` on the small baskets.
    let name: (top: String, sub: String?)?
    var cards: [SortItem] = []
    var lidDown = false
    var animatesLid = false
    var mouthLit = false
    var newCard: String?
    /// SK-090 (2): cards that arrived by a flight (no `pop`, the card already shrank to the disc).
    var flownIn: Set<String> = []
    /// A card is flying in: the discs already stand where they will be with it (its slot, the
    /// last, stays empty until it lands), so nothing jumps sideways when it goes in.
    var reserved = false

    private static let dip: CGFloat = 22
    /// A disc: the picture 44 on a paper ring, 54 across, centred 33 below the sheet's top.
    static let discSide: CGFloat = 54
    private static let discPicture: CGFloat = 44
    private static let discMidY: CGFloat = 6 + 27

    /// The centre of disc `index` of `count`, on the 190 × 300 sheet: a centred row, overlapping
    /// 14 (two or three discs) or 22 (four or more), as the row was laid out before.
    static func discCenter(index: Int, count: Int) -> CGPoint {
        let overlap: CGFloat = count >= 4 ? 22 : (count > 1 ? 14 : 0)
        let step = discSide - overlap
        let total = discSide + step * CGFloat(max(count - 1, 0))
        let x = (OneBasketLayout.sheet.width - total) / 2 + discSide / 2 + step * CGFloat(index)
        return CGPoint(x: x, y: discMidY)
    }
    private var deep: Color { Tokens.Palette.thanTre.opacity(0.2) }
    @ReducedMotion private var reduced

    var body: some View {
        ZStack(alignment: .topLeading) {
            Ellipse()
                .fill(mouthLit ? Tokens.Palette.vangHoeLight : Tokens.Palette.giayLomDeep)
                .paperShadow(Tokens.Shadow.sunken, in: Ellipse())
                .frame(width: 186, height: 44)
                .offset(x: 2, y: 28)
            Ellipse()
                .fill(Tokens.Palette.giayLomDeep)
                .overlay(Ellipse().fill(Tokens.Palette.thanTre.opacity(0.1)))
                .frame(width: 164, height: 30)
                .offset(x: 13, y: 39)
            if !cards.isEmpty {
                discs.opacity(lidDown ? 0 : 1).animation(reduced ? nil : .easeOut(duration: 0.12), value: lidDown)
            }
            bodySheet.offset(y: 28)
            if lidDown { lid }
        }
        .frame(width: OneBasketLayout.sheet.width, height: OneBasketLayout.sheet.height, alignment: .topLeading)
    }

    private var discs: some View {
        let slots = cards.count + (reserved ? 1 : 0)
        return ZStack(alignment: .topLeading) {
            ForEach(Array(cards.enumerated()), id: \.element.key) { index, card in
                ContentPicture(image: card.image, color: nil, size: Self.discPicture)
                    .frame(width: Self.discPicture, height: Self.discPicture)
                    .clipShape(Circle())
                    .frame(width: Self.discSide, height: Self.discSide)
                    .background(Circle().fill(Tokens.Role.surfacePaper))
                    .paperShadow(newCard == card.key ? Tokens.Shadow.offsetCorrect : Tokens.Shadow.dropTag, in: Circle())
                    .modifier(DiscArrival(flew: flownIn.contains(card.key)))
                    .position(Self.discCenter(index: index, count: slots))
            }
        }
        .frame(width: OneBasketLayout.sheet.width, height: OneBasketLayout.sheet.height, alignment: .topLeading)
        // The discs slide to their new places while the card flies (Reduce Motion: at once).
        .animation(reduced ? nil : .easeInOut(duration: OneBasketMetrics.discShift), value: slots)
    }

    private var bodySheet: some View {
        let shape = SortBasketBody(dip: Self.dip)
        return ZStack(alignment: .topLeading) {
            shape.fill(group.color.color)
            OneBasketRim(dip: Self.dip, height: 10).fill(deep)
            Rectangle()
                .fill(Tokens.Palette.thanTre.opacity(SortBasketLook.bandOpacity))
                .frame(height: SortBasketLook.band)
                .frame(maxHeight: .infinity, alignment: .bottom)
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .fill(Tokens.Role.surfacePaper)
                .paperShadow(Tokens.Shadow.paper2, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                .frame(width: 140, height: 112)
                .offset(x: 25, y: 86 - 28)
            ContentPicture(image: group.image, color: nil, size: 104, box: .fillWidth)
                .frame(width: 132, height: 104)
                .clipShape(RoundedRectangle(cornerRadius: 8, style: .continuous))
                .offset(x: 29, y: 90 - 28)
            if let name {
                VStack(spacing: 1) {
                    Text(verbatim: name.top)
                        .typography(Tokens.Typography.titleL, fixedBox: true)
                    if let sub = name.sub {
                        Text(verbatim: sub)
                            .typography(Tokens.Typography(family: Tokens.FontFamily.text, size: 15, weight: Tokens.FontWeight.textBold,
                                                          lineHeight: 1.2, letterSpacing: 0, textCase: nil), fixedBox: true)
                    }
                }
                .lineLimit(1)
                .minimumScaleFactor(0.6)
                .multilineTextAlignment(.center)
                .foregroundStyle(group.color.textColor)
                .frame(width: 174, height: 58)
                .offset(x: 8, y: 204 - 28)
            }
        }
        .frame(width: OneBasketLayout.sheet.width, height: OneBasketLayout.sheet.height - 28, alignment: .topLeading)
        .clipShape(shape)
        .paperDropShadow(Tokens.Shadow.dropSheet)
    }

    /// The lid (designer §2): oval 196 × 50 under (group colour, darker), oval 180 × 40 on top,
    /// a knob 38 × 16; it falls from −36, faded → clear, in 280 ms.
    private var lid: some View {
        ZStack(alignment: .topLeading) {
            Ellipse().fill(group.color.color).overlay(Ellipse().fill(deep))
                .frame(width: 196, height: 50).offset(x: -3, y: 23)
                .paperDropShadow(Tokens.Shadow.dropSheet)
            Ellipse().fill(group.color.color)
                .frame(width: 180, height: 40).offset(x: 5, y: 21)
                .paperDropShadow(Tokens.Shadow.dropTag)
            Capsule().fill(group.color.color).overlay(Capsule().fill(deep))
                .frame(width: 38, height: 16).offset(x: 76, y: 20)
                .paperDropShadow(Tokens.Shadow.dropTag)
        }
        .modifier(LidFall(animated: animatesLid))
    }
}

/// The lid falls once when it appears (280 ms, from −36, faded → clear).
private struct LidFall: ViewModifier {
    let animated: Bool
    @State private var down = false

    func body(content: Content) -> some View {
        content
            .offset(y: animated && !down ? -36 : 0)
            .opacity(animated && !down ? 0 : 1)
            .onAppear {
                guard animated else { return }
                withAnimation(.timingCurve(0.2, 0.8, 0.2, 1, duration: OneBasketMetrics.lidFall)) { down = true }
            }
    }
}

/// The front rim: the lower half of the mouth's oval, `height` deep.
struct OneBasketRim: Shape {
    let dip: CGFloat
    let height: CGFloat

    func path(in rect: CGRect) -> Path {
        var path = Path()
        let w = rect.width, k: CGFloat = 0.5523
        let top = rect.minY + dip
        path.move(to: CGPoint(x: rect.minX, y: top))
        path.addCurve(to: CGPoint(x: rect.minX + w / 2, y: top + dip),
                      control1: CGPoint(x: rect.minX, y: top + k * dip),
                      control2: CGPoint(x: rect.minX + w / 2 - k * w / 2, y: top + dip))
        path.addCurve(to: CGPoint(x: rect.maxX, y: top),
                      control1: CGPoint(x: rect.minX + w / 2 + k * w / 2, y: top + dip),
                      control2: CGPoint(x: rect.maxX, y: top + k * dip))
        path.addLine(to: CGPoint(x: rect.maxX, y: top + height))
        path.addCurve(to: CGPoint(x: rect.minX + w / 2, y: top + dip + height),
                      control1: CGPoint(x: rect.maxX, y: top + height + k * dip),
                      control2: CGPoint(x: rect.minX + w / 2 + k * w / 2, y: top + dip + height))
        path.addCurve(to: CGPoint(x: rect.minX, y: top + height),
                      control1: CGPoint(x: rect.minX + w / 2 - k * w / 2, y: top + dip + height),
                      control2: CGPoint(x: rect.minX, y: top + height + k * dip))
        path.closeSubpath()
        return path
    }
}

#if DEBUG
/// `-SKPlayProbe YES`: the basket drawn big, the engine's open basket, the basket closing and
/// whether the done row shows (`lesson.play.sort.stage`, value JSON), for the UI tests.
private struct OneBasketProbe: View {
    let open: String?
    let engineOpen: String?
    let closing: String?
    let done: Bool

    var body: some View {
        let value = "{\"open\":\"\(open ?? "")\",\"engine\":\"\(engineOpen ?? "")\",\"closing\":\"\(closing ?? "")\",\"done\":\(done)}"
        Text(verbatim: " ")
            .font(.system(size: 1))
            .frame(width: 1, height: 1)
            .opacity(0.01)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text(verbatim: "play probe"))
            .accessibilityValue(Text(verbatim: value))
            .accessibilityIdentifier("lesson.play.sort.stage")
            .offset(y: 2)
    }
}
#endif
