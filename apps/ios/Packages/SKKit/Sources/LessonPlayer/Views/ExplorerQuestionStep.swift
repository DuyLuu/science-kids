import AudioKit
import ContentModel
import DesignSystem
import LessonEngine
import Profiles
import SwiftUI

/// One Explorer question, in Khởi động or the Quiz (SK-040; SK-026 "Explorer: một câu không cần
/// đọc"; canvas `Explorer-Quiz-A`, `Explorer-QuizTF`).
///
/// 1. The question plays by itself when the step opens (`LessonPlayerView`), and its words show
///    in the mascot's bubble; the bubble replays it.
/// 2. Choices are pictures only (iPhone: one under the other; iPad: one row). True / false is the
///    thumbs up and the thumbs down (Duy 30/11). VoiceOver reads each card's `label`.
/// 3. A tap is the answer (D4): the try is scored at once, the app reads the picture's name and
///    then the hint or the explanation; the cards show the result after the name (0.9 s).
/// 4. Right: the square seal, `explanation_correct`, the arrow. Wrong with a try left: the card
///    sinks, its corner peels with the retry arrow, the hint plays. Out of tries: the right card
///    on vàng hoè nhạt, `explanation_wrong`, the arrow.
/// No step needs reading: no "Kiểm tra", no text on a card, no word on a button.
///
/// SK-084 (`ExplorerHintLadder`): no touch for 8 s → the question and its hint again (once); a
/// wrong try → once its words are over the right card bounces softly (bậc 1); out of tries → the
/// right card lifts and bounces every 4 s (bậc 2), the app says its name, and a tap on it goes
/// on (not scored; the arrow stays for grown-ups, still); another card only says its name.
struct ExplorerQuestionStep: View {
    let session: LessonSession
    let phase: QuestionPhase
    let index: Int
    let item: QuizItem
    let isLast: Bool
    let onClose: () -> Void

    /// The card whose name is being read, before its result shows.
    @State private var naming: String?
    /// SK-084: the idle hint and the soft bounce of this question.
    @State private var ladder = ExplorerHintLadder()
    /// A card's name said out of tries (not a try): the strong bounce waits while it is said.
    @State private var nameWait: NameWait?
    private var sayingName: Bool { nameWait != nil }
    /// Bumped by every touch on the answers (a card placed in an order): the idle clock restarts.
    @State private var touches = 0
    /// SK-084 (designer 29/11, true / false under the bar): the page's top, the bar's top and the
    /// bubble's height, measured; bậc 2 shows once the resize and the scroll are over.
    @State private var pageTop: CGFloat?
    @State private var barTop: CGFloat?
    @State private var bubbleHeight: CGFloat?
    @State private var rightAnswerBottom: CGFloat?
    @State private var strongReady = false
    @ReducedMotion private var reduced
    @Environment(\.speechPlayer) private var speech
    @Environment(\.layoutMetrics) private var screenMetrics
    /// The screen's metrics; on iPad (SK-112 D) inside the content zone, where the answers are:
    /// this step reads the environment above `IPadZonesStack`, so the zone's width is set here
    /// (grids and label widths size themselves to `contentWidth`).
    private var metrics: LayoutMetrics {
        screenMetrics.ipadZones == nil ? screenMetrics : screenMetrics.inZone(width: screenMetrics.ipadContentWidth)
    }
    @Environment(\.scenePhase) private var scenePhase

    private var mode: LanguageMode { session.languageMode }
    private var status: QuestionStatus { session.status(of: item, in: phase) }
    private var tried: [String] { triedKeys(session.tries(for: item, in: phase)) }
    private var count: Int { phase == .warmup ? session.warmupItems.count : session.quizItems.count }
    /// Card height of `count` picture choices (phone: taller when there are two).
    private func cardHeight(_ count: Int) -> CGFloat {
        if metrics.isRegular { return ExplorerMetrics.choiceHeightRegular }
        return count <= 2 ? ExplorerMetrics.choiceHeightTwo : ExplorerMetrics.choiceHeight
    }

    /// The phone's room for the selected ring; none in an iPad zone (SK-112 T11, D).
    private var trailingInset: CGFloat { metrics.ipadZones == nil ? metrics.gridTrailingInset : 0 }

    private var showsQuestionPicture: Bool { QuestionPicture.explorerShows(item.answer) }

    /// SK-084: how loud the hint on the right answer is now.
    private var hintLevel: ChoiceHintLevel {
        ladder.level(status: status, tries: tried.count, naming: naming != nil)
    }

    private var isTrueFalse: Bool {
        if case .trueFalse = item.answer { return true }
        return false
    }

    /// The first true / false of the lesson, not answered yet: the bubble says how to answer and
    /// the thumbs-up card nudges (then it is the screen's loop, so the mascot does not sway).
    private var showsTrueFalseIntro: Bool {
        guard case .trueFalse = item.answer else { return false }
        return status == .open && naming == nil && session.isFirstTrueFalse(item)
    }

    var body: some View {
        Group {
            if let zones = metrics.ipadZones {
                ipadBody(zones)
            } else {
                phoneBody
            }
        }
        .task(id: naming) {
            guard naming != nil else { return }
            try? await Task.sleep(for: ExplorerMetrics.nameBeat)
            if !Task.isCancelled { naming = nil }
        }
        .task(id: idleClock) { await runIdleClock() }
        .task(id: softWaitKey) { await waitForWrongTryWords() }
        .task(id: nameWait) { await waitForNameWords() }
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn { HintProbe(level: hintLevel, idleSaid: ladder.idleSaid) }
        }
        #endif
    }

    private var phoneBody: some View {
        PaperFrame(scrolls: true) {
            ScrollViewReader { scroller in
            VStack(alignment: .leading, spacing: LessonMetrics.gap) {
                ExplorerTopBar(
                    count: count, current: index,
                    closeLabel: phase == .warmup ? "lesson.back" : "lesson.quiz.close",
                    session: session, onClose: onClose
                )
                .reveal(order: 0)
                ExplorerSpeechRow(
                    mood: ExplorerMood.of(status: status, naming: naming != nil),
                    lines: bubbleLines,
                    note: showsTrueFalseIntro ? LocalizedStringKey(LessonSession.trueFalseIntroKey) : nil,
                    mode: mode, showsSecond: session.showsSecondLanguage,
                    listen: naming == nil ? bubbleUtterance : Utterance(id: "naming", clips: []),
                    // SK-084: the strong bounce is the screen's one loop, so the mascot is still.
                    sways: !status.isDone && !showsTrueFalseIntro && hintLevel != .strong
                )
                .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { bubbleHeight = $0 }
                .reveal(order: 1)
                // SK-043 hướng A: the question's picture only where the answers have none (true /
                // false); picture choices and orders carry the pictures themselves.
                if let image = item.image, showsQuestionPicture {
                    // Explorer-A: the photo fills its paper (true / false: 336 × 250), cropped.
                    let height = isTrueFalse ? trueFalseLayout.photo : metrics.illustration(ExplorerMetrics.questionSheetHeightWithCards)
                    ContentPicture(image: image, color: nil, size: height - 2 * Tokens.Space.s8, box: .fillWidth)
                        .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s8, style: .continuous))
                        .padding(Tokens.Space.s8)
                        .frame(maxWidth: .infinity)
                        .frame(height: height)
                        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.explorer)
                        .reveal(order: 2)
                }
                answers
            }
            .animation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: ExplorerTrueFalseLayout.resizeDuration), value: trueFalseLayout)
            .task(id: hintLevel == .strong) { await showStrong(scroller) }
            }
        }
        .onGeometryChange(for: CGFloat.self) { $0.frame(in: .global).minY } action: { pageTop = $0 }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            if status.isDone, naming == nil {
                BottomBar {
                    // SK-084: out of tries the arrow stays for grown-ups but does not nudge.
                    ExplorerNextButton(label: nextLabel, nudges: hintLevel != .strong, action: session.advance)
                }
                .onGeometryChange(for: CGFloat.self) { $0.frame(in: .global).minY } action: { barTop = $0 }
                .onDisappear { barTop = nil }
                .motion(Tokens.Motion.Preset.rise)
            }
        }
    }

    // MARK: iPad (SK-112 D)

    /// SK-112 D (canvas `iPad-Quiz-*` Explorer, `iPad-QuizResult-*`, `iPad-Warmup-*`): the mascot
    /// and its bubble in the words zone (as Học, `IPadLeadSpeech`), the true / false photo and the
    /// answers in the content zone, the arrow at the bottom right of the content zone once done.
    /// SK-084 is unchanged: the idle hint, the soft bounce, bậc 2 on the right card (no scroll
    /// needed: nothing covers the answers on iPad).
    private func ipadBody(_ zones: LayoutMetrics.IPadZones) -> some View {
        IPadQuestionScreen(zones: zones) {
            IPadQuizHeader(
                session: session, count: count, current: index,
                closeLabel: phase == .warmup ? "lesson.back" : "lesson.quiz.close", onClose: onClose
            )
            .reveal(order: 0)
        } lead: {
            IPadLeadSpeech(
                zones: zones,
                mood: ExplorerMood.of(status: status, naming: naming != nil),
                lines: bubbleLines,
                note: showsTrueFalseIntro ? LocalizedStringKey(LessonSession.trueFalseIntroKey) : nil,
                mode: mode, showsSecond: session.showsSecondLanguage,
                listen: naming == nil ? bubbleUtterance : Utterance(id: "naming", clips: []),
                textIdentifier: "lesson.explorer.line",
                sways: !status.isDone && !showsTrueFalseIntro && hintLevel != .strong,
                keepsBubbleButton: true
            )
            .reveal(order: 1)
        } content: {
            if let image = item.image, showsQuestionPicture {
                // T14: the true / false photo takes the room the two `150` cards leave (canvas
                // `fmt_tf`: `flex: 1`, at most 440 / 360), so the cards sit whole above the dock.
                IPadContentRoom { room in
                    let height = isTrueFalse
                        ? IPadQuizMetrics.trueFalsePhoto(room: room, zones: zones, cell: IPadQuizMetrics.trueFalseHeight,
                                                         gap: IPadMetrics.blockGap, below: Tokens.Space.s6)
                        : IPadQuizMetrics.photo(zones, trueFalse: false)
                    ContentPicture(image: image, color: nil, size: height - 2 * Tokens.Space.s8, box: .fillWidth)
                        .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s8, style: .continuous))
                        .padding(Tokens.Space.s8)
                        .frame(maxWidth: .infinity)
                        .frame(height: height)
                        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.explorer)
                }
                .reveal(order: 2)
            }
            answers
        } dock: {
            if status.isDone, naming == nil {
                // SK-084: out of tries the arrow stays for grown-ups but does not nudge.
                ExplorerNextButton(label: nextLabel, nudges: hintLevel != .strong, action: session.advance)
                    .frame(width: IPadQuizMetrics.nextWidth(explorer: true))
                    .motion(Tokens.Motion.Preset.rise)
            }
        }
    }

    // MARK: Hints (SK-084)

    /// The level the cards show: bậc 2 waits for the true / false resize and the scroll to the
    /// right answer (designer 29/11 §2–3), so two motions never run on one card.
    ///
    /// SK-112 D2 vòng 3 (T27): iPad zones have no resize and no scroll to wait for, so bậc 2 is
    /// read straight from `hintLevel`, with no `@State` written on the way (vòng 2 set
    /// `strongReady` from a second `.task` on the iPad body; it is gone).
    private var shownHint: ChoiceHintLevel {
        if metrics.ipadZones != nil { return hintLevel }
        return hintLevel == .strong && !strongReady ? .off : hintLevel
    }

    /// SK-084 designer 29/11 §2: the true / false photo and cells once the bar shows (iPhone).
    private var trueFalseLayout: ExplorerTrueFalseLayout {
        // T14: iPad zones take the artboard's card (`fmt_tf`: `150`), not `illustration(168)`;
        // the photo is sized in `ipadBody` from the room left (`photo` here is not read).
        if isTrueFalse, metrics.ipadZones != nil {
            return ExplorerTrueFalseLayout(photo: ExplorerTrueFalseLayout.photoMost, cell: IPadQuizMetrics.trueFalseHeight, needsScroll: false)
        }
        guard isTrueFalse, !metrics.isRegular, status.isDone, naming == nil,
              let pageTop, let barTop, let bubbleHeight, barTop > pageTop else {
            return isTrueFalse && !metrics.isRegular ? .open : ExplorerTrueFalseLayout(
                photo: metrics.illustration(ExplorerTrueFalseLayout.photoMost),
                cell: metrics.illustration(ExplorerTrueFalseLayout.cellMost), needsScroll: false)
        }
        return .of(room: ExplorerTrueFalseLayout.room(visible: barTop - pageTop, bubble: bubbleHeight))
    }

    /// Bậc 2 on: wait for the resize (true / false), scroll the right answer above the bar when
    /// it is under it (§3: 280 ms; Reduce Motion: at once), then show the lift and the bounce.
    private func showStrong(_ scroller: ScrollViewProxy) async {
        guard hintLevel == .strong else {
            strongReady = false
            return
        }
        if isTrueFalse, !reduced {
            try? await Task.sleep(for: .seconds(ExplorerTrueFalseLayout.resizeDuration))
        }
        guard !Task.isCancelled else { return }
        if let bottom = rightAnswerBottom, let barTop, bottom + ExplorerTrueFalseLayout.barGap > barTop {
            withAnimation(reduced ? nil : .timingCurve(0.2, 0.8, 0.2, 1, duration: ExplorerTrueFalseLayout.scrollDuration)) {
                scroller.scrollTo(Self.rightAnswerAnchor, anchor: .bottom)
            }
            if !reduced { try? await Task.sleep(for: .seconds(ExplorerTrueFalseLayout.scrollDuration)) }
        }
        guard !Task.isCancelled else { return }
        strongReady = true
    }

    static let rightAnswerAnchor = "lesson.explorer.right_answer_anchor"

    /// What restarts the idle clock: whether it runs, and every touch.
    private struct IdleClock: Hashable {
        let runs: Bool
        let touches: Int
        let tries: Int
    }

    private var idleClock: IdleClock {
        let runs = session.playRemindersOn && ladder.idleClockRuns(
            status: status, naming: naming != nil, speaking: speech?.speaking != nil, dragging: false,
            active: scenePhase == .active
        )
        return IdleClock(runs: runs, touches: touches, tries: tried.count)
    }

    /// 8 s without a touch while the mascot is silent: the question again, then the hint (words
    /// only, once). The clock starts again after every word and every touch.
    private func runIdleClock() async {
        guard idleClock.runs else { return }
        try? await Task.sleep(for: .seconds(ExplorerHintLadder.idleHintSeconds))
        guard !Task.isCancelled, ladder.idleRanOut(status: status) else { return }
        speech?.autoplay(session.explorerIdleUtterance(item))
    }

    /// The words after a wrong try with a try left (name, feedback, hint): bậc 1 starts once
    /// they are over, at least `softFallbackSeconds` after the tap.
    private struct SoftWait: Hashable {
        let tries: Int
        let retry: Bool
    }

    private var softWaitKey: SoftWait { SoftWait(tries: tried.count, retry: status.isRetry) }

    private func waitForWrongTryWords() async {
        guard status.isRetry else { return }
        let tries = tried.count
        let start = ContinuousClock.now
        try? await Task.sleep(for: .seconds(ExplorerHintLadder.softFallbackSeconds))
        while !Task.isCancelled, speech?.speaking != nil,
              ContinuousClock.now - start < .seconds(ExplorerHintLadder.softMaxWaitSeconds) {
            try? await Task.sleep(for: .milliseconds(100))
        }
        guard !Task.isCancelled else { return }
        ladder.wrongTryWordsEnded(tries: tries, status: status)
    }

    /// The bubble's replay: the idle line once said (open), else the line of the status.
    private var bubbleUtterance: Utterance {
        if status == .open, ladder.idleSaid { return session.explorerIdleUtterance(item) }
        return session.explorerLineUtterance(item, status: status, namesAnswer: true)
    }

    /// The bubble: the tapped picture's name while it is read, else the line of the status.
    private var bubbleLines: [Spoken] {
        if let naming {
            if let name = name(of: naming) { return [name] }
        }
        if naming == nil, status == .open, ladder.idleSaid { return LessonSession.explorerIdleLines(item) }
        return LessonSession.explorerLine(item, status: naming == nil ? status : .open, namesAnswer: true)
    }

    private var nextLabel: LocalizedStringKey {
        // SK-047: after the last quiz question comes Tổng kết, not the reward.
        // SK-112 D2 (designer): the arrow to another question reads "Câu tiếp" / "Next question".
        guard isLast else { return "lesson.quiz.next_question" }
        return phase == .warmup ? "lesson.warmup.done" : "lesson.next"
    }

    // MARK: Answers

    @ViewBuilder private var answers: some View {
        switch item.answer {
        case .singleChoice:
            // SK-047: in the attempt's order, not the content's.
            choiceCards(session.shownOptions(item))
        case .trueFalse(let tf):
            trueFalseCards(tf)
        case .orderSequence(let order):
            ExplorerOrderSequence(
                order: order, cards: session.shownOrderCards(item), status: status, tried: session.tries(for: item, in: phase),
                naming: naming, mode: mode, hint: hintLevel,
                onPlace: { key in
                    touches += 1
                    speech?.play(session.utterance("word.\(key)", LessonSession.answerName(item, key: key)))
                },
                onComplete: { keys in answer(.order(keys), pick: keys.joined(separator: ","), name: keys.last.flatMap { LessonSession.answerName(item, key: $0) }) },
                onGoOn: goOn
            )
            .reveal(order: 3)
        // SK-080: Explorer's question board is not in this build (`hasRenderer` leaves it out).
        case .multiChoice, .fillBlankBank, .pictureBarChart, .arrangeBoard, .unknown:
            EmptyView()
        }
    }

    /// iPhone: cards one under the other (canvas); iPad in the paper frame (Split View 1/2 before
    /// SK-112): one row; iPad zones (SK-112 D, T18): `IPadChoiceGrid` (two `340 × 210` in a row,
    /// three in one column of `424 × 184` / `334 × 148`, four squares in a row).
    private func choiceCards(_ options: [QuizItem.ChoiceOption]) -> some View {
        let ipadGrid = metrics.ipadZones.map {
            IPadChoiceGrid.pictures(count: options.count, zones: $0, zoneWidth: metrics.contentWidth, explorer: true)
        }
        let layout: AnyLayout = if let ipadGrid {
            AnyLayout(IPadGridLayout(grid: ipadGrid))
        } else if metrics.isRegular {
            AnyLayout(HStackLayout(spacing: Tokens.Space.s12))
        } else {
            AnyLayout(VStackLayout(spacing: Tokens.Space.s12))
        }
        let height = ipadGrid?.cell.height ?? cardHeight(options.count)
        // T15: on iPad each card is pinned to its grid cell, the picture to the cell's inside, so
        // a wide stand-in (missing photo: a square) cannot push a card over the next. T18: the
        // cell has the photo's shape, so the photo fills its box (`picture_inset` 12 around it).
        let cellWidth = ipadGrid?.cell.width
        let inset = ipadGrid == nil ? Tokens.Space.s8 : IPadChoiceGrid.pictureInset
        let pictureWidth = ipadGrid?.pictureBox.width
        return layout {
            ForEach(Array(options.enumerated()), id: \.element.key) { offset, option in
                let look = ExplorerCardLook.of(key: option.key, tried: tried, isCorrect: option.correct, status: status, naming: naming)
                let hint: ChoiceHintLevel = option.correct ? shownHint : .off
                Button {
                    tap(key: option.key, isCorrect: option.correct, name: option.label) {
                        answer(.selected(option.key), pick: option.key, name: option.label)
                    }
                } label: {
                    ExplorerCardFace(look: look, showsRetry: status.isRetry, height: height, hint: hint) {
                        // SK-043 hướng A: the photo fills the card, cropped.
                        ContentPicture(
                            asset: option.image?.asset, color: nil,
                            size: height - 2 * inset,
                            box: .fillWidth, accessibilityLabel: nil
                        )
                        .frame(width: pictureWidth)
                        .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - inset, style: .continuous))
                        .padding(inset)
                    }
                    .frame(width: cellWidth)
                }
                .buttonStyle(.paperPress)
                .choiceHint(hint, hand: .trailing, paused: sayingName)
                .modifier(RightAnswerMark(isRight: option.correct, scrolls: metrics.ipadZones == nil, bottom: $rightAnswerBottom))
                .disabled(!canTap(option.key, isCorrect: option.correct))
                // SK-054: the picture's `alt` until this card is answered, then its label.
                .accessibilityLabel(Text(verbatim: ChoiceAccessibility.label(
                    label: option.label, alt: option.image?.alt,
                    answered: status.isDone || tried.contains(option.key), mode: mode
                )))
                // SK-084: at bậc 2 "Answer" is the hint, not said twice as the value too.
                .accessibilityValue(hint == .strong ? Text(verbatim: "") : look.accessibilityValue ?? Text(verbatim: ""))
                .accessibilityHint(ChoiceHintLook.accessibilityHint(hint))
                .accessibilityAddTraits(look == .naming ? .isSelected : [])
                .accessibilityIdentifier("lesson.choice.\(option.key)")
                .reveal(order: 3 + offset, step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .padding(.trailing, trailingInset)
        .padding(.bottom, Tokens.Space.s6)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("lesson.explorer.choices"))
    }

    /// The thumbs up (true) and the thumbs down (false), side by side; no word on either (D2;
    /// Duy 30/11 replaced the nod / shake child).
    private func trueFalseCards(_ tf: QuizItem.TrueFalse) -> some View {
        HStack(spacing: metrics.ipadZones == nil ? Tokens.Space.s12 : IPadQuizMetrics.trueFalseGap) {
            ForEach([true, false], id: \.self) { value in
                let key = String(value)
                let look = ExplorerCardLook.of(key: key, tried: tried, isCorrect: value == tf.answer, status: status, naming: naming)
                let hint: ChoiceHintLevel = value == tf.answer ? shownHint : .off
                let layout = trueFalseLayout
                Button {
                    tap(key: key, isCorrect: value == tf.answer, name: LessonSession.answerName(item, value: value)) {
                        answer(.value(value), pick: key, name: LessonSession.answerName(item, value: value))
                    }
                } label: {
                    ExplorerCardFace(look: look, showsRetry: status.isRetry, height: layout.cell, hint: hint) {
                        Image(value ? "ArtExplorerThumbUp" : "ArtExplorerThumbDown", bundle: .main)
                            .resizable()
                            .scaledToFit()
                            .frame(width: glyph(layout), height: glyph(layout))
                            .paperDropShadow(Tokens.Shadow.paper1)
                            .modifier(LoopMotion(preset: Tokens.Motion.Preset.nudge, active: value && showsTrueFalseIntro))
                    }
                }
                .buttonStyle(.paperPress)
                // E4 30/11: `.fitted` (the hand inside the cell's bottom right corner, as the order
                // places and the board's cards); the old bottom-corner hand hung 50 pt under the
                // cell and was cut by the arrow bar. The thumbs leave that corner to the disc only
                // (designer 30/11), so the hand never covers the thumb.
                .choiceHint(hint, hand: .fitted, paused: sayingName)
                .modifier(RightAnswerMark(isRight: value == tf.answer, scrolls: metrics.ipadZones == nil, bottom: $rightAnswerBottom))
                .disabled(!canTap(key, isCorrect: value == tf.answer))
                .accessibilityLabel(Text(value ? "lesson.explorer.true" : "lesson.explorer.false"))
                .accessibilityValue(hint == .strong ? Text(verbatim: "") : look.accessibilityValue ?? Text(verbatim: ""))
                .accessibilityHint(ChoiceHintLook.accessibilityHint(hint))
                .accessibilityIdentifier("lesson.tf.\(key)")
                .reveal(order: 3 + (value ? 0 : 1), step: Tokens.Motion.Stagger.stepDense)
            }
        }
        .padding(.trailing, trailingInset)
        .padding(.bottom, Tokens.Space.s6)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("lesson.explorer.true_false"))
    }

    /// The thumb: `cell − 36` on the phone, `104` in the iPad `150` card (`fmt_tf`).
    private func glyph(_ layout: ExplorerTrueFalseLayout) -> CGFloat {
        metrics.ipadZones == nil ? layout.glyph : IPadQuizMetrics.trueFalseGlyph
    }

    // MARK: Taps

    private func canTap(_ key: String, isCorrect: Bool) -> Bool {
        naming == nil && ExplorerHintLadder.tap(isCorrect: isCorrect, alreadyTried: tried.contains(key), status: status) != .none
    }

    /// SK-084: a tap on a card: a try while the question is open, else (out of tries) the right
    /// card goes on and another card only says its name.
    private func tap(key: String, isCorrect: Bool, name: Spoken?, answer: () -> Void) {
        guard naming == nil else { return }
        touches += 1
        switch ExplorerHintLadder.tap(isCorrect: isCorrect, alreadyTried: tried.contains(key), status: status) {
        case .answer: answer()
        case .goOn: goOn()
        case .nameOnly: sayName(key: key, name: name)
        case .none: break
        }
    }

    /// Out of tries, the right answer tapped: the next step (the try is not scored again).
    private func goOn() {
        guard case .done(false, _, _) = status else { return }
        session.advance()
    }

    /// Out of tries, another card: its name only; the strong bounce waits while it is said.
    private func sayName(key: String, name: Spoken?) {
        guard let name else { return }
        let words = session.utterance("explorer.\(item.key).name.\(key)", name)
        speech?.play(words)
        nameWait = NameWait(id: words.id, count: (nameWait?.count ?? 0) + 1)
    }

    /// A name said out of tries (SK-084 tester 29/11 finding 1): `count` restarts the wait on
    /// every tap; the wait ends with the words, after `softMaxWaitSeconds` at most (a stuck clip
    /// never stops the strong bounce for good), and is cancelled with the screen (`.task(id:)`).
    private struct NameWait: Hashable {
        let id: String
        let count: Int
    }

    private func waitForNameWords() async {
        guard let wait = nameWait else { return }
        let start = ContinuousClock.now
        try? await Task.sleep(for: ExplorerMetrics.nameBeat)
        while !Task.isCancelled, speech?.speaking == wait.id,
              ContinuousClock.now - start < .seconds(ExplorerHintLadder.softMaxWaitSeconds) {
            try? await Task.sleep(for: .milliseconds(100))
        }
        guard !Task.isCancelled, nameWait == wait else { return }
        nameWait = nil
    }

    /// A tap is the answer (D4): scored now; the name, then the hint or explanation, play as one.
    private func answer(_ attempt: Try, pick: String, name: Spoken?) {
        guard naming == nil, !status.isDone else { return }
        let triesBefore = session.tries(for: item, in: phase).count
        let after = session.submit(attempt, for: item, in: phase)
        // A try the engine refused (logged by the session) changes nothing on screen.
        guard session.tries(for: item, in: phase).count > triesBefore else { return }
        naming = pick
        speech?.play(session.explorerAnswerUtterance(item, name: name, status: after, namesAnswer: true))
    }

    private func name(of pick: String) -> Spoken? {
        switch item.answer {
        case .trueFalse: LessonSession.answerName(item, value: pick == "true")
        case .orderSequence: pick.split(separator: ",").last.flatMap { LessonSession.answerName(item, key: String($0)) }
        default: LessonSession.answerName(item, key: pick)
        }
    }
}

/// SK-084 designer 29/11 §3, on the phone: on the right answer, its bottom on screen (to know
/// whether the bar hides it) and an invisible anchor 28 under it, so scrolling the anchor to the
/// bottom leaves the card whole above the bar with its gap.
///
/// SK-112 D2 vòng 2 (T21, T22): the anchor is only where the answers scroll (`scrolls`, the phone
/// and the Split View paper frame). iPad zones never scroll to it (nothing covers the answers), so
/// there the card carries no anchor and its frame is the cell's (T21). D2 had moved the anchor to
/// the answers stack, placed from the card's bottom kept in `@State`: that bottom is read after
/// `choiceHint`, whose bounce is a per-frame `scaleEffect`, so every frame of the lift and of the
/// bounces wrote the state the step's body reads and laid the scroll content out again; the main
/// thread never went idle (T22: 12.5 s before XCUITest could read bậc 2). Back to the pre-D2
/// background anchor on the phone: no state is read by `body`.
private struct RightAnswerMark: ViewModifier {
    let isRight: Bool
    let scrolls: Bool
    @Binding var bottom: CGFloat?

    func body(content: Content) -> some View {
        if isRight, scrolls {
            content
                .onGeometryChange(for: CGFloat.self) { $0.frame(in: .global).maxY } action: { bottom = $0 }
                .background(alignment: .bottom) {
                    Color.clear
                        .frame(width: 1, height: ExplorerTrueFalseLayout.barGap)
                        .offset(y: ExplorerTrueFalseLayout.barGap)
                        .id(ExplorerQuestionStep.rightAnswerAnchor)
                        .accessibilityHidden(true)
                }
        } else {
            content
        }
    }
}

extension QuestionStatus {
    var isRetry: Bool {
        if case .retry = self { return true }
        return false
    }
}

#if DEBUG
/// UI tests (`-SKPlayProbe YES`): the hint level of the question (`lesson.explorer.hint`: `off`,
/// `soft`, `strong`) and whether the idle hint was said (`lesson.explorer.hint.idle`).
private struct HintProbe: View {
    let level: ChoiceHintLevel
    let idleSaid: Bool

    var body: some View {
        VStack(spacing: 0) {
            marker("lesson.explorer.hint", value: level.rawValue)
            marker("lesson.explorer.hint.idle", value: idleSaid ? "said" : "no")
        }
        .allowsHitTesting(false)
    }

    private func marker(_ identifier: String, value: String) -> some View {
        Text(verbatim: " ")
            .font(.system(size: 1))
            .frame(width: 1, height: 1)
            .opacity(0.01)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text(verbatim: "hint probe"))
            .accessibilityValue(Text(verbatim: value))
            .accessibilityIdentifier(identifier)
    }
}
#endif
