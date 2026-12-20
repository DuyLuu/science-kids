import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// Học, Explorer, as a picture book (SK-043 hướng A; A-final "Explorer · Học · trang 4/5"):
/// one `explore_groups` group per page, then a "Từ mới" page with the `word_list`.
///
/// - A page: the group's name on a cut tag, its picture as big as the screen allows (at most
///   380 high, cropped to fill), and the sentence in the mascot's bubble with its speaker. The
///   page reads itself when it opens: the name, the sentence, then the examples, which are not
///   printed (the child does not read yet; schema v1 has no picture for an example).
/// - Turning: an arrow-only button to the next page, a small back arrow to the page before, page
///   dots. Pages slide; with Reduce Motion they cross-fade.
/// - Opening a page marks its group seen (`complete_when: all_seen`); the button after the last
///   page goes to Chơi (or the quiz).
/// - SK-070: a group page's arrow (and the swipe forward) waits until the page has been heard
///   (`LearnListenGate`); held, it is greyed with a speaker on it and shakes once when tapped.
///   An Explorer group with a `fact` shows it under the bubble ("Bé có biết?").
struct ExplorerLearnStep: View {
    let session: LessonSession
    let onBack: () -> Void

    enum Page: Hashable {
        case group(ExploreGroup)
        /// SK-188: a motion scene, right after the page of the group it explains (Discoverer).
        case scene(MotionScene)
        case words(WordList)
    }

    @State private var page: Int
    @State private var forward = true
    @State private var gate: LearnGateDriver?
    /// Taps on the held arrow (each one shakes it once).
    @State private var heldTaps = 0
    /// A tap while the arrow shakes is ignored.
    @State private var shakeEnds = Date.distantPast
    @ReducedMotion private var reduced
    @Environment(\.speechPlayer) private var speech
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.learnListenGateOff) private var gateOff
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize

    init(session: LessonSession, onBack: @escaping () -> Void) {
        self.session = session
        self.onBack = onBack
        // The page of the group last opened (SK-188: counted in the pages, scene pages included).
        let selected = session.progress.exploreSelected
        _page = State(initialValue: Self.pages(of: session).firstIndex { if case .group(let g) = $0 { g.key == selected } else { false } } ?? 0)
    }

    private var mode: LanguageMode { session.languageMode }

    /// The pages of the lesson's Học, in order.
    static func pages(of session: LessonSession) -> [Page] {
        var pages: [Page] = []
        for group in session.exploreBlock?.groups ?? [] {
            pages.append(.group(group))
            if let scene = session.scene(afterGroup: group.key) { pages.append(.scene(scene)) }
        }
        if let list = session.wordList, !list.termKeys.isEmpty { pages.append(.words(list)) }
        return pages
    }

    var body: some View {
        let pages = Self.pages(of: session)
        let current = min(page, max(pages.count - 1, 0))
        Group {
            if let zones = metrics.ipadZones {
                ipadBody(zones, pages: pages, current: current)
            } else {
                phoneBody(pages: pages, current: current)
            }
        }
        .onAppear {
            // The page that opens reads itself here, after the gate is set (LessonPlayerView
            // leaves Học's opening voice to this step, SK-070). Showing again: not read again;
            // `attach` keeps the page waiting for its voice still playing, or opens it (tester
            // 25/11 #5: an end missed while away must not hold it for good).
            if let gate {
                gate.attach()
                return
            }
            let driver = LearnGateDriver(session: session, speech: speech, gateOff: gateOff)
            gate = driver
            if pages.indices.contains(current) { show(pages[current], with: driver) } else { speech?.stop() }
        }
        .onDisappear { gate?.detach() }
    }

    /// The phone layout (and iPad before SK-112): one column in the paper frame, the arrow under it.
    private func phoneBody(pages: [Page], current: Int) -> some View {
        PaperFrame {
            VStack(alignment: .leading, spacing: LessonMetrics.gap) {
                ExplorerStepHeader(session: session, backLabel: Text("lesson.back"), onBack: onBack)
                    .reveal(order: 0)
                if pages.indices.contains(current) {
                    pageView(pages[current])
                        .id(current)
                        .transition(transition)
                        .frame(maxHeight: .infinity, alignment: .top)
                }
                PageBar(colors: pages.map(\.color), current: current)
                    .frame(maxWidth: .infinity)
            }
            // Swipe left / right turns the page too (main session 13/11: buttons and swipe).
            .contentShape(Rectangle())
            // Simultaneous: a page that scrolls (SK-070, large text) still turns on a swipe, and so
            // does a swipe that starts on a button (the bubble, a speaker, the VI chip: tester
            // 25/11 #7). Forward still waits for the page's voice (`swipeAction`).
            // SK-188 vòng 2: not on a scene page, whose slider and scene take the horizontal drag
            // (the page's own gesture is masked off, its subviews' stay); the arrows turn it.
            .simultaneousGesture(DragGesture(minimumDistance: Tokens.Space.s20 * 2).onEnded { drag in
                guard let direction = Self.swipeDirection(drag.translation) else { return }
                // After the touch's other actions: a button the swipe started on and ended over
                // may still fire its tap (it says its page again); the page turns after it, so the
                // new page's voice is the one that plays, and the tap never plays the page left.
                Task { @MainActor in swipe(direction, pages: pages) }
            }, including: Self.swipes(on: pages, current: current) ? .all : .subviews)
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            BottomBar {
                HStack(spacing: Tokens.Space.s12) {
                    // "Trang trước": a round 72 button, not on the first page.
                    if current > 0 {
                        PaperIconButton(.arrowBack, accessibilityLabel: Text("lesson.learn.prev_page")) { turn(to: current - 1, pages: pages) }
                            .accessibilityIdentifier("lesson.learn.prev")
                    }
                    nextButton(pages: pages, current: current)
                }
            }
        }
    }

    /// The arrow forward: the next page, or (on the last page, once Học is complete) Chơi or the
    /// quiz. Both wait for the page's voice (SK-070).
    @ViewBuilder private func nextButton(pages: [Page], current: Int) -> some View {
        if current < pages.count - 1 {
            ExplorerNextButton(label: "lesson.learn.next_page", held: held, listening: listening, heldReason: heldReason) {
                forwardOrHold { turn(to: current + 1, pages: pages) }
            }
            .modifier(HeldShake(trigger: heldTaps, reduced: reduced))
        } else if session.learnComplete {
            // A lesson without "Từ mới" ends on a group page: that arrow waits too.
            ExplorerNextButton(label: !session.hasPlay ? "lesson.explorer.play.next" : "lesson.explorer.learn.next", held: held, listening: listening, heldReason: heldReason) {
                forwardOrHold(session.advance)
            }
            .modifier(HeldShake(trigger: heldTaps, reduced: reduced))
        }
    }

    // MARK: iPad (SK-112 B, canvas `iPad-Learn-Portrait`, `iPad-Learn-Landscape`)

    /// Two zones: the companion with the page's sentence (and, in landscape, "Bé có biết?" and the
    /// page turning) | the picture with the arrow at its bottom right. Portrait: the sentence as a
    /// strip on top, "Bé có biết?" under the picture as on the phone (designer quyết định 1), the
    /// page turning left of the arrow. Turning the iPad keeps the page, its gate and its voice.
    private func ipadBody(_ zones: LayoutMetrics.IPadZones, pages: [Page], current: Int) -> some View {
        let landscape = zones == .landscape
        let shown = pages.indices.contains(current) ? pages[current] : nil
        let nav = IPadPageNav(colors: pages.map(\.color), current: current) { turn(to: current - 1, pages: pages) }
        return IPadStepScreen {
            VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                ExplorerStepHeader(session: session, backLabel: Text("lesson.back"), onBack: onBack,
                                   title: session.isExplorer ? nil : mode.name(session.lesson.title))
                    .reveal(order: 0)
                if case .scene(let scene) = shown {
                    let layout = ScenePageLayout.ipad(metrics, aspect: CGFloat(scene.frame.aspect))
                    ScenePage(session: session, scene: scene, ipad: layout) {
                        // Two columns: the controls' column is narrow (~376), so the page turning
                        // sits over the arrow; one column: side by side as on the other pages.
                        if layout?.twoColumns == true {
                            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                                nav
                                nextButton(pages: pages, current: current)
                            }
                        } else {
                            IPadPrimarySlot { nav } button: { nextButton(pages: pages, current: current) }
                        }
                    }
                    .id(current)
                    .transition(transition)
                } else {
                IPadZonesStack(zones: zones) {
                    if let shown {
                        ipadLead(shown, zones: zones)
                            .id(current)
                            .transition(transition)
                    }
                    if landscape {
                        Spacer(minLength: 0)
                        nav
                    }
                } content: {
                    if let shown {
                        ipadContent(shown, zones: zones)
                            .id(current)
                            .transition(transition)
                            .frame(maxHeight: .infinity, alignment: .top)
                    }
                    IPadPrimarySlot {
                        if !landscape { nav }
                    } button: {
                        nextButton(pages: pages, current: current)
                    }
                }
                }
            }
            .contentShape(Rectangle())
            .simultaneousGesture(DragGesture(minimumDistance: Tokens.Space.s20 * 2).onEnded { drag in
                guard let direction = Self.swipeDirection(drag.translation) else { return }
                Task { @MainActor in swipe(direction, pages: pages) }
            }, including: Self.swipes(on: pages, current: current) ? .all : .subviews)
        }
    }

    /// Whether a group page shows its "Bé có biết?" note (Explorer always; Discoverer per the rules).
    private func showsFact(_ group: ExploreGroup) -> Bool {
        group.fact != nil && (session.isExplorer || session.showsLearnFact)
    }

    private func factNote(_ fact: Spoken) -> some View {
        LearnFactNote(
            fact: fact, mode: mode, showsSecond: session.isExplorer && session.showsSecondLanguage,
            cornerRadius: session.isExplorer ? Tokens.Radius.bubble : Tokens.Radius.discoverer
        )
        .padding(.top, Tokens.Space.s4)
    }

    @ViewBuilder private func ipadLead(_ page: Page, zones: LayoutMetrics.IPadZones) -> some View {
        switch page {
        case .group(let group):
            VStack(alignment: .leading, spacing: IPadMetrics.blockGap) {
                IPadLeadSpeech(
                    zones: zones, lines: [group.sentence], mode: mode,
                    showsSecond: session.isExplorer && session.showsSecondLanguage,
                    listen: session.explorerGroupUtterance(group)
                )
                if zones == .landscape, showsFact(group), let fact = group.fact {
                    factNote(fact)
                }
            }
        case .words:
            IPadLeadSpeech(zones: zones, appLine: "lesson.explorer.learn.words_intro", mode: mode, showsSecond: false)
        case .scene:
            EmptyView()
        }
    }

    @ViewBuilder private func ipadContent(_ page: Page, zones: LayoutMetrics.IPadZones) -> some View {
        switch page {
        case .group(let group):
            VStack(alignment: .leading, spacing: IPadMetrics.blockGap) {
                pagePicture(
                    group, name: session.isExplorer ? mode.name(group.label) : mode.sentence(group.label),
                    maxHeight: zones == .landscape ? Tokens.Layout.Ipad.learnPictureMaxHeightLandscape : Tokens.Layout.Ipad.learnPictureMaxHeightPortrait
                )
                // The picture is a picture, not a control: the VI chip above stays tappable.
                .allowsHitTesting(false)
                if zones == .portrait, showsFact(group), let fact = group.fact {
                    factNote(fact)
                }
            }
            .accessibilityElement(children: .contain)
            .accessibilityIdentifier("lesson.learn.group.\(group.key)")
        case .words(let list):
            ipadWords(list)
        case .scene:
            EmptyView()
        }
    }

    /// "Từ mới" on iPad: the words in two columns of rows (`layout.ipad.grid.word_rows`), each its
    /// picture, the English word, the Vietnamese meaning (not in English mode) and a speaker mark;
    /// the whole row says the word.
    private func ipadWords(_ list: WordList) -> some View {
        let terms = list.termKeys.compactMap { key in session.lesson.vocab.first { $0.key == key } }
        let grid = Tokens.Layout.Ipad.Grid.wordRows
        let picture = grid.cellHeight - 2 * Tokens.Space.s14
        return LazyVGrid(
            columns: Array(repeating: GridItem(.flexible(), spacing: grid.columnGap, alignment: .top), count: grid.columns),
            alignment: .leading, spacing: grid.rowGap
        ) {
            ForEach(terms, id: \.key) { term in
                let say = session.utterance("word.\(term.key)", term.term)
                // SK-112 T2b: the VI chip of "Cả hai" inside the word's card (bottom right, under
                // the speaker mark), so both columns' cards are as wide.
                let second = speech?.secondVoice(of: say) != nil
                Button {
                    speech?.play(say)
                } label: {
                        HStack(spacing: Tokens.Space.s16) {
                            ContentPicture(image: term.image, color: nil, size: picture, box: .fillWidth)
                                .frame(width: picture, height: picture)
                                .clipShape(RoundedRectangle(cornerRadius: max(radius - Tokens.Space.s6, Tokens.Space.s6), style: .continuous))
                            VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                                WordFitText(term.term.en.uppercased(), style: Tokens.Typography.titleS, width: nil, fixedBox: false, alignment: .leading)
                                if mode != .enFirst {
                                    Text(verbatim: term.term.vi)
                                        .typography(Tokens.Typography.bodyStrong)
                                        .foregroundStyle(Tokens.Role.textSecondary)
                                }
                            }
                            .frame(maxWidth: .infinity, alignment: .leading)
                            PaperIconView(.speaker, size: PaperMetrics.headerChipIcon, color: Tokens.Role.textPrimary)
                                .frame(maxHeight: .infinity, alignment: second ? .top : .center)
                                .accessibilityHidden(true)
                        }
                        .padding(EdgeInsets(top: Tokens.Space.s14, leading: Tokens.Space.s14, bottom: Tokens.Space.s14,
                                            trailing: second ? Tokens.Layout.Ipad.Grid.wordRows.columnGap + Tokens.Space.s20 : Tokens.Space.s16))
                        // SK-112 T12: one height for both columns at the usual text sizes; from
                        // the accessibility sizes the card grows with its words (never cut).
                        .frame(maxWidth: .infinity, minHeight: grid.cellHeight, maxHeight: dynamicTypeSize.isAccessibilitySize ? nil : grid.cellHeight)
                        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: radius)
                }
                .buttonStyle(.paperPress)
                .accessibilityLabel(Text(verbatim: mode == .enFirst ? term.term.en : "\(term.term.en), \(term.term.vi)"))
                .accessibilityAddTraits(.startsMediaSession)
                .accessibilityIdentifier("lesson.word_list.\(term.key)")
                .overlay(alignment: .bottomTrailing) {
                    SecondVoiceButton(say)
                }
            }
        }
        .padding(.trailing, metrics.gridTrailingInset)
    }

    private var transition: AnyTransition {
        if reduced { return .opacity }
        return .asymmetric(
            insertion: .move(edge: forward ? .trailing : .leading).combined(with: .opacity),
            removal: .move(edge: forward ? .leading : .trailing).combined(with: .opacity)
        )
    }

    /// The page shown waits for its voice (SK-070); a scene page for its guess and its last cue
    /// (SK-188), unless `-SKLearnGateOff`.
    private var held: Bool {
        if case .scene(let scene) = shownPage { return !gateOff && !session.sceneOpens(scene) }
        return session.learnGate.isLocked
    }

    private var heldReason: ExplorerNextButton.HeldReason {
        if case .scene = shownPage { return .scene }
        return .listening
    }

    private var shownPage: Page? {
        let pages = Self.pages(of: session)
        return pages.indices.contains(page) ? pages[page] : nil
    }

    /// The play the held arrow's strip follows.
    private var listening: (id: String, clips: Int)? {
        session.learnGate.page.map { ($0.utteranceID, $0.clipCount) }
    }

    /// Forward (arrow or swipe): `go` once the page has been heard; held, the arrow shakes once and
    /// nothing else happens (no page turn, no voice again, no sound).
    private func forwardOrHold(_ go: () -> Void) {
        if held { shakeHeld() } else { go() }
    }

    private func shakeHeld() {
        let now = Date()
        guard now >= shakeEnds else { return }
        shakeEnds = now.addingTimeInterval(HeldButtonMetrics.shakeDuration)
        heldTaps += 1
    }

    enum SwipeDirection: Equatable { case forward, back }

    enum SwipeAction: Equatable {
        case turn(to: Int)
        /// Forward on a page still waiting for its voice: the arrow shakes, the page stays.
        case hold
        case stay
    }

    /// A horizontal drag: to the left is forward. Mostly vertical (a page that scrolls): `nil`.
    static func swipeDirection(_ translation: CGSize) -> SwipeDirection? {
        guard translation.width != 0, abs(translation.width) > abs(translation.height) else { return nil }
        return translation.width < 0 ? .forward : .back
    }

    /// SK-188 vòng 2 (tester lỗi 1): whether a swipe turns page `current`. Not on a scene page,
    /// either way (back too): its slider and scene are dragged sideways; ◀ and ▶ of the bottom
    /// bar turn it.
    static func swipes(on pages: [Page], current: Int) -> Bool {
        guard pages.indices.contains(current) else { return true }
        if case .scene = pages[current] { return false }
        return true
    }

    /// What a swipe does on page `current` of `pageCount`: back is never held; forward waits for
    /// the page's voice like the arrow (SK-070 A2), even past the last page (the arrow shakes).
    /// `onScene`: a scene page, where a swipe does nothing (`swipes(on:current:)`).
    static func swipeAction(_ direction: SwipeDirection, current: Int, pageCount: Int, held: Bool, onScene: Bool = false) -> SwipeAction {
        if onScene { return .stay }
        switch direction {
        case .back:
            return current > 0 ? .turn(to: current - 1) : .stay
        case .forward:
            if held { return .hold }
            return current + 1 < pageCount ? .turn(to: current + 1) : .stay
        }
    }

    private func swipe(_ direction: SwipeDirection, pages: [Page]) {
        let current = min(page, max(pages.count - 1, 0))
        switch Self.swipeAction(direction, current: current, pageCount: pages.count, held: held, onScene: !Self.swipes(on: pages, current: current)) {
        case .turn(let index): turn(to: index, pages: pages)
        case .hold: shakeHeld()
        case .stay: break
        }
    }

    private func turn(to index: Int, pages: [Page]) {
        guard pages.indices.contains(index) else { return }
        forward = index > page
        withAnimation(MotionPolicy.animation(.easeInOut(duration: Tokens.Motion.Preset.slide.duration), reduced: reduced)) {
            page = index
        }
        show(pages[index], with: gate)
    }

    /// Marks a group page seen, sets its gate and plays it; "Từ mới" is silent and not held.
    private func show(_ page: Page, with driver: LearnGateDriver?) {
        switch page {
        case .group(let group):
            session.selectGroup(group.key)
            if let driver {
                driver.show(group)
            } else {
                speech?.autoplay(session.explorerGroupUtterance(group))
            }
        case .scene(let scene):
            // Before the pick the page reads its question; after it, the scene's cues speak.
            let opening = session.sceneGuess(scene) == nil ? session.sceneQuestionUtterance(scene) : nil
            if let driver {
                driver.showScene(opening: opening)
            } else if let opening {
                speech?.autoplay(opening)
            } else {
                speech?.stop()
            }
        case .words:
            if let driver { driver.showWords() } else { speech?.stop() }
        }
    }

    // MARK: Pages

    @ViewBuilder private func pageView(_ page: Page) -> some View {
        switch page {
        case .group(let group):
            if session.isExplorer { groupPage(group) } else { discovererGroupPage(group) }
        case .scene(let scene):
            ScenePage(session: session, scene: scene)
        case .words(let list):
            if session.isExplorer { wordsPage(list) } else { discovererWordsPage(list) }
        }
    }

    /// The page's picture on a piece of the group's colour, the group's name on a cut tag.
    /// `fixedHeight`: the least picture of a page that scrolls (SK-076), else it takes the room.
    private func pagePicture(_ group: ExploreGroup, name: String, fixedHeight: CGFloat? = nil, maxHeight: CGFloat? = nil) -> some View {
        let most = maxHeight ?? metrics.illustration(pictureMax)
        return GeometryReader { proxy in
            let height = min(max(proxy.size.height, PictureBookMetrics.pagePictureMin), most)
            ContentPicture(image: group.image, color: nil, size: height - 2 * Tokens.Space.s8, box: .fillWidth)
                .clipShape(RoundedRectangle(cornerRadius: radius - Tokens.Space.s8, style: .continuous))
                .padding(Tokens.Space.s8)
                .frame(width: proxy.size.width - metrics.gridTrailingInset, height: height)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: radius)
                .background {
                    RoundedRectangle(cornerRadius: radius, style: .continuous)
                        .fill(group.color.color)
                        .offset(x: Tokens.Space.s6, y: Tokens.Space.s8)
                }
                .overlay(alignment: .topLeading) {
                    PaperTag(Text(verbatim: name), style: .cut(fill: group.color.color, text: group.color.textColor))
                        .offset(x: -Tokens.Space.s6, y: -Tokens.Space.s10)
                        .accessibilityAddTraits(.isHeader)
                }
        }
        .frame(minHeight: fixedHeight ?? PictureBookMetrics.pagePictureMin, maxHeight: fixedHeight ?? most)
    }

    private var radius: CGFloat { session.isExplorer ? Tokens.Radius.explorer : Tokens.Radius.discoverer }
    private var pictureMax: CGFloat { session.isExplorer ? PictureBookMetrics.pagePictureMax : PictureBookMetrics.pagePictureMaxDiscoverer }

    /// Discoverer A2 (`learn-2`): the picture first, its sentence under it on its own paper with
    /// the speaker; the examples are read after the sentence, not printed (schema v1 has no
    /// picture for an example). "Cả hai" prints English only.
    ///
    /// SK-076 (designer 27/11, hướng A `d76-a`): a group with a `fact` has the "Bé có biết?" note
    /// under the sentence (gap 16), Explorer's `LearnFactNote` with the Discoverer radius, in the
    /// sentence's language only (Quyết định 3). When even the least picture does not fit, the
    /// page scrolls (SK-070 spec 3). A group without a fact is laid out as before.
    @ViewBuilder private func discovererGroupPage(_ group: ExploreGroup) -> some View {
        if session.showsLearnFact, group.fact != nil {
            ViewThatFits(in: .vertical) {
                discovererGroupPageContent(group, pictureHeight: nil)
                ScrollView(.vertical) {
                    discovererGroupPageContent(group, pictureHeight: PictureBookMetrics.pagePictureMin)
                }
                .scrollIndicators(.hidden)
            }
            .accessibilityElement(children: .contain)
            .accessibilityIdentifier("lesson.learn.group.\(group.key)")
        } else {
            discovererGroupPageContent(group, pictureHeight: nil)
                .accessibilityElement(children: .contain)
                .accessibilityIdentifier("lesson.learn.group.\(group.key)")
        }
    }

    private func discovererGroupPageContent(_ group: ExploreGroup, pictureHeight: CGFloat?) -> some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s14) {
            pagePicture(group, name: mode.sentence(group.label), fixedHeight: pictureHeight)
            HStack(alignment: .center, spacing: Tokens.Space.s10) {
                Text(verbatim: mode.sentence(group.sentence))
                    .typography(Tokens.Typography.itemTitle)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .accessibilityIdentifier("lesson.learn.sentence")
                ListenButton(session.explorerGroupUtterance(group), label: "lesson.listen")
            }
            .padding(EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s12, trailing: Tokens.Space.s10))
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.discoverer)
            .padding(.trailing, metrics.gridTrailingInset)
            if session.showsLearnFact, let fact = group.fact {
                LearnFactNote(fact: fact, mode: mode, showsSecond: false, cornerRadius: Tokens.Radius.discoverer)
                    .padding(.top, Tokens.Space.s16 - Tokens.Space.s14)
                    .padding(.trailing, metrics.gridTrailingInset)
                    .reveal(order: 2)
            }
        }
    }

    /// Discoverer A2 (`learn-words`): "Từ mới", then one row per word: its picture, the English
    /// word in big letters and the Vietnamese meaning under it (SK-042; English only in the
    /// English mode), a speaker. The whole row says the word.
    private func discovererWordsPage(_ list: WordList) -> some View {
        let terms = list.termKeys.compactMap { key in session.lesson.vocab.first { $0.key == key } }
        return VStack(alignment: .leading, spacing: Tokens.Space.s12) {
            PaperTag(Text("lesson.learn.words_tag"), style: .cut(eyebrow: true))
                .accessibilityAddTraits(.isHeader)
            ForEach(terms, id: \.key) { term in
                let say = session.utterance("word.\(term.key)", term.term)
                HStack(spacing: Tokens.Space.s8) {
                    Button {
                        speech?.play(say)
                    } label: {
                        HStack(spacing: Tokens.Space.s14) {
                            // dev 14/11: vocab pictures are 4 : 3.
                            ContentPicture(image: term.image, color: nil, size: metrics.illustration(PictureBookMetrics.wordPicture) * 0.75, box: .fillWidth)
                                .frame(width: metrics.illustration(PictureBookMetrics.wordPicture), height: metrics.illustration(PictureBookMetrics.wordPicture) * 0.75)
                                .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.discoverer, style: .continuous))
                            VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                                // A long word ("MAGNIFYING GLASS") breaks between words, never
                                // inside one; one word shrinks on its line (SK-047 `WordFitText`).
                                WordFitText(term.term.en.uppercased(), style: Tokens.Typography.titleS, width: nil, fixedBox: false, alignment: .leading)
                                if mode != .enFirst {
                                    Text(verbatim: term.term.vi)
                                        .typography(Tokens.Typography.bodyStrong)
                                        .foregroundStyle(Tokens.Role.textSecondary)
                                }
                            }
                            .frame(maxWidth: .infinity, alignment: .leading)
                            PaperIconView(.speaker, size: PaperMetrics.headerChipIcon, color: Tokens.Role.textPrimary)
                                .accessibilityHidden(true)
                        }
                        .padding(Tokens.Space.s8)
                        .frame(maxWidth: .infinity)
                        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.discoverer)
                    }
                    .buttonStyle(.paperPress)
                    .accessibilityLabel(Text(verbatim: mode == .enFirst ? term.term.en : "\(term.term.en), \(term.term.vi)"))
                    .accessibilityAddTraits(.startsMediaSession)
                    .accessibilityIdentifier("lesson.word_list.\(term.key)")
                    SecondVoiceButton(say)
                }
            }
        }
        .padding(.trailing, metrics.gridTrailingInset)
    }

    /// SK-070 P2 (designer 25/11): the bubble, the picture, then the "Bé có biết?" note under it.
    /// Text is never cut or shrunk: the picture takes what is left, within
    /// `[pagePictureMin, pagePictureMax] × illustration`; when even the least picture does not fit
    /// (large Dynamic Type, long lines, small phones), the picture stays at its least and the page
    /// scrolls (header, page bar and arrow stay put; the horizontal swipe still turns the page).
    private func groupPage(_ group: ExploreGroup) -> some View {
        ViewThatFits(in: .vertical) {
            groupPageContent(group, pictureHeight: nil)
            ScrollView(.vertical) {
                groupPageContent(group, pictureHeight: metrics.illustration(PictureBookMetrics.pagePictureMin))
            }
            .scrollIndicators(.hidden)
        }
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("lesson.learn.group.\(group.key)")
    }

    /// `pictureHeight`: fixed (in the scrolling page), or `nil` to take the room left.
    private func groupPageContent(_ group: ExploreGroup, pictureHeight: CGFloat?) -> some View {
        let least = metrics.illustration(PictureBookMetrics.pagePictureMin)
        let most = metrics.illustration(PictureBookMetrics.pagePictureMax)
        return VStack(alignment: .leading, spacing: Tokens.Space.s14) {
            // Explorer-A: the bubble over the picture; the speaker 72 on its right. SK-070: the
            // row is 112 high in "Cả hai" (the VI chip's touch area hangs below it).
            ExplorerSpeechRow(
                mood: .talk, lines: [group.sentence], mode: mode, showsSecond: session.showsSecondLanguage,
                listen: session.explorerGroupUtterance(group), sways: false, compactColumn: true
            )
            GeometryReader { proxy in
                let height = min(max(proxy.size.height, least), most)
                ContentPicture(image: group.image, color: nil, size: height - 2 * Tokens.Space.s8, box: .fillWidth)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.explorer - Tokens.Space.s8, style: .continuous))
                    .padding(Tokens.Space.s8)
                    .frame(width: proxy.size.width - metrics.gridTrailingInset, height: height)
                    .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.explorer)
                    // The paper sits on a piece of the group's colour (Explorer-A), not on vàng hoè.
                    .background {
                        RoundedRectangle(cornerRadius: Tokens.Radius.explorer, style: .continuous)
                            .fill(group.color.color)
                            .offset(x: Tokens.Space.s6, y: Tokens.Space.s8)
                    }
                    // The group's name: one word on a cut tag over the picture's corner.
                    .overlay(alignment: .topLeading) {
                        PaperTag(Text(verbatim: mode.name(group.label)), style: .cut(fill: group.color.color, text: group.color.textColor))
                            .offset(x: -Tokens.Space.s6, y: -Tokens.Space.s10)
                            .accessibilityAddTraits(.isHeader)
                    }
            }
            .frame(minHeight: pictureHeight ?? least, maxHeight: pictureHeight ?? most)
            // Taps go through to the VI chip's touch area that hangs over the picture's top.
            .allowsHitTesting(false)
            if let fact = group.fact {
                LearnFactNote(fact: fact, mode: mode, showsSecond: session.showsSecondLanguage)
                    .padding(.trailing, metrics.gridTrailingInset)
                    .reveal(order: 2)
            }
        }
    }

    /// "Từ mới": the lesson's words as picture cards; a tap says the word (EN, then VI in Cả hai on
    /// its own button).
    private func wordsPage(_ list: WordList) -> some View {
        let terms = list.termKeys.compactMap { key in session.lesson.vocab.first { $0.key == key } }
        return VStack(alignment: .leading, spacing: Tokens.Space.s14) {
            // App line, no clip yet (subtitle only; SK-043 main session 13/11).
            ExplorerAppLineRow(line: "lesson.explorer.learn.words_intro")
            LazyVGrid(columns: [GridItem(.flexible(), spacing: Tokens.Space.s12), GridItem(.flexible())], spacing: Tokens.Space.s12) {
                ForEach(terms, id: \.key) { term in
                    let say = session.utterance("word.\(term.key)", term.term)
                    VStack(spacing: Tokens.Space.s4) {
                    Button {
                        speech?.play(say)
                    } label: {
                        VStack(spacing: Tokens.Space.s6) {
                            ContentPicture(image: term.image, color: nil, size: metrics.illustration(LessonMetrics.sheetArt), box: .fillWidth)
                            WordFitText(term.term.en, style: Tokens.Typography.itemTitle, width: LabelWidths.explorerWordCardText(metrics: metrics))
                        }
                        .padding(Tokens.Space.s8)
                        .frame(maxWidth: .infinity)
                        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.explorer)
                    }
                    .buttonStyle(.paperPress)
                    .accessibilityLabel(Text(verbatim: term.term.en))
                    .accessibilityAddTraits(.startsMediaSession)
                    .accessibilityIdentifier("lesson.word_list.\(term.key)")
                    // Cả hai: the VI speaker under the card, not over its picture.
                    SecondVoiceButton(say)
                    }
                }
            }
            .padding(.trailing, metrics.gridTrailingInset)
        }
    }
}

extension ExplorerLearnStep.Page {
    /// The page's colour on the page bar: the group's, đỏ son for "Từ mới".
    var color: Color {
        switch self {
        case .group(let group): group.color.color
        // SK-188: the scene's mark on the page bar, chàm (the scene pages' colour on the canvas).
        case .scene: Tokens.Palette.cham
        case .words: Tokens.Role.actionPrimary
        }
    }
}

// MARK: - SK-070 pieces

/// "Bé có biết?" (SK-070 P2, designer 25/11 spec 2): a paper note under the picture, as wide as
/// it, a than tre cut tag "Did you know?" over its top edge (interface text, never read aloud),
/// the fact in the bubble's language mode, never cut or shrunk. Not a button: the big speaker
/// replays the whole page, the fact included. VoiceOver reads it after the picture.
struct LearnFactNote: View {
    let fact: Spoken
    let mode: LanguageMode
    let showsSecond: Bool
    /// SK-076: Discoverer passes `radius.discoverer` (10), to match the sentence's paper above.
    var cornerRadius: CGFloat = Tokens.Radius.bubble
    /// SK-101: Scientist (iPad Đọc) speaks to the child as "em": "Em có biết?" like the iPhone tag
    /// (`lesson.read.fact_tag`); Explorer and Discoverer keep "Bé có biết?".
    var scientist = false

    /// The tag's place from the note's top-left corner (half over the top edge).
    static let tagOffset = CGSize(width: 14, height: -13)

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            Text(verbatim: mode.sentence(fact))
                .typography(Tokens.Typography.itemTitle)
                .foregroundStyle(Tokens.Role.textPrimary)
                .fixedSize(horizontal: false, vertical: true)
            if showsSecond {
                Text(verbatim: mode.secondSentence(fact))
                    .typography(Tokens.Typography.bodyS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .multilineTextAlignment(.leading)
        .padding(EdgeInsets(top: Tokens.Space.s16, leading: Tokens.Space.s14, bottom: Tokens.Space.s12, trailing: Tokens.Space.s14))
        .frame(maxWidth: .infinity, alignment: .leading)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: cornerRadius)
        .overlay(alignment: .topLeading) {
            // SK-101 vòng 3: Scientist's tag is vàng hoè with dark words on both devices (the
            // iPhone tag on the tab row); Explorer/Discoverer keep than tre.
            PaperTag(Text(scientist ? LocalizedStringKey("lesson.read.fact_tag") : LocalizedStringKey("lesson.learn.fact_tag")),
                     style: scientist
                        ? .cut(fill: Tokens.Palette.vangHoe, text: Tokens.Role.textPrimary, eyebrow: true)
                        : .cut(fill: Tokens.Palette.thanTre, text: Tokens.Role.textOnAccent, eyebrow: true))
                .rotationEffect(Tokens.Shape.tiltTag)
                .offset(Self.tagOffset)
                .accessibilityHidden(true)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(scientist ? Text("lesson.read.fact_a11y \(spokenFact)") : Text("lesson.learn.fact_a11y \(spokenFact)"))
        .accessibilityAddTraits(.isStaticText)
        .accessibilityIdentifier("lesson.learn.fact")
    }

    private var spokenFact: String {
        showsSecond ? "\(mode.sentence(fact)) \(mode.secondSentence(fact))" : mode.sentence(fact)
    }
}

/// One shake of the held arrow per tap (SK-070 spec 4): −2°, +2°, −1°, 0° in 320 ms about the
/// bottom edge's middle. None with Reduce Motion.
struct HeldShake: ViewModifier {
    let trigger: Int
    let reduced: Bool

    func body(content: Content) -> some View {
        if reduced {
            content
        } else {
            content.keyframeAnimator(initialValue: 0.0, trigger: trigger) { view, degrees in
                view.rotationEffect(.degrees(degrees), anchor: .bottom)
            } keyframes: { _ in
                let angles = HeldButtonMetrics.shakeAngles
                let step = HeldButtonMetrics.shakeDuration / Double(angles.count)
                let curve = HeldButtonMetrics.shakeCurve
                KeyframeTrack {
                    LinearKeyframe(angles[0], duration: step, timingCurve: curve)
                    LinearKeyframe(angles[1], duration: step, timingCurve: curve)
                    LinearKeyframe(angles[2], duration: step, timingCurve: curve)
                    LinearKeyframe(angles[3], duration: step, timingCurve: curve)
                }
            }
        }
    }
}
