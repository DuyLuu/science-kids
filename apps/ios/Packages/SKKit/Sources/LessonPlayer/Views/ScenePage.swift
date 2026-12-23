import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// SK-188 (canvas `Discoverer-Scene`, designer "Trang cảnh trong Học"): a motion scene as a page
/// of Học, right after the page of the group it explains.
///
/// - Đoán trước: the question, 2–3 picture choices, a sunken strip "Pick one to open the scene".
///   The scene is not shown yet. One pick, never again (designer Q1).
/// - Xem: the scene (the frame's 360 × 300 u scaled to the room left; on iPad under an "Em đoán"
///   strip, on a phone the pick comes back with the explanation, SK-196), the axis's words (never
///   a number of the axis), the slider, ◀ Chạy ▶ and the cue's subtitle with its speaker. With
///   Reduce Motion off the scene runs once by itself after the pick; the child may stop, drag or
///   step at any time.
/// - Giải thích: once the last cue was reached, a sheet with the pick, its mark (right, or "not
///   quite, that is fine", never a cross, no shake) and the explanation; the last cue reads it
///   after its own line.
/// - Reduce Motion: no run by itself; Chạy is "Bước kế" (the next cue at once); the slider still
///   moves the picture.
/// - The page's arrow (the step's own) opens once the guess is picked and the last cue reached
///   (`LessonSession.sceneOpens`); nothing of the guess is scored, saved or sent.
/// - VoiceOver: the scene is one adjustable element, its name the scene's title, its value the
///   current cue's `alt`; swiping up or down goes to the next or previous cue.
struct ScenePage<Footer: View>: View {
    let session: LessonSession
    let scene: MotionScene
    /// The iPad layout (`nil` on the phone, where the step's bottom bar holds the arrow).
    var ipad: ScenePageLayout?
    /// iPad: the page turning and the arrow, at the bottom of the controls' column.
    @ViewBuilder var footer: Footer

    @State private var driver: SceneDriver
    @ReducedMotion private var reduced
    @Environment(\.speechPlayer) private var speech
    @Environment(\.layoutMetrics) private var metrics

    init(session: LessonSession, scene: MotionScene, ipad: ScenePageLayout? = nil, @ViewBuilder footer: () -> Footer) {
        self.session = session
        self.scene = scene
        self.ipad = ipad
        self.footer = footer()
        _driver = State(initialValue: SceneDriver(scene: scene, session: session))
    }

    private var mode: LanguageMode { session.languageMode }
    private var guess: String? { session.sceneGuess(scene) }
    private var playback: ScenePlayback { driver.playback }
    /// Giải thích (designer spec "trạng thái giải thích"): guessed and on the last cue. The guess
    /// strip folds into the explanation sheet, which takes the subtitle's place; leaving the last
    /// cue (drag back, ◀) gives the running layout again.
    private var explaining: Bool { guess != nil && playback.isOnLastCue }

    var body: some View {
        Group {
            if let ipad {
                ipadBody(ipad)
            } else if guess == nil {
                predictBody
            } else {
                phoneSceneBody
            }
        }
        .onAppear {
            driver.attach(speech: speech)
        }
        .onDisappear { driver.detach() }
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("lesson.scene.page")
        #if DEBUG
        .overlay(alignment: .topLeading) {
            if PlayProbe.isOn { SceneProbe(playback: playback, opens: session.sceneOpens(scene)) }
        }
        #endif
    }

    // MARK: Đoán trước

    private var predictBody: some View {
        ViewThatFits(in: .vertical) {
            predictContent
            ScrollView(.vertical) { predictContent }.scrollIndicators(.hidden)
        }
    }

    private var predictContent: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s10) {
            questionCard
            options
            pickHint
        }
        .padding(.trailing, metrics.gridTrailingInset)
        .frame(maxWidth: .infinity, alignment: .topLeading)
    }

    private var questionCard: some View {
        HStack(alignment: .top, spacing: Tokens.Space.s10) {
            Circle().fill(Tokens.Role.actionPrimary)
                .frame(width: ScenePageMetrics.bullet, height: ScenePageMetrics.bullet)
                .padding(.top, Tokens.Space.s8)
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                Text(verbatim: mode.sentence(scene.predict.question))
                    .typography(Tokens.Typography.itemTitle)
                    .fixedSize(horizontal: false, vertical: true)
                if session.showsSecondLanguage {
                    Text(verbatim: mode.secondSentence(scene.predict.question))
                        .typography(Tokens.Typography.bodyS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .accessibilityElement(children: .combine)
            .accessibilityAddTraits(.isHeader)
            .accessibilityIdentifier("lesson.scene.question")
            ListenButton(session.sceneQuestionUtterance(scene), label: "lesson.listen")
        }
        .padding(EdgeInsets(top: Tokens.Space.s10, leading: Tokens.Space.s12, bottom: Tokens.Space.s10, trailing: Tokens.Space.s8))
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        .reveal(order: 1)
    }

    @ViewBuilder private var options: some View {
        let columns = metrics.isRegular ? min(scene.predict.options.count, 3) : 1
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: Tokens.Space.s10, alignment: .top), count: columns),
                  alignment: .leading, spacing: Tokens.Space.s10) {
            ForEach(Array(scene.predict.options.enumerated()), id: \.element.key) { index, option in
                optionButton(option)
                    .reveal(order: 2 + index, step: Tokens.Motion.Stagger.stepDense)
            }
        }
    }

    private func optionButton(_ option: SceneOption) -> some View {
        Button {
            pick(option)
        } label: {
            HStack(spacing: Tokens.Space.s12) {
                ContentPicture(image: option.image, color: nil, size: ScenePageMetrics.optionPicture, box: .fillWidth)
                    .frame(width: ScenePageMetrics.optionPicture, height: ScenePageMetrics.optionPicture)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous))
                    .accessibilityHidden(true)
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: mode.sentence(option.label))
                        .typography(Tokens.Typography.bodyStrong)
                        .fixedSize(horizontal: false, vertical: true)
                    if session.showsSecondLanguage {
                        Text(verbatim: mode.secondSentence(option.label))
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .foregroundStyle(Tokens.Role.textPrimary)
            .padding(EdgeInsets(top: Tokens.Space.s8, leading: Tokens.Space.s10, bottom: Tokens.Space.s8, trailing: Tokens.Space.s12))
            .frame(maxWidth: .infinity, minHeight: ScenePageMetrics.optionHeight, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, cornerRadius: Tokens.Radius.discoverer)
            .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(Text(verbatim: spoken(option.label)))
        .accessibilityIdentifier("lesson.scene.option.\(option.key)")
    }

    /// "Pick one to open the scene": a sunken strip with a padlock, under the choices.
    private var pickHint: some View {
        HStack(spacing: Tokens.Space.s10) {
            PaperIconView(.lock, size: PaperMetrics.iconGlyphSize, color: Tokens.Role.textSecondary)
                .accessibilityHidden(true)
            Text("lesson.scene.pick_to_open", bundle: .main)
                .typography(Tokens.Typography.caption)
                .foregroundStyle(Tokens.Role.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
                .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s12, trailing: Tokens.Space.s14))
        .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunken, cornerRadius: Tokens.Radius.tag)
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("lesson.scene.pick_hint")
        .reveal(order: 5)
    }

    /// The pick: once; then the scene runs by itself unless Reduce Motion is on.
    private func pick(_ option: SceneOption) {
        guard guess == nil else { return }
        session.guessScene(scene, option: option.key)
        if reduced {
            speech?.stop()
        } else {
            driver.play()
        }
    }

    // MARK: Xem · Giải thích (phone)

    /// The scene at the top, never scrolled away, over the controls and the subtitle or the
    /// explanation. `SceneColumnLayout` gives the scene what is left once those have their own
    /// height, between `minSceneHeight` and the full width (vòng 2, tester lỗi 2), so the subtitle
    /// is always whole at the default text size.
    ///
    /// When even the least scene leaves too little (a long explanation, large text), what is under
    /// it scrolls, nothing cut and no text shrunk, and goes to the explanation sheet when that
    /// appears (vòng 3, tester lỗi A). The scene stays put, so its labels ("From above", "We see")
    /// and the explanation the child reads about them are on screen together (SK-189 mục 2).
    ///
    /// SK-196: one layout, scrolling or not. With two of them the slider under the finger was
    /// replaced when a drag left the last cue, and the drag died there. And no "Em đoán" strip on
    /// a phone while the scene runs: its 62 pt go to the scene, so the words in it can be read. The
    /// child has just picked, and the explanation says the pick again when there is something to
    /// hold it against.
    private var phoneSceneBody: some View {
        SceneColumnLayout(aspect: CGFloat(scene.frame.aspect), minScene: ScenePageMetrics.minSceneHeight, spacing: Tokens.Space.s10) {
            flexibleScene
            ScrollViewReader { proxy in
                ScrollView(.vertical) {
                    VStack(alignment: .leading, spacing: Tokens.Space.s10) { controls }
                        .frame(maxWidth: .infinity, alignment: .topLeading)
                }
                .scrollIndicators(.hidden)
                .scrollBounceBehavior(.basedOnSize)
                .scrollClipDisabled()
                .clipShape(SceneControlsClip())
                .onAppear { showExplanation(proxy) }
                .onChange(of: explaining) { showExplanation(proxy) }
            }
        }
        .padding(.trailing, metrics.gridTrailingInset)
        .frame(maxWidth: .infinity, alignment: .topLeading)
    }

    /// Scrolls the explanation sheet into view once it is laid out (anchor `.top`: when the sheet
    /// is shorter than the room it ends at the content's end, so the whole sheet shows; when
    /// taller, XXXL, it shows from its first line).
    private func showExplanation(_ proxy: ScrollViewProxy) {
        guard explaining else { return }
        Task { @MainActor in
            try? await Task.sleep(for: .milliseconds(80))
            guard explaining else { return }
            withAnimation(MotionPolicy.animation(.easeInOut(duration: Tokens.Motion.Preset.slide.duration), reduced: reduced)) {
                proxy.scrollTo(Self.explanationMark, anchor: .top)
            }
        }
    }

    /// `ScrollViewReader` id of the explanation sheet.
    private static var explanationMark: String { "lesson.scene.explained" }

    /// The scene at the widest that fits the box `SceneColumnLayout` gives it, centred.
    private var flexibleScene: some View {
        let aspect = CGFloat(scene.frame.aspect)
        return GeometryReader { proxy in
            sceneView(width: ScenePageLayout.fittedWidth(in: proxy.size, aspect: aspect))
                .frame(width: proxy.size.width, height: proxy.size.height)
        }
    }

    /// The axis row, the slider, ◀ Chạy ▶ and the subtitle.
    @ViewBuilder private var controls: some View {
        axisRow
        SceneSlider(
            fraction: fraction, label: axisLabel, value: altValue,
            cue: playback.cueIndex, cueCount: scene.cues.count,
            onChange: { driver.scrub(to: scene.axis.min + $0 * (scene.axis.max - scene.axis.min)) },
            onCue: adjust(toCue:)
        )
        buttonsRow
        if explaining { explanationSheet } else { subtitle }
    }

    private var fraction: Double {
        let span = scene.axis.max - scene.axis.min
        return span > 0 ? (playback.t - scene.axis.min) / span : 0
    }

    // MARK: Pieces

    /// The scene at `width`. For VoiceOver one adjustable element (vòng 2, tester lỗi 5): its
    /// accessibility is a stepped `Slider` over the cues, so it is announced "adjustable" and
    /// XCUI lists it as a slider (not an image); its name is the scene's title and its labels,
    /// its value the cue's `alt`; swiping up / down is ▶ / ◀.
    private func sceneView(width: CGFloat) -> some View {
        MotionSceneCanvas(scene: scene, t: playback.t, width: max(width, 1), languages: labelLanguages)
            .accessibilityRepresentation {
                Slider(value: cueBinding, in: 0...Double(max(scene.cues.count - 1, 1)), step: 1) {
                    Text(verbatim: sceneName)
                }
                .accessibilityLabel(Text(verbatim: sceneName))
                .accessibilityValue(Text(verbatim: altValue))
                .accessibilityIdentifier("lesson.scene.canvas")
            }
            .reveal(order: 2)
    }

    /// The languages of the scene's labels: as the subtitle (the second only in Song ngữ).
    private var labelLanguages: [ContentLanguage] {
        session.showsSecondLanguage ? [mode.sentenceLanguage, mode.sentenceSecondLanguage] : [mode.sentenceLanguage]
    }

    /// VoiceOver name of the scene: its title, then its labels ("From above", "We see") so the
    /// child knows the panels the `alt` speaks of. In the lesson's VoiceOver languages (SK-093).
    private var sceneName: String {
        let labels = scene.layers.compactMap(\.labelText)
        return LessonChrome.spokenLabel(mode: mode) { language in
            ([scene.title.text(in: language)] + labels.map { $0.text(in: language) }).joined(separator: ". ")
        }
    }

    /// The cue as a number for the adjustable elements: one up is ▶, one down is ◀, another
    /// value (XCUI's `adjust`) jumps to that cue.
    private var cueBinding: Binding<Double> {
        Binding(get: { Double(playback.cueIndex) }, set: { adjust(toCue: Int($0.rounded())) })
    }

    private func adjust(toCue index: Int) {
        let current = playback.cueIndex
        if index == current + 1 {
            driver.next()
        } else if index == current - 1 {
            driver.previous()
        } else if index != current {
            driver.jump(toCue: min(max(index, 0), scene.cues.count - 1))
        }
    }

    /// `alt` of the cue shown, in the lesson's VoiceOver languages (SK-093).
    private var altValue: String {
        let cue = scene.cues[playback.cueIndex]
        return LessonChrome.spokenLabel(mode: mode) { cue.alt.text(in: $0) }
    }

    private var axisLabel: String {
        LessonChrome.spokenLabel(mode: mode) { scene.axis.label.text(in: $0) }
    }

    /// "Em đoán · You guessed" and the pick, on a slip with its corner folded (Xem, iPad).
    private var guessStrip: some View {
        let option = guess.flatMap { scene.predict.option($0) }
        return VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            Text("lesson.scene.you_guessed", bundle: .main)
                .typography(Tokens.Typography.captionS)
                .foregroundStyle(Tokens.Role.textSecondary)
            if let option {
                Text(verbatim: mode.sentence(option.label))
                    .typography(Tokens.Typography.bodyStrong)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .padding(EdgeInsets(top: Tokens.Space.s8, leading: Tokens.Space.s12, bottom: Tokens.Space.s8, trailing: Tokens.Space.s16))
        .frame(maxWidth: .infinity, alignment: .leading)
        .background {
            ZStack(alignment: .topTrailing) {
                FoldCornerShape(fold: Tokens.Shape.foldCornerS).fill(Tokens.Role.surfacePaper)
                FoldFlapShape(fold: Tokens.Shape.foldCornerS).fill(Tokens.Palette.giayLomDeep)
            }
            .paperShadow(Tokens.Shadow.dropFold, in: FoldCornerShape(fold: Tokens.Shape.foldCornerS))
        }
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("lesson.scene.guess")
        .reveal(order: 1)
    }

    /// Giải thích: the sheet in the subtitle's place (torn top edge): "You guessed: <pick>" with
    /// the mark (a lá tre seal when right; "Not quite" on a folded slip otherwise, no cross, no
    /// shake), then the explanation (EN 15 bold, VI 13). Its speaker reads the last cue's line and
    /// the explanation, as the scene did on arriving.
    private var explanationSheet: some View {
        let guess = guess ?? ""
        let right = scene.predict.isCorrect(guess)
        let option = scene.predict.option(guess)
        let explanation = scene.predict.explanation(for: guess)
        return HStack(alignment: .top, spacing: Tokens.Space.s10) {
            VStack(alignment: .leading, spacing: Tokens.Space.s6) {
                HStack(alignment: .center, spacing: Tokens.Space.s8) {
                    (Text("lesson.scene.you_guessed", bundle: .main) + Text(verbatim: option.map { ": " + mode.sentence($0.label) } ?? ""))
                        .typography(Tokens.Typography.captionS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                    ChoiceMark(right ? .correct : .wrong, text: Text(right ? "lesson.scene.right" : "lesson.scene.not_yet", bundle: .main))
                        .accessibilityIdentifier(right ? "lesson.scene.mark.right" : "lesson.scene.mark.not_yet")
                }
                VStack(alignment: .leading, spacing: Tokens.Space.s6) {
                    Text(verbatim: mode.sentence(explanation))
                        .typography(Tokens.Typography.bodyStrong)
                        .fixedSize(horizontal: false, vertical: true)
                    if session.showsSecondLanguage {
                        Text(verbatim: mode.secondSentence(explanation))
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("lesson.scene.explanation")
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            ListenButton(session.sceneCueUtterance(scene, cue: scene.cues.count - 1), label: "lesson.scene.listen")
        }
        .padding(EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s10, trailing: Tokens.Space.s8))
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: TornEdgeTopShape())
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("lesson.scene.explained")
        .id(Self.explanationMark)
        .motion(Tokens.Motion.Preset.rise)
    }

    /// The axis's words (never a number of `t`) and the cue count.
    private var axisRow: some View {
        HStack(alignment: .firstTextBaseline, spacing: Tokens.Space.s10) {
            VStack(alignment: .leading, spacing: 0) {
                Text(verbatim: scene.axis.label.text(in: mode.sentenceLanguage))
                    .typography(Tokens.Typography.bodyStrong)
                    .fixedSize(horizontal: false, vertical: true)
                if session.showsSecondLanguage {
                    Text(verbatim: scene.axis.label.text(in: mode.sentenceSecondLanguage))
                        .typography(Tokens.Typography.captionS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .accessibilityHidden(true)
            Text(verbatim: "\(playback.cueIndex + 1)/\(scene.cues.count)")
                .typography(Tokens.Typography.number, fixedBox: true)
                .foregroundStyle(Tokens.Role.textSecondary)
                .accessibilityLabel(Text("lesson.scene.cue_a11y \(playback.cueIndex + 1) \(scene.cues.count)", bundle: .main))
                .accessibilityIdentifier("lesson.scene.cue_count")
        }
        .reveal(order: 3)
        // SK-196: on a phone a long explanation scrolls this row under the scene's edge. Whole or
        // not drawn, never half a line; it keeps its place and stays in the tree (VoiceOver, the
        // slider's drag). With no scroll view around it (iPad) its top is never above 0.
        .visualEffect { content, proxy in
            content.opacity(proxy.frame(in: .scrollView).minY < -0.5 ? 0 : 1)
        }
    }

    private var buttonsRow: some View {
        HStack(spacing: Tokens.Space.s10) {
            PaperIconButton(.arrowBack, accessibilityLabel: Text("lesson.scene.prev_cue", bundle: .main)) { driver.previous() }
                .accessibilityIdentifier("lesson.scene.prev")
            Button {
                if reduced {
                    driver.stepForward()
                } else if playback.isPlaying {
                    driver.pause()
                } else {
                    driver.play()
                }
            } label: {
                Text(playLabel, bundle: .main)
                    .typography(Tokens.Typography.buttonS, fixedBox: true)
                    .foregroundStyle(Tokens.Role.textPrimary)
                    .lineLimit(1)
                    .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                    .padding(.horizontal, Tokens.Space.s12)
                    .frame(maxWidth: .infinity, minHeight: metrics.touchTarget)
                    .paperSurface(Tokens.Palette.vangHoe, shadow: Tokens.Shadow.paper3, cornerRadius: Tokens.Radius.discoverer)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.paperPress)
            .accessibilityIdentifier("lesson.scene.play")
            PaperIconButton(.arrowForward, accessibilityLabel: Text("lesson.scene.next_cue", bundle: .main)) { driver.next() }
                .accessibilityIdentifier("lesson.scene.next")
        }
        .reveal(order: 4)
    }

    private var playLabel: LocalizedStringKey {
        if reduced { return "lesson.scene.step" }
        return playback.isPlaying ? "lesson.scene.pause" : "lesson.scene.play"
    }

    /// The cue's line (EN 17 bold, VI 14 in Song ngữ) on a torn slip, its speaker on the right.
    private var subtitle: some View {
        let index = playback.cueIndex
        let say = scene.cues[index].say
        return HStack(alignment: .center, spacing: Tokens.Space.s10) {
            VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                Text(verbatim: mode.sentence(say))
                    .typography(Tokens.Typography.itemTitle)
                    .fixedSize(horizontal: false, vertical: true)
                if session.showsSecondLanguage {
                    Text(verbatim: mode.secondSentence(say))
                        .typography(Tokens.Typography.bodyS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .frame(maxWidth: .infinity, minHeight: metrics.touchTarget, alignment: .leading)
            .accessibilityElement(children: .combine)
            .accessibilityIdentifier("lesson.scene.subtitle")
            ListenButton(session.sceneCueUtterance(scene, cue: index), label: "lesson.scene.listen")
        }
        .padding(EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s10, trailing: Tokens.Space.s8))
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: TornEdgeTopShape())
        .reveal(order: 5)
    }

    private func spoken(_ label: Spoken) -> String {
        session.showsSecondLanguage ? "\(mode.sentence(label)), \(mode.secondSentence(label))" : mode.sentence(label)
    }

    // MARK: iPad

    /// Landscape: the scene on the left (up to ~560 wide), the controls' column on the right with
    /// the page turning and the arrow at its bottom. Portrait: the scene over the controls, one
    /// centred column. The guess: the same columns, the choices beside each other.
    @ViewBuilder private func ipadBody(_ layout: ScenePageLayout) -> some View {
        if layout.twoColumns {
            HStack(alignment: .top, spacing: layout.gap) {
                VStack(alignment: .leading, spacing: Tokens.Space.s16) {
                    if guess == nil {
                        questionCard
                        options
                    } else {
                        sceneView(width: layout.sceneWidth)
                    }
                }
                .frame(width: layout.sceneWidth, alignment: .topLeading)
                VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                    if guess == nil {
                        pickHint
                    } else {
                        if !explaining { guessStrip }
                        controls
                    }
                    Spacer(minLength: 0)
                    footer
                }
                .frame(width: layout.controlsWidth, alignment: .topLeading)
                .frame(maxHeight: .infinity, alignment: .top)
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        } else {
            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                if guess == nil {
                    questionCard
                    options
                    pickHint
                } else {
                    if !explaining { guessStrip }
                    sceneView(width: layout.sceneWidth)
                        .frame(maxWidth: .infinity)
                    controls
                }
                Spacer(minLength: 0)
                footer
            }
            .frame(width: layout.controlsWidth, alignment: .topLeading)
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        }
    }
}

extension ScenePage where Footer == EmptyView {
    init(session: LessonSession, scene: MotionScene) {
        self.init(session: session, scene: scene, ipad: nil) { EmptyView() }
    }
}

/// Canvas sizes of the scene page with no token (`Discoverer-Scene.dc.html`).
enum ScenePageMetrics {
    /// The question's red dot (`7`).
    static let bullet: CGFloat = 7
    /// A choice: `76` high, its picture `56`.
    static let optionHeight: CGFloat = 76
    static let optionPicture: CGFloat = 56
    /// The slider: `44` high, the track `12`, the thumb `26 × 40`, its under layer `3` lower.
    static let sliderHeight: CGFloat = 44
    static let sliderTrack: CGFloat = 12
    static let thumbSize = CGSize(width: 26, height: 40)
    static let thumbUnder: CGFloat = 3
    /// Least height of the scene before the page scrolls: 264 wide, so its words (13 u,
    /// `SceneLabelStyle`) are 9.5 pt (designer SK-196).
    static let minSceneHeight: CGFloat = 220
    /// Width when a layout is measured with no width proposed (never on a real page).
    static let fallbackWidth: CGFloat = 350
}

/// SK-188: where the scene page's pieces go on iPad (designer, technical-plan B7.10), from the
/// window: landscape puts the scene (at most `sceneMaxWidth`, the frame's shape) left of a
/// controls' column `ipadLeadWidth` wide; portrait stacks them in one column at most
/// `paper_frame_max` wide. Pure, so a unit test checks every iPad size (no iPad simulator run).
struct ScenePageLayout: Equatable {
    var twoColumns: Bool
    var sceneWidth: CGFloat
    var controlsWidth: CGFloat
    var gap: CGFloat

    /// Designer: the scene grows to about 560 × 467 (pictures @2x stay sharp up to ~1.5×).
    static let sceneMaxWidth: CGFloat = 560
    /// Height of the controls' column (strip with the explanation, axis row, slider, buttons,
    /// subtitle of two lines, gaps) at the default text size: the canvas measures 412.
    static let controlsEstimate: CGFloat = 430
    /// The footer: the arrow (66) and its gap.
    static let footerEstimate: CGFloat = 66 + Tokens.Space.s12

    /// Room under the header for the page.
    static func pageHeight(_ metrics: LayoutMetrics) -> CGFloat {
        max(metrics.containerHeight - Tokens.Layout.Ipad.marginTop - Tokens.Layout.Ipad.marginBottom
            - IPadMetrics.header(explorer: false) - Tokens.Layout.Ipad.headerGap, 0)
    }

    static func ipad(_ metrics: LayoutMetrics, aspect: CGFloat) -> ScenePageLayout? {
        guard let zones = metrics.ipadZones, aspect > 0 else { return nil }
        let inner = max(metrics.containerWidth - 2 * Tokens.Layout.Ipad.marginX, 0)
        let height = pageHeight(metrics)
        switch zones {
        case .landscape:
            let controls = metrics.ipadLeadWidth
            let gap = Tokens.Layout.Ipad.zoneGapLandscape
            let scene = max(min(sceneMaxWidth, inner - controls - gap, height / aspect), 0)
            return ScenePageLayout(twoColumns: true, sceneWidth: scene.rounded(.down), controlsWidth: controls, gap: gap)
        case .portrait:
            let column = min(inner, Tokens.Layout.paperFrameMax)
            let gap = Tokens.Space.s12
            let byHeight = (height - controlsEstimate - footerEstimate - 2 * gap) / aspect
            let scene = max(min(column, sceneMaxWidth, byHeight), 0)
            return ScenePageLayout(twoColumns: false, sceneWidth: scene.rounded(.down), controlsWidth: column, gap: gap)
        }
    }

    /// The widest scene of shape `aspect` (height / width) inside `size`.
    static func fittedWidth(in size: CGSize, aspect: CGFloat) -> CGFloat {
        guard aspect > 0, size.width > 0, size.height > 0 else { return 0 }
        return min(size.width, size.height / aspect)
    }
}

/// The slider along `t`: a sunken paper groove and a đỏ son thumb. No number.
///
/// Touch (vòng 2, tester lỗi 1 và 3): only a horizontal drag moves it. The first
/// `directionSlop` points of a touch decide: mostly sideways, the thumb follows the finger; mostly
/// up or down, the touch is left to the page (it scrolls). A touch that barely moves (a tap) puts
/// the thumb where it lifts. The gesture is simultaneous, so a page that scrolls still scrolls.
///
/// VoiceOver: a stepped `Slider` over the cues (adjustable, XCUI's slider), named by the axis's
/// words, its value the cue's `alt`, like the scene.
struct SceneSlider: View {
    let fraction: Double
    let label: String
    let value: String
    let cue: Int
    let cueCount: Int
    let onChange: (Double) -> Void
    let onCue: (Int) -> Void

    @State private var direction: SliderDrag.Direction?

    var body: some View {
        GeometryReader { proxy in
            let thumb = ScenePageMetrics.thumbSize
            let usable = max(proxy.size.width - thumb.width, 1)
            ZStack(alignment: .leading) {
                Color.clear
                    .frame(height: ScenePageMetrics.sliderTrack)
                    .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunkenS, cornerRadius: Tokens.Radius.tag)
                ZStack {
                    RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous)
                        .fill(Tokens.Role.actionPrimaryUnder)
                        .offset(y: ScenePageMetrics.thumbUnder)
                    RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous)
                        .fill(Tokens.Role.actionPrimary)
                }
                .frame(width: thumb.width, height: thumb.height)
                .paperShadow(Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
                .offset(x: usable * CGFloat(min(max(fraction, 0), 1)))
            }
            .frame(width: proxy.size.width, height: proxy.size.height)
            .contentShape(Rectangle())
            .simultaneousGesture(DragGesture(minimumDistance: 0)
                .onChanged { drag in
                    if direction == nil { direction = SliderDrag.direction(of: drag.translation) }
                    guard direction == .horizontal else { return }
                    onChange(SliderDrag.fraction(x: drag.location.x, thumbWidth: thumb.width, usable: usable))
                }
                .onEnded { drag in
                    defer { direction = nil }
                    // A tap: no direction was ever decided.
                    if direction == nil, SliderDrag.direction(of: drag.translation) == nil {
                        onChange(SliderDrag.fraction(x: drag.location.x, thumbWidth: thumb.width, usable: usable))
                    }
                })
        }
        .frame(height: ScenePageMetrics.sliderHeight)
        .accessibilityRepresentation {
            Slider(value: Binding(get: { Double(cue) }, set: { onCue(Int($0.rounded())) }),
                   in: 0...Double(max(cueCount - 1, 1)), step: 1) {
                Text(verbatim: label)
            }
            .accessibilityLabel(Text(verbatim: label))
            .accessibilityValue(Text(verbatim: value))
            .accessibilityIdentifier("lesson.scene.slider")
        }
        .reveal(order: 3)
    }
}

/// The slider's touch rule, pure so a unit test checks it.
enum SliderDrag {
    enum Direction: Equatable { case horizontal, vertical }

    /// Points a touch moves before its direction is decided.
    static let directionSlop: CGFloat = 6

    /// `nil` until the touch has moved `directionSlop`; then sideways (`|dx| > |dy|`) or not.
    static func direction(of translation: CGSize) -> Direction? {
        guard hypot(translation.width, translation.height) >= directionSlop else { return nil }
        return abs(translation.width) > abs(translation.height) ? .horizontal : .vertical
    }

    /// Where the thumb's centre goes for a finger at `x`, as a fraction of the track.
    static func fraction(x: CGFloat, thumbWidth: CGFloat, usable: CGFloat) -> Double {
        Double(min(max((x - thumbWidth / 2) / max(usable, 1), 0), 1))
    }
}

/// The phone's scene page: the scene, then the scroll view with the controls. The scene gets what
/// the controls leave, between `minScene` and the full width's height; the scroll view gets the
/// rest, so it scrolls only when the least scene leaves less than its content needs.
struct SceneColumnLayout: Layout {
    var aspect: CGFloat
    var minScene: CGFloat
    var spacing: CGFloat

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout Void) -> CGSize {
        let width = proposal.width ?? ScenePageMetrics.fallbackWidth
        let heights = heights(subviews, width: width, proposed: proposal.height)
        return CGSize(width: width, height: heights.scene + spacing + heights.controls)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout Void) {
        let heights = heights(subviews, width: bounds.width, proposed: bounds.height)
        var y = bounds.minY
        for (subview, height) in zip(subviews, [heights.scene, heights.controls]) {
            subview.place(at: CGPoint(x: bounds.minX, y: y), anchor: .topLeading, proposal: ProposedViewSize(width: bounds.width, height: height))
            y += height + spacing
        }
    }

    private func heights(_ subviews: Subviews, width: CGFloat, proposed: CGFloat?) -> (scene: CGFloat, controls: CGFloat) {
        // With no height proposed a scroll view is as tall as its content.
        let controls = subviews.dropFirst().first?.sizeThatFits(ProposedViewSize(width: width, height: nil)).height ?? 0
        let full = max(width * aspect, 0)
        return SceneColumnMath.heights(controls: controls, gap: spacing, sceneRange: min(minScene, full)...full, proposed: proposed)
    }
}

/// The arithmetic of `SceneColumnLayout`, pure (unit test).
enum SceneColumnMath {
    /// The scene takes the room the controls leave (`proposed − controls − gap`) clamped to
    /// `sceneRange`; the controls their own height or, under the scene at its least, the room
    /// left (they scroll). With no height proposed: the scene at its least, the controls whole.
    static func heights(controls: CGFloat, gap: CGFloat, sceneRange: ClosedRange<CGFloat>, proposed: CGFloat?) -> (scene: CGFloat, controls: CGFloat) {
        guard let proposed, proposed.isFinite else { return (sceneRange.lowerBound, controls) }
        let scene = min(max(proposed - controls - gap, sceneRange.lowerBound), sceneRange.upperBound)
        return (scene, min(controls, max(proposed - scene - gap, 0)))
    }
}

/// The controls are cut at their top edge, where they scroll under the scene; the paper shadows at
/// their sides and bottom are not.
struct SceneControlsClip: Shape {
    func path(in rect: CGRect) -> Path {
        Path(CGRect(x: rect.minX - Tokens.Space.s10, y: rect.minY, width: rect.width + 2 * Tokens.Space.s10, height: rect.height + Tokens.Space.s6))
    }
}

#if DEBUG
/// `-SKPlayProbe YES`: `lesson.scene.probe`, the scene's state for the UI tests
/// (`t=0.00 cue=0 end=0 playing=0 opens=0`).
private struct SceneProbe: View {
    let playback: ScenePlayback
    let opens: Bool

    var body: some View {
        Text(verbatim: " ")
            .font(.system(size: 1))
            .frame(width: 1, height: 1)
            .opacity(0.01)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text(verbatim: "scene probe"))
            .accessibilityValue(Text(verbatim: String(
                format: "t=%.2f cue=%d end=%d playing=%d opens=%d",
                playback.t, playback.cueIndex, playback.reachedEnd ? 1 : 0, playback.isPlaying ? 1 : 0, opens ? 1 : 0
            )))
            .accessibilityIdentifier("lesson.scene.probe")
            .allowsHitTesting(false)
    }
}
#endif
