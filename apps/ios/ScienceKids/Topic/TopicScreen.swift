import AudioKit
import ContentKit
import ContentModel
import DesignSystem
import LessonPlayer
import Profiles
import SwiftUI

/// Màn 5 · Chủ đề (canvas `Discoverer-Topic`): title, big question, level, lesson count and the
/// lesson list.
///
/// SK-030: every lesson of the syllabus shows, numbered, none locked. A written lesson opens the
/// lesson route; a lesson not written yet says "Chưa có nội dung" and, tapped, a short note. A
/// topic with no content has no big question and no words chip: title, count and the list. Words
/// of a written topic and its lessons come from the content; the others from the syllabus.
///
/// 10/11: the rows read the child's progress (`JourneyStop`). Designer 30/11 (layout A,
/// `design/play-ui/topic-lessons-spec.md`): each lesson has a picture (`LessonCovers`); lessons
/// done or still to do lie on the điệp as picture rows (a done one has the lá tre seal on its
/// picture and its best stars), and only the first written lesson not done (the topic's "Học
/// tiếp") is raised on paper, with the cut label and the screen's one looping motion. The
/// squares are the written lessons; "x/n bài" counts every lesson of the syllabus (SK-035: a
/// topic is done once all of them are).
struct TopicScreen: View {
    let app: AppModel
    let topic: JourneyTopic
    let profile: ChildProfile

    /// The unwritten lesson last tapped: its row shows the "đang soạn" note.
    @State private var noticeLesson: Int?
    /// The words chip was tapped before any lesson of the topic is done: its note shows.
    @State private var showsWordsNote = false
    /// The bottom of the screen's visible area and of the next lesson's card (global), measured
    /// once on arrival: the list scrolls to the card when it is below the first screen (spec 2.2).
    @State private var viewportBottom: CGFloat?
    @State private var nextCardBottom: CGFloat?
    @State private var checkedNextCard = false
    @Environment(\.pictureStore) private var pictureStore
    @Environment(\.layoutMetrics) private var metrics
    @ReducedMotion private var reducedMotion

    private static let nextCardID = "topic.next-card"

    var body: some View {
        let mode = profile.languageMode
        let count = topic.lessons.count
        let stop = JourneyStop(topic: topic, progress: app.lessonProgress(for: profile))
        let store = pictureStore
        // Designer 30/11 (spec 2.4): one picture per lesson, from the lessons already decoded in
        // the library (no file read; a few dozen hashes per topic), in the list's order.
        let covers = LessonCovers.covers(
            for: topic.lessons.compactMap(\.lesson),
            isPicture: { store?.hasPicture($0) ?? false }
        )
        // SK-101 D5: lessons whose home experiment was put off ("Làm sau"), on this device only.
        let savedExperiments = app.attempts.map { SavedExperimentStore(directory: $0.directory).lessons(childId: profile.id) } ?? []
        if let zones = metrics.ipadZones {
            ipadBody(zones, mode: mode, stop: stop, covers: covers, savedExperiments: savedExperiments)
        } else {
        ScrollViewReader { reader in
            PaperFrame(scrolls: true) {
                VStack(alignment: .leading, spacing: ScreenMetrics.topicGap) {
                    ScreenHeader(
                        back: .init(label: Text("topic.back"), action: app.goBack),
                        title: Text(verbatim: mode.name(topic.title)),
                        caption: caption(mode),
                        titleIdentifier: "topic.title"
                    )
                    .reveal(order: 0)
                    if showsHero {
                        hero(mode).reveal(order: 1)
                    }
                    progress(stop)
                        .reveal(order: 2)
                    LessonList(
                        topic: topic, stop: stop, mode: mode, covers: covers, savedExperiments: savedExperiments, noticeLesson: noticeLesson,
                        nextCardID: Self.nextCardID,
                        open: { lesson in
                            if let content = topic.content { app.openLesson(topicID: content.id, lessonID: lesson.id) }
                        },
                        notice: { number in
                            noticeLesson = number
                            AccessibilityNotification.Announcement(String(localized: "topic.lesson.soon_note")).post()
                        },
                        nextCardBottom: { bottom in
                            nextCardBottom = bottom
                            scrollToNextCardIfHidden(reader)
                        }
                    )
                    // Spec 2.2: the list's sizes follow the topic's age group (Explorer pictures
                    // 76), not the app's trial world.
                    .environment(\.ageGroup, Tokens.AgeGroup(rawValue: topic.ageGroup.rawValue) ?? .discoverer)
                    wordsBlock
                        .reveal(order: 3 + count)
                }
            }
            .onGeometryChange(for: CGFloat.self) { proxy in
                proxy.frame(in: .global).maxY
            } action: { bottom in
                viewportBottom = bottom
                scrollToNextCardIfHidden(reader)
            }
        }
        }
    }

    /// "Từ vựng chủ đề · n từ" and, once tapped too early, its note; nothing when the topic has no
    /// words.
    @ViewBuilder private var wordsBlock: some View {
        let words = topic.wordCount
        if words > 0 {
            VStack(alignment: .leading, spacing: Tokens.Space.s6) {
                WordsChip(count: words) { openWords() }
                if showsWordsNote {
                    Text("topic.words.note")
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textAccent)
                        .fixedSize(horizontal: false, vertical: true)
                        .motion(Tokens.Motion.Preset.pop)
                        .accessibilityIdentifier("topic.words.note")
                }
            }
        }
    }

    // MARK: iPad (SK-112 A, canvas `iPad-Topic-Portrait` / `-Landscape`)

    /// The header across the screen, then two zones. Landscape: the words column
    /// (`LayoutMetrics.ipadLeadWidth`, 372 at 1180) with the cover, the big question, the
    /// progress and the words chip | the lessons as cards in `layout.ipad.lesson_columns` (3)
    /// columns of 220. Portrait: the cover beside the progress and the question on top, the
    /// cards in 3 columns of 236 under it. VoiceOver reads the topic's zone before the lessons.
    private func ipadBody(_ zones: LayoutMetrics.IPadZones, mode: LanguageMode, stop: JourneyStop,
                          covers: [UUID: AssetHash], savedExperiments: Set<UUID>) -> some View {
        let landscape = zones == .landscape
        let cover = topic.lessons.lazy.compactMap { $0.lesson.flatMap { covers[$0.id] } }.first
        let grid = IPadLessonGrid(
            topic: topic, stop: stop, mode: mode, covers: covers, savedExperiments: savedExperiments,
            noticeLesson: noticeLesson,
            cell: landscape ? ScreenMetrics.ipadLessonCardLandscape : ScreenMetrics.ipadLessonCardPortrait,
            columnGap: landscape ? ScreenMetrics.ipadLessonColumnGapLandscape : ScreenMetrics.ipadLessonColumnGapPortrait,
            open: { lesson in
                if let content = topic.content { app.openLesson(topicID: content.id, lessonID: lesson.id) }
            },
            notice: { number in
                noticeLesson = number
                AccessibilityNotification.Announcement(String(localized: "topic.lesson.soon_note")).post()
            }
        )
        .environment(\.ageGroup, Tokens.AgeGroup(rawValue: topic.ageGroup.rawValue) ?? .discoverer)
        .padding(.vertical, Tokens.Space.s8)
        .frame(maxWidth: .infinity)
        return VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
            ScreenHeader(
                back: .init(label: Text("topic.back"), action: app.goBack),
                title: Text(verbatim: mode.name(topic.title)),
                caption: caption(mode),
                titleIdentifier: "topic.title"
            )
            .reveal(order: 0)
            if landscape {
                HStack(alignment: .top, spacing: Tokens.Layout.Ipad.zoneGapLandscape) {
                    ScrollView(.vertical) {
                        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
                            ipadCover(cover, width: nil, height: ScreenMetrics.ipadTopicCoverHeightLandscape)
                            ipadTopicText(mode, stop: stop)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.bottom, Tokens.Layout.Ipad.marginBottom)
                    }
                    .scrollIndicators(.hidden)
                    .scrollBounceBehavior(.basedOnSize)
                    .frame(width: metrics.ipadLeadWidth)
                    .accessibilityElement(children: .contain)
                    .accessibilityIdentifier("ipad.zone.lead")
                    ScrollView(.vertical) {
                        grid.padding(.bottom, Tokens.Layout.Ipad.marginBottom)
                    }
                    .scrollIndicators(.hidden)
                    .frame(maxWidth: .infinity)
                    .accessibilityElement(children: .contain)
                    .accessibilityIdentifier("ipad.zone.content")
                }
            } else {
                ScrollView(.vertical) {
                    VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.zoneGapPortrait) {
                        HStack(alignment: .top, spacing: 22) {
                            ipadCover(cover, width: ScreenMetrics.ipadTopicCoverPortrait.width, height: ScreenMetrics.ipadTopicCoverPortrait.height)
                            ipadTopicText(mode, stop: stop)
                                .frame(maxWidth: .infinity, alignment: .leading)
                        }
                        .accessibilityElement(children: .contain)
                        .accessibilityIdentifier("ipad.zone.lead")
                        grid
                            .accessibilityElement(children: .contain)
                            .accessibilityIdentifier("ipad.zone.content")
                    }
                    .padding(.bottom, Tokens.Layout.Ipad.marginBottom)
                }
                .scrollIndicators(.hidden)
            }
        }
        .padding(EdgeInsets(top: Tokens.Layout.Ipad.marginTop, leading: Tokens.Layout.Ipad.marginX, bottom: 0, trailing: Tokens.Layout.Ipad.marginX))
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .foregroundStyle(Tokens.Role.textPrimary)
        .background(Tokens.Role.bgScreen.ignoresSafeArea())
    }

    /// The topic's cover on lifted paper: the first lesson picture there is (the content has no
    /// topic art), else the topic's plate. Decorative.
    private func ipadCover(_ cover: AssetHash?, width: CGFloat?, height: CGFloat) -> some View {
        let inset = Tokens.Space.s8
        return Group {
            if let cover {
                ContentPicture(asset: cover, color: nil, size: height - 2 * inset, box: .fillWidth, cornerRadius: Tokens.Radius.discoverer)
            } else {
                TopicPlate(key: topic.key, strand: topic.strand, size: height - 2 * inset)
                    .frame(maxWidth: .infinity)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .clipped()
        .padding(inset)
        .frame(width: width, height: height)
        .frame(maxWidth: width == nil ? .infinity : nil)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.discoverer + 2)
        .accessibilityHidden(true)
        .reveal(order: 1)
    }

    /// Progress, the big question on its slip and the words chip, in that order.
    private func ipadTopicText(_ mode: LanguageMode, stop: JourneyStop) -> some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            progress(stop)
                .reveal(order: 2)
            if showsHero {
                VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                    if showsFreeTag {
                        PaperTag(Text("topic.free"), style: .cut(eyebrow: true))
                    }
                    if let question = topic.content?.topic.question {
                        questionSlip(question, mode: mode)
                    }
                }
                .padding(.vertical, Tokens.Space.s6)
                .reveal(order: 2)
            }
            wordsBlock
                .reveal(order: 3)
        }
    }

    /// Spec 2.2: on arrival, when the next lesson's card is below the first screen (lesson 7 of
    /// 14), scroll so it sits in the middle; once, and without animation under Reduce Motion.
    private func scrollToNextCardIfHidden(_ reader: ScrollViewProxy) {
        guard !checkedNextCard, let viewportBottom, let nextCardBottom else { return }
        checkedNextCard = true
        guard nextCardBottom > viewportBottom else { return }
        Task { @MainActor in
            withAnimation(MotionPolicy.animation(.default, reduced: reducedMotion)) {
                reader.scrollTo(Self.nextCardID, anchor: .center)
            }
        }
    }

    /// The words chip (SK-035, tester 10/11 #15): the Từ vựng tab lists the decks of the lessons
    /// done, so before a lesson of the topic is done it would open empty. Then the chip only says
    /// what to do (a note, read by VoiceOver).
    private func openWords() {
        if app.wordDecks(for: profile).contains(where: { $0.topic.key == topic.key }) {
            app.showTab(.words)
        } else {
            showsWordsNote = true
            AccessibilityNotification.Announcement(String(localized: "topic.words.note")).post()
        }
    }

    /// The hero holds the Free tag and the big question, both from the content: a topic without
    /// them shows none (no empty art block).
    private var showsHero: Bool {
        topic.content?.topic.question != nil || showsFreeTag
    }

    /// SK-030: off while the paid plan is (`AppFeatures.paidPlanEnabled`).
    private var showsFreeTag: Bool {
        AppFeatures.paidPlanEnabled && (topic.content?.topic.isFree ?? false)
    }

    /// Squares and "1/5 bài", read as one element (10/11): one square per written lesson, done,
    /// "Học tiếp" or still to do, and lessons done of the topic's lessons (SK-035). A topic with nothing
    /// written says "Sắp có".
    @ViewBuilder private func progress(_ stop: JourneyStop) -> some View {
        if stop.playableCount == 0 {
            Text("topic.progress_soon")
                .typography(Tokens.Typography.caption)
                .foregroundStyle(Tokens.Role.textSecondary)
                .accessibilityIdentifier("topic.progress")
        } else {
            HStack(spacing: Tokens.Space.s12) {
                LessonSquares(
                    states: stop.squareStates,
                    sizes: [PaperMetrics.progressSquare, PaperMetrics.progressSquareSmall],
                    accessibilityLabel: Text(verbatim: "")
                )
                Text("topic.progress \(stop.doneCount) \(stop.lessonCount)")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize()
                    .layoutPriority(1)
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text("progress.lessons_a11y \(stop.doneCount) \(stop.lessonCount)"))
            .accessibilityIdentifier("topic.progress")
        }
    }

    /// "<title in the other language> · Mức 2" (none in Tiếng Anh trước), as on the canvas. A new
    /// topic has no level yet, an untranslated title no second name: `nil` when neither is there.
    private func caption(_ mode: LanguageMode) -> Text? {
        let second = mode.secondName(topic.title)
        guard let level = topic.level else { return second.map { Text(verbatim: $0) } }
        let levelText = Text("topic.level \(level)")
        guard let second else { return levelText }
        return Text(verbatim: second + " · ") + levelText
    }

    /// Free tag and the big question on a tilted slip; the topic art (a plate, no art in the
    /// content yet) bleeds off the right edge as on the canvas.
    private func hero(_ mode: LanguageMode) -> some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            if showsFreeTag {
                PaperTag(Text("topic.free"), style: .cut(eyebrow: true))
                    .padding(.top, Tokens.Space.s4)
            }
            if let question = topic.content?.topic.question {
                questionSlip(question, mode: mode)
            }
        }
        .frame(maxWidth: .infinity, minHeight: ScreenMetrics.topicHeroMinHeight, alignment: .topLeading)
        .background(alignment: .topLeading) {
            TopicPlate(key: topic.key, strand: topic.strand, size: ScreenMetrics.topicArt)
                .offset(x: ScreenMetrics.topicArtOrigin.x, y: ScreenMetrics.topicArtOrigin.y)
        }
    }

    private func questionSlip(_ question: Spoken, mode: LanguageMode) -> some View {
        let listen = Utterance(id: "topic.question", [question], voice: profile.voiceMode)
        return VStack(alignment: .leading, spacing: Tokens.Space.s4) {
            Text(verbatim: mode.sentence(question))
                .typography(Tokens.Typography.sentence)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("topic.question")
            HStack(spacing: Tokens.Space.s8) {
                // SK-042: English and Tiếng Việt show one language; only "Cả hai" shows the other line.
                if mode.hidesSentenceSecondLanguage {
                    Spacer(minLength: 0)
                } else {
                    Text(verbatim: mode.secondSentence(question))
                        .typography(Tokens.Typography.body)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                        .frame(maxWidth: .infinity, alignment: .leading)
                }
                // SK-016: plays the question in the profile's voice; without a clip for that voice
                // (the fixtures, `vi` before the VI voice) the button is left out.
                ListenButton(listen, label: "topic.listen")
            }
        }
        .padding(ScreenMetrics.questionPadding)
        .frame(width: ScreenMetrics.questionWidth, alignment: .leading)
        .background(alignment: .topLeading) {
            Circle()
                .fill(Tokens.Role.textAccent)
                .frame(width: ScreenMetrics.bulletDot, height: ScreenMetrics.bulletDot)
                .offset(x: ScreenMetrics.bulletOrigin.x, y: ScreenMetrics.bulletOrigin.y)
                .accessibilityHidden(true)
        }
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        .rotationEffect(Tokens.Shape.tiltTag)
    }
}

/// The lessons of the topic, in order (layout A, designer 30/11): picture rows on the điệp, the
/// next lesson's raised card, the sunken rows of lessons not written yet.
private struct LessonList: View {
    let topic: JourneyTopic
    let stop: JourneyStop
    let mode: LanguageMode
    let covers: [UUID: AssetHash]
    /// SK-101: lessons with "Thí nghiệm để dành".
    var savedExperiments: Set<UUID> = []
    let noticeLesson: Int?
    let nextCardID: String
    let open: (Lesson) -> Void
    let notice: (Int) -> Void
    /// The next card's bottom edge (global), for the scroll on arrival.
    let nextCardBottom: (CGFloat) -> Void
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.layoutMetrics) private var layout

    var body: some View {
        let metrics = TopicListMetrics(ageGroup: ageGroup, isRegular: layout.isRegular)
        VStack(alignment: .leading, spacing: metrics.listGap) {
            ForEach(Array(topic.lessons.enumerated()), id: \.element.id) { index, item in
                Group {
                    if let lesson = item.lesson, topic.content != nil {
                        let isNext = item.number == stop.next?.number
                        OpenLessonRow(
                            number: item.number, title: mode.name(item.title), minutes: lesson.estMinutes,
                            state: stop.lessonStates[index], isNext: isNext, cover: covers[lesson.id],
                            experimentSaved: savedExperiments.contains(lesson.id)
                        ) {
                            open(lesson)
                        }
                        .modifier(NextCardAnchor(isNext: isNext, id: nextCardID, bottom: nextCardBottom))
                    } else {
                        ComingSoonLessonRow(
                            number: item.number, title: mode.name(item.title),
                            showsNote: noticeLesson == item.number
                        ) {
                            notice(item.number)
                        }
                    }
                }
                .reveal(order: 3 + index)
            }
        }
    }
}

/// SK-112 A: the lessons as cards in `layout.ipad.lesson_columns` (3) columns of `cell`, in order
/// (VoiceOver reads them row by row). The same rows as the phone, drawn as cards.
private struct IPadLessonGrid: View {
    let topic: JourneyTopic
    let stop: JourneyStop
    let mode: LanguageMode
    let covers: [UUID: AssetHash]
    let savedExperiments: Set<UUID>
    let noticeLesson: Int?
    let cell: CGFloat
    let columnGap: CGFloat
    let open: (Lesson) -> Void
    let notice: (Int) -> Void

    var body: some View {
        let columns = Array(
            repeating: GridItem(.fixed(cell), spacing: columnGap, alignment: .top),
            count: Tokens.Layout.Ipad.lessonColumns
        )
        LazyVGrid(columns: columns, alignment: .center, spacing: ScreenMetrics.ipadLessonRowGap) {
            ForEach(Array(topic.lessons.enumerated()), id: \.element.id) { index, item in
                Group {
                    if let lesson = item.lesson, topic.content != nil {
                        OpenLessonRow(
                            number: item.number, title: mode.name(item.title), minutes: lesson.estMinutes,
                            state: stop.lessonStates[index], isNext: item.number == stop.next?.number, cover: covers[lesson.id],
                            experimentSaved: savedExperiments.contains(lesson.id), cardWidth: cell
                        ) {
                            open(lesson)
                        }
                    } else {
                        ComingSoonLessonRow(
                            number: item.number, title: mode.name(item.title),
                            showsNote: noticeLesson == item.number, cardWidth: cell
                        ) {
                            notice(item.number)
                        }
                    }
                }
                .reveal(order: 3 + index)
            }
        }
    }
}

/// The next lesson's card: its scroll id and its measured bottom edge.
private struct NextCardAnchor: ViewModifier {
    let isNext: Bool
    let id: String
    let bottom: (CGFloat) -> Void

    func body(content: Content) -> some View {
        if isNext {
            content
                .id(id)
                .onGeometryChange(for: CGFloat.self) { proxy in
                    proxy.frame(in: .global).maxY
                } action: { value in
                    bottom(value)
                }
        } else {
            content
        }
    }
}

/// Sizes of the Topic list, layout A (designer `topic-lessons-spec.md` 2.2, 30/11): Discoverer
/// and Explorer on the phone, and the iPad paper frame (regular width, any age group).
struct TopicListMetrics: Equatable {
    let isExplorer: Bool
    let isRegular: Bool

    init(ageGroup: Tokens.AgeGroup, isRegular: Bool) {
        self.isExplorer = ageGroup == .explorer
        self.isRegular = isRegular
    }

    private func pick(_ discoverer: CGFloat, _ explorer: CGFloat, _ regular: CGFloat) -> CGFloat {
        isRegular ? regular : isExplorer ? explorer : discoverer
    }

    // MARK: Picture rows (done, not started, under way but not next) and lessons not written

    /// Gap between the rows of the list.
    var listGap: CGFloat { pick(Tokens.Space.s2, Tokens.Space.s4, Tokens.Space.s4) }
    var rowMinHeight: CGFloat { pick(80, 88, 96) }
    /// top 6, bottom 6, trailing 6, leading 0.
    var rowPadding: EdgeInsets { EdgeInsets(top: Tokens.Space.s6, leading: 0, bottom: Tokens.Space.s6, trailing: Tokens.Space.s6) }
    var thumb: CGFloat { pick(68, 76, 84) }
    var thumbRadius: CGFloat { pick(8, 12, 10) }
    /// Picture → text.
    var gap: CGFloat { pick(Tokens.Space.s14, Tokens.Space.s16, Tokens.Space.s18) }
    /// Gap inside the text column of a row (canvas 3).
    var textGap: CGFloat { 3 }
    var title: Tokens.Typography { Self.text(pick(16, 17, 18), weight: Tokens.FontWeight.textBold, lineHeight: 1.25) }
    var soonTitle: Tokens.Typography { Self.text(pick(15, 16, 16), weight: Tokens.FontWeight.textBold, lineHeight: 1.25) }
    var caption: Tokens.Typography { Self.text(pick(13, 14, 14), weight: Tokens.FontWeight.textSemibold, lineHeight: 1.25) }
    /// The lá tre seal on a done lesson's picture, its corner (+7, +6) past the picture's.
    var seal: CGFloat { pick(24, 28, 28) }
    var sealOffset: CGSize { CGSize(width: 7, height: 6) }
    /// The number on a picture-less square (Phudu 24/900).
    var number: Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.display, size: 24, weight: Tokens.FontWeight.displayBlack,
                          lineHeight: 1.1, letterSpacing: 0, textCase: nil)
    }

    // MARK: The next lesson's card

    var nextMinHeight: CGFloat { pick(104, 116, 132) }
    var nextPadding: CGFloat { Tokens.Space.s10 }
    /// top 4, bottom 10, trailing 6: room for the vàng hoè offset shadow.
    var nextMargin: EdgeInsets { EdgeInsets(top: Tokens.Space.s4, leading: 0, bottom: Tokens.Space.s10, trailing: Tokens.Space.s6) }
    var nextThumb: CGFloat { pick(84, 96, 112) }
    func nextRadius(_ ageGroup: Tokens.AgeGroup) -> CGFloat { isRegular ? Tokens.Radius.discoverer : ageGroup.radius }
    var nextTitle: Tokens.Typography { Self.text(pick(17, 18, 20), weight: Tokens.FontWeight.textBold, lineHeight: 1.25) }
    var nextTextGap: CGFloat { Tokens.Space.s4 }
    var play: CGFloat { pick(48, 56, 56) }

    private static func text(_ size: CGFloat, weight: Int, lineHeight: CGFloat) -> Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.text, size: size, weight: weight,
                          lineHeight: lineHeight, letterSpacing: 0, textCase: nil)
    }
}

/// A written lesson (layout A, designer 30/11). The topic's next lesson (`isNext`, the first
/// written one not done) is the list's one raised piece of paper: picture, the cut "HỌC TIẾP" /
/// "ĐANG HỌC" label, title, "Bài 3 · ~8 phút" and the play disc with the screen's one looping
/// motion. Every other lesson is a picture row lying on the điệp: the picture (the lá tre seal on
/// it when done), title and "Bài 2 · Đã xong" with its stars, "Bài 5 · Đang học" or
/// "Bài 4 · ~8 phút". The whole row is the button; the picture is decorative.
private struct OpenLessonRow: View {
    let number: Int
    let title: String
    let minutes: Int
    let state: JourneyLessonState
    let isNext: Bool
    /// The thumbnail (`LessonCovers`), `nil`: the sunken square with the number.
    let cover: AssetHash?
    /// SK-101 D5: the home experiment was put off ("Thí nghiệm để dành", this device only).
    var experimentSaved = false
    /// SK-112 A: the iPad card of this width (picture on top, "Bài n", title) instead of the row.
    var cardWidth: CGFloat? = nil
    let action: () -> Void
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.layoutMetrics) private var layout

    private var metrics: TopicListMetrics { TopicListMetrics(ageGroup: ageGroup, isRegular: layout.isRegular) }

    /// "Thí nghiệm để dành": a small chàm tag under the status.
    @ViewBuilder private var savedTag: some View {
        if experimentSaved {
            PaperTag(Text("topic.lesson.experiment_saved"), style: .cut(fill: Tokens.Palette.cham, text: Tokens.Role.textOnAccent, eyebrow: true))
                .accessibilityIdentifier("topic.lesson.experiment_saved")
        }
    }

    var body: some View {
        Button(action: action) {
            if let cardWidth { card(cardWidth) } else if isNext { nextCard } else { pictureRow }
        }
        .buttonStyle(.paperPress)
        .padding(isNext && cardWidth == nil ? metrics.nextMargin : EdgeInsets())
        .accessibilityLabel(experimentSaved ? accessibilityText + Text(verbatim: ". ") + Text("topic.lesson.experiment_saved") : accessibilityText)
        .accessibilityIdentifier("topic.lesson.\(number)")
    }

    private var pictureRow: some View {
        HStack(spacing: metrics.gap) {
            LessonThumb(cover: cover, number: number, side: metrics.thumb, radius: metrics.thumbRadius, metrics: metrics)
                .overlay(alignment: .bottomTrailing) {
                    if case .done = state {
                        DoneSeal(side: metrics.seal)
                            .offset(metrics.sealOffset)
                    }
                }
            VStack(alignment: .leading, spacing: metrics.textGap) {
                Text(verbatim: title)
                    .typography(metrics.title)
                    .lineLimit(3)
                    .fixedSize(horizontal: false, vertical: true)
                status
                    .typography(metrics.caption)
                savedTag
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .multilineTextAlignment(.leading)
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .padding(metrics.rowPadding)
        .frame(maxWidth: .infinity, minHeight: metrics.rowMinHeight, alignment: .leading)
        .contentShape(Rectangle())
    }

    private var nextCard: some View {
        HStack(spacing: metrics.gap) {
            LessonThumb(cover: cover, number: number, side: metrics.nextThumb, radius: metrics.thumbRadius, metrics: metrics)
            VStack(alignment: .leading, spacing: metrics.nextTextGap) {
                PaperTag(Text(isGoing ? "topic.lesson.tag_going" : "topic.lesson.tag_next"), style: .cut(eyebrow: true))
                Text(verbatim: title)
                    .typography(metrics.nextTitle)
                    .lineLimit(3)
                    .fixedSize(horizontal: false, vertical: true)
                Text("topic.lesson.number_min \(number) \(minutes)")
                    .typography(metrics.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                savedTag
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .multilineTextAlignment(.leading)
            // Decorative: the whole card is the button (VoiceOver reads the card's label).
            PaperPlayDisc(size: metrics.play)
                .motion(Tokens.Motion.Preset.nudge)
                .accessibilityHidden(true)
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .padding(metrics.nextPadding)
        .frame(maxWidth: .infinity, minHeight: metrics.nextMinHeight, alignment: .leading)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.offsetAccent, cornerRadius: metrics.nextRadius(ageGroup))
    }

    /// SK-112 A (canvas `iPad-Topic-*`): the picture (0.66 of the width) on top, the status and
    /// the title under it. The next lesson is raised on the vàng hoè layer with the cut label on
    /// its picture; a done one has the lá tre seal on its picture's corner.
    private func card(_ width: CGFloat) -> some View {
        let inner = width - 2 * ScreenMetrics.ipadLessonCardPadding
        let pictureHeight = (width * ScreenMetrics.ipadLessonPictureShare).rounded()
        let radius = metrics.nextRadius(ageGroup)
        return VStack(alignment: .leading, spacing: Tokens.Space.s6) {
            Group {
                if let cover {
                    ContentPicture(asset: cover, color: nil, size: pictureHeight, box: .fillWidth, cornerRadius: radius - Tokens.Space.s4)
                } else {
                    Text(verbatim: "\(number)")
                        .typography(metrics.number, fixedBox: true)
                        .foregroundStyle(Tokens.Role.textAccent)
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunken, cornerRadius: radius - Tokens.Space.s4)
                }
            }
            .frame(width: inner, height: pictureHeight)
            .clipped()
            .overlay(alignment: .topLeading) {
                if isNext {
                    PaperTag(Text(isGoing ? "topic.lesson.tag_going" : "topic.lesson.tag_next"), style: .cut(eyebrow: true))
                        .padding(Tokens.Space.s8)
                }
            }
            .overlay(alignment: .topTrailing) {
                if case .done = state {
                    DoneSeal(side: metrics.seal)
                        .offset(x: metrics.sealOffset.width, y: -metrics.sealOffset.height)
                }
            }
            .accessibilityHidden(true)
            status
                .typography(metrics.caption)
                .padding(.horizontal, Tokens.Space.s4)
            Text(verbatim: title)
                .typography(isNext ? metrics.nextTitle : metrics.title)
                .lineLimit(3)
                .fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, Tokens.Space.s4)
            savedTag
        }
        .multilineTextAlignment(.leading)
        .foregroundStyle(Tokens.Role.textPrimary)
        .padding(ScreenMetrics.ipadLessonCardPadding)
        .frame(width: width, alignment: .topLeading)
        .paperSurface(Tokens.Role.surfacePaper, shadow: isNext ? Tokens.Shadow.offsetAccent : Tokens.Shadow.paper2, cornerRadius: radius)
        .offset(y: isNext ? -Tokens.Space.s6 : 0)
    }

    private var isGoing: Bool {
        if case .inProgress = state { true } else { false }
    }

    /// "Bài 2 · Đã xong" + stars (the lá tre is on the seal: on điệp it reads only 4.19:1);
    /// "Bài 5 · Đang học" in đỏ son; "Bài 4 · ~8 phút".
    @ViewBuilder private var status: some View {
        switch state {
        case .done(let stars):
            HStack(spacing: Tokens.Space.s6) {
                Text("topic.lesson.number_done \(number)").foregroundStyle(Tokens.Role.textSecondary)
                LessonStars(count: stars)
            }
        case .inProgress:
            Text("topic.lesson.number_going \(number)").foregroundStyle(Tokens.Role.textAccent)
        case .notStarted, .comingSoon:
            Text("topic.lesson.number_min \(number) \(minutes)").foregroundStyle(Tokens.Role.textSecondary)
        }
    }

    private var accessibilityText: Text {
        switch state {
        case .done(let stars):
            Text("topic.lesson.done_a11y \(number) \(title) \(stars)")
        case .inProgress:
            Text("topic.lesson.open_a11y \(number) \(title) \(minutes)")
        case .notStarted, .comingSoon:
            isNext
                ? Text("topic.lesson.next_a11y \(number) \(title) \(minutes)")
                : Text("topic.lesson.ready_a11y \(number) \(title) \(minutes)")
        }
    }
}

/// A lesson of the syllabus not written yet (SK-030): the sunken square with its number, title,
/// "Chưa có nội dung", on the điệp like the picture rows. A button, so a tap says so gently: the
/// note below the title.
private struct ComingSoonLessonRow: View {
    let number: Int
    let title: String
    let showsNote: Bool
    /// SK-112 A: the iPad card (sunken paper, the number where the picture would be).
    var cardWidth: CGFloat? = nil
    let action: () -> Void
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.layoutMetrics) private var layout

    var body: some View {
        let metrics = TopicListMetrics(ageGroup: ageGroup, isRegular: layout.isRegular)
        Button(action: action) {
            if let cardWidth {
                card(cardWidth, metrics: metrics)
            } else {
                row(metrics)
            }
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(Text("topic.lesson.soon_a11y \(number) \(title)"))
        .accessibilityIdentifier("topic.lesson.soon.\(number)")
    }

    private func card(_ width: CGFloat, metrics: TopicListMetrics) -> some View {
        let radius = metrics.nextRadius(ageGroup)
        return VStack(alignment: .leading, spacing: Tokens.Space.s6) {
            Text(verbatim: "\(number)")
                .typography(metrics.number, fixedBox: true)
                .frame(maxWidth: .infinity)
                .frame(height: (width * ScreenMetrics.ipadLessonPictureShare).rounded())
                .paperSurface(Tokens.Role.surfaceSunken, cornerRadius: radius - Tokens.Space.s4)
                .accessibilityHidden(true)
            Text("topic.lesson.soon")
                .typography(Tokens.Typography.captionS)
                .padding(.horizontal, Tokens.Space.s4)
            Text(verbatim: title)
                .typography(metrics.soonTitle)
                .lineLimit(3)
                .fixedSize(horizontal: false, vertical: true)
                .padding(.horizontal, Tokens.Space.s4)
            if showsNote {
                Text("topic.lesson.soon_note")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textAccent)
                    .fixedSize(horizontal: false, vertical: true)
                    .padding(.horizontal, Tokens.Space.s4)
                    .motion(Tokens.Motion.Preset.pop)
            }
        }
        .multilineTextAlignment(.leading)
        .foregroundStyle(Tokens.Role.textSecondary)
        .padding(ScreenMetrics.ipadLessonCardPadding)
        .frame(width: width, alignment: .topLeading)
        .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunken, cornerRadius: radius)
    }

    private func row(_ metrics: TopicListMetrics) -> some View {
            HStack(spacing: metrics.gap) {
                LessonThumb(cover: nil, number: number, side: metrics.thumb, radius: metrics.thumbRadius,
                            metrics: metrics, numberColor: Tokens.Role.textSecondary)
                VStack(alignment: .leading, spacing: metrics.textGap) {
                    Text(verbatim: title)
                        .typography(metrics.soonTitle)
                        .lineLimit(3)
                        .fixedSize(horizontal: false, vertical: true)
                    Text("topic.lesson.soon")
                        .typography(Tokens.Typography.captionS)
                    if showsNote {
                        Text("topic.lesson.soon_note")
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textAccent)
                            .fixedSize(horizontal: false, vertical: true)
                            .padding(.top, Tokens.Space.s4)
                            .motion(Tokens.Motion.Preset.pop)
                    }
                }
                .foregroundStyle(Tokens.Role.textSecondary)
                .frame(maxWidth: .infinity, alignment: .leading)
                .multilineTextAlignment(.leading)
            }
            .padding(metrics.rowPadding)
            .frame(maxWidth: .infinity, minHeight: metrics.rowMinHeight, alignment: .leading)
            .contentShape(Rectangle())
    }
}

/// A lesson's picture, square, cropped to fill (`ContentPicture`, `shadow.paper_1`); without one
/// (no picture in the lesson, or a lesson not written) the sunken square with the lesson's
/// number: đỏ son for a written lesson, `text_secondary` for one not written yet. Decorative.
private struct LessonThumb: View {
    let cover: AssetHash?
    let number: Int
    let side: CGFloat
    let radius: CGFloat
    let metrics: TopicListMetrics
    var numberColor: Color = Tokens.Role.textAccent

    var body: some View {
        Group {
            if let cover {
                ContentPicture(asset: cover, color: nil, size: side, box: .square, cornerRadius: radius)
            } else {
                Text(verbatim: "\(number)")
                    .typography(metrics.number, fixedBox: true)
                    .foregroundStyle(numberColor)
                    .frame(width: side, height: side)
                    .paperSurface(Tokens.Role.surfaceInactive, shadow: Tokens.Shadow.sunken, cornerRadius: radius)
            }
        }
        .accessibilityHidden(true)
    }
}

/// "Từ vựng chủ đề · n từ": goes to the Words tab once a lesson of the topic is done (SK-035).
private struct WordsChip: View {
    let count: Int
    let action: () -> Void
    @Environment(\.ageGroup) private var ageGroup

    var body: some View {
        Button(action: action) {
            HStack(spacing: Tokens.Space.s8) {
                Circle()
                    .fill(Tokens.Role.textAccent)
                    .frame(width: ScreenMetrics.bulletDot, height: ScreenMetrics.bulletDot)
                PaperIconView(.book, size: ScreenMetrics.wordsIcon)
                Text("topic.words \(count)")
                    .typography(Tokens.Typography.bodyStrong)
                    .foregroundStyle(Tokens.Role.textPrimary)
                PaperIconView(.arrowForward, size: ScreenMetrics.wordsArrow)
            }
            .padding(.leading, Tokens.Space.s12)
            .padding(.trailing, Tokens.Space.s14)
            .frame(minHeight: ageGroup.touchTarget)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        }
        .buttonStyle(.paperPress)
        .accessibilityIdentifier("topic.words")
    }
}
