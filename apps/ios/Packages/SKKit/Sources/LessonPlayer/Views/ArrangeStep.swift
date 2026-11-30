import AudioKit
import ContentModel
import DesignSystem
import LessonEngine
import OSLog
import Profiles
import SwiftUI

/// SK-080 đợt 1 · Chơi `arrange_board` (designer đợt 0, canvas `Explorer-Arrange-*`,
/// `Discoverer-Arrange-*`): the header (Discoverer: "+10 XP"), the message row, the board
/// (`ArrangeBoardView`) and its bank; under it the check button (Discoverer) or, once done, the
/// arrow to Quiz.
///
/// - Explorer `one_slot_at_a_time`: the bubble says `messages.start`; a right card says its name;
///   a wrong one hops back and the mascot reads its `feedback` (Explorer always reads, SK-084);
///   the last place right: `messages.done`, the arrow takes the bank's place. No check button.
/// - Discoverer `check_all`: place and swap, then check (the arrow button, dim until the board is
///   full: VoiceOver "Done, check", "put every card first"). A check with places wrong: the right
///   places lock, the others go back; the mascot says "Not every card is right yet. Try again."
///   (E1d: the line has a clip), the speaker turns vàng hoè ("Listen to the hint") and reads the
///   `feedback` of the cards that went back (not by itself, B4.1). Out of checks: the right cards
///   show, "Here is where each card goes. Look closely."
/// - Sizes: `ArrangeFit` from the page's height (designer 29/11 chiều A), so `cycle` / `stack`
///   fit iPhone 16 (719) and 5–6 places on a `row` make a two-row snake.
///   Done either way: `messages.done` (or the reveal line), the chip stamps, the arrow to Quiz.
/// - The voice opens with `autoplayUtterance(.play)`; Reduce Motion: no hop, no lift, no pop.
struct ArrangeStep<Header: View>: View {
    let session: LessonSession
    let arrange: ArrangeBoard
    @ViewBuilder let header: Header

    @State private var selected: String?
    @State private var refused: String?
    /// Counts wrong touches, so the dim of `refused` restarts when the same card goes wrong
    /// twice in a row (tester 29/11 tối, item 4).
    @State private var refusals = 0
    @State private var hops: [String: Int] = [:]
    /// Discoverer: what the speaker reads after a check with places wrong.
    @State private var returnedHint: Utterance?
    @State private var checks = 0
    /// Designer 29/11 chiều A: the page's height for the content (the board fits it).
    @State private var pageHeight: CGFloat?
    @Environment(\.speechPlayer) private var speech
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.ageGroup) private var ageGroup
    @ReducedMotion private var reduced

    private static var log: Logger { Logger(subsystem: "vn.sciencekids.app", category: "lesson") }

    private var mode: LanguageMode { session.languageMode }
    private var state: ArrangeState? { session.arrangeState }
    private var done: Bool { state?.done == true }
    private var oneAtATime: Bool { session.arrangeOneAtATime }
    private var layout: PlayLayout { PlayLayout.of(ageGroup) }
    private var showsSecond: Bool { session.showsSecondLanguage }
    private var boardFull: Bool {
        guard let state else { return false }
        return state.placed.count == arrange.board.slots.count
    }

    /// The sizes that fit the page (iPhone); iPad keeps the canvas sizes (`nil`).
    private var fit: ArrangeFit? {
        guard !metrics.isRegular else { return nil }
        let board = arrange.board
        return ArrangeFit.of(height: pageHeight, layout: board.layout.rawValue, slotCount: board.slots.count,
                             bankCount: board.bankCards.count, isExplorer: session.isExplorer,
                             named: !board.arrows.isEmpty, ticks: !(board.axis?.ticks ?? []).isEmpty)
    }

    private var mood: ExplorerMood {
        switch state?.message {
        case .done?: .happy
        case .wrong?, .checkPartial?, .revealed?: .think
        default: .talk
        }
    }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: ArrangeFit.gap(isExplorer: session.isExplorer)) {
                header
                    .frame(minHeight: session.isExplorer ? ArrangeFit.Explorer.header : ArrangeFit.Discoverer.header)
                    .reveal(order: 0)
                message.reveal(order: 1)
                if let state {
                    ArrangeBoardView(
                        board: arrange.board, bank: done ? [] : session.arrangeBankCards, state: state, oneAtATime: oneAtATime,
                        litSlot: session.arrangeLitSlot, reveal: state.revealed, editable: !done, mode: mode, title: arrange.prompt,
                        refused: refused, hops: hops, fit: fit, selected: $selected,
                        onCard: tapCard, onPlace: { move(.place($0, to: $1)) }, onTake: { move(.take($0)) }
                    )
                    .reveal(order: 2)
                }
                if done {
                    ExplorerNextButton(label: "lesson.explorer.play.next") { session.advance() }
                        .frame(maxWidth: .infinity)
                        .frame(height: layout.arrow.height)
                        .padding(.trailing, metrics.gridTrailingInset)
                        .accessibilityIdentifier("lesson.play.done")
                        .transition(reduced ? .identity : .scale.combined(with: .opacity))
                } else if !oneAtATime {
                    checkButton
                }
            }
            .animation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: 0.28), value: done)
        }
        // The page's height without the screen's paddings (as `SortStep`, SK-079 B).
        .onGeometryChange(for: CGFloat.self) { proxy in
            proxy.size.height
        } action: { height in
            let content = height - metrics.contentInsets.top - metrics.contentInsets.bottom
            if content > 0, content != pageHeight { pageHeight = content }
        }
        .task(id: refusals) {
            guard refused != nil else { return }
            try? await Task.sleep(for: .seconds(PlayDragMetrics.refusedFlash))
            if !Task.isCancelled { refused = nil }
        }
    }

    // MARK: Message

    @ViewBuilder private var message: some View {
        let text = session.arrangeBubble ?? arrange.messages.start
        let feedback = state?.message == .checkPartial && returnedHint != nil
        let listen = feedback ? (returnedHint ?? session.utterance("play.message", text)) : session.utterance("play.arrange.message.\(state?.message.code ?? "start")", text)
        if session.isExplorer {
            PlayBubbleRow(text: text, mode: mode, showsSecond: showsSecond, listen: listen, layout: layout,
                          bubbleIdentifier: "lesson.play.message")
                .id(state?.message.code)
        } else {
            DiscovererPlayMessageRow(
                text: text, mode: mode, showsSecond: showsSecond, listen: listen,
                feedback: feedback, feedbackCount: checks, mood: mood,
                sways: !done && !feedback && state?.hinted.isEmpty != false,
                height: fit?.messageRow ?? DiscovererSortLayout.messageRowMost, bubbleIdentifier: "lesson.play.message"
            )
        }
    }

    // MARK: Check (Discoverer)

    private var checkButton: some View {
        TwoLayerButton(role: .primary) {
            guard boardFull else { return }
            check()
        } label: {
            PaperIconView(.arrowForward, size: DiscovererMetrics.arrowIcon,
                          color: boardFull ? Tokens.Role.textOnAccent : Tokens.Role.textOnDisabled)
        }
        .disabled(!boardFull)
        .frame(maxWidth: .infinity)
        .padding(.trailing, metrics.gridTrailingInset)
        .accessibilityLabel(Text("lesson.arrange.a11y.check", bundle: .main))
        .accessibilityHint(boardFull ? Text(verbatim: "") : Text("lesson.arrange.a11y.fill_first", bundle: .main))
        .accessibilityIdentifier("lesson.arrange.check")
    }

    // MARK: Moves

    private func tapCard(_ key: String) {
        if oneAtATime {
            move(.card(key))
        } else {
            // Lifted only: the place comes next. Its name, as a card picked on the baskets.
            if let card = arrange.board.card(key) { speech?.play(session.utterance("play.arrange.name.\(key)", card.label)) }
        }
    }

    private func move(_ action: ArrangeAction) {
        guard let next = session.arrangeMove(action) else { return }
        if case .wrong(let card) = next.message {
            refused = card
            refusals += 1
            if !reduced { hops[card, default: 0] += 1 }
        }
        say(next)
    }

    private func check() {
        let before = state
        guard let next = session.arrangeMove(.check) else { return }
        checks += 1
        selected = nil
        returnedHint = next.message == .checkPartial
            ? session.arrangeReturnedFeedback(next, before: before, board: arrange.board, id: "play.arrange") : nil
        say(next)
    }

    private func say(_ next: ArrangeState) {
        if let utterance = session.arrangeMoveUtterance(next) { speech?.play(utterance) }
        if let line = LessonSession.arrangeLine(next, board: arrange.board, messages: arrange.messages),
           next.message != .start, next.message != .pickSlot {
            AccessibilityNotification.Announcement(mode.sentence(line)).post()
        }
    }
}
