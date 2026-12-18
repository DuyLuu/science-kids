import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

/// Đọc, Scientist (SK-101, canvas `Scientist-Read`, `-iPad-Portrait`, `-iPad-Landscape`, note
/// `sk101Read`): one paragraph per page in the folder card "Đoạn n/N" (picture, the English text
/// with its bold words, the speaker, the Vietnamese subtitle when VI is on, "Did you know?"),
/// Dừng lại nghĩ on its own page between two paragraphs, then Từ vựng.
///
/// - A bold word opens its slip at the bottom (word, meaning, example, speaker, Đóng); a tap
///   outside closes it. VoiceOver: the words are links of the paragraph (Links rotor).
/// - Bottom: the page before | the paragraph bars (a diamond for Dừng lại nghĩ) and "Đoạn 2/4" |
///   the arrow (last paragraph: "Từ vựng"; Dừng lại nghĩ: "Đọc tiếp"; Từ vựng: on to the next step).
/// - "Did you know?" (designer lượt 3): iPhone, a vàng hoè tag on the folder card's tab row that
///   opens a slip at the bottom like the word slip; iPad, the note under the paragraph.
/// - iPhone: the paragraph picture gives way (150 → 88, SK-186) so the page fits; the words never
///   shrink. iPad portrait: the picture is 300–560 high by what the paragraph leaves.
/// - Pages `slide`; the slip `rise`; a pick `stamp`. Reduce Motion: every change at once.
/// - Nothing on these pages is scored or saved (D6).
struct ScientistReadStep: View {
    let session: LessonSession
    let heading: LessonHeading
    let onBack: () -> Void

    @State private var page = 0
    @State private var forward = true
    @State private var openTerm: ReadTerm?
    @State private var factOpen = false
    /// The paragraph picture's height once fitted (`fitPicture`); `nil`: the largest.
    @State private var pictureHeight: CGFloat?
    @ReducedMotion private var reduced
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.speechPlayer) private var speech
    /// The height the page may take (`ScientistScreen(measured:)`); `nil` before the first layout.
    @State private var contentHeight: CGFloat?
    /// The shown page's last measured height (a refit when `contentHeight` arrives later).
    @State private var pageHeight: CGFloat?

    private var mode: LanguageMode { session.languageMode }
    private var showsVI: Bool { session.scientistShowsVI }

    var body: some View {
        let pages = session.readPages
        let current = min(page, max(pages.count - 1, 0))
        let shown = pages.indices.contains(current) ? pages[current] : nil
        ScientistScreen(measured: $contentHeight) {
            ScientistHeader(session: session, heading: heading, onBack: onBack)
        } content: {
            if let shown {
                pageView(shown, zones: metrics.ipadZones)
                    .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { height in
                        pageHeight = height
                        fitPicture(pageHeight: height, page: shown)
                    }
                    .id(current)
                    .transition(transition)
            }
        } bottom: {
            bottomRow(pages: pages, current: current)
        }
        .overlay(alignment: .bottom) {
            if let openTerm, let vocab = session.vocab(openTerm.termKey) {
                wordSlip(vocab)
            } else if factOpen, metrics.ipadZones == nil, case .paragraph(let index)? = shown,
                      let fact = session.readPassage?.paragraphs[safe: index]?.fact {
                factSlip(fact, key: session.readPassage?.paragraphs[safe: index]?.key ?? "")
            }
        }
        .onAppear { speech?.stop() }
        .onChange(of: contentHeight) {
            if let pageHeight, let shown { fitPicture(pageHeight: pageHeight, page: shown) }
        }
    }

    // MARK: Pages

    @ViewBuilder private func pageView(_ page: ReadPage, zones: LayoutMetrics.IPadZones?) -> some View {
        switch page {
        case .paragraph(let index):
            if let paragraph = session.readPassage?.paragraphs[safe: index] {
                paragraphPage(paragraph, index: index, zones: zones)
            }
        case .stop:
            if let stop = session.readPassage?.stopAndThink {
                stopPage(stop, zones: zones)
            }
        case .words:
            wordsPage(zones: zones)
        }
    }

    private func paragraphPage(_ paragraph: ReadParagraph, index: Int, zones: LayoutMetrics.IPadZones?) -> some View {
        let count = session.readPassage?.paragraphs.count ?? 0
        let card = FolderCard(tab: Text("lesson.read.paragraph_tab \(index + 1) \(count)")) {
            if zones == nil, paragraph.image != nil {
                picture(paragraph.image, height: fittedPicture(regular: false))
            }
            HStack(alignment: .top, spacing: Tokens.Space.s10) {
                ReadingText(
                    text: paragraph.text.en, terms: paragraph.validTerms, openTerm: openTerm?.termKey,
                    style: zones == nil ? Tokens.Typography.reading : Tokens.Typography.readingRegular
                ) { term in open(term) }
                .frame(maxWidth: Tokens.Layout.Ipad.readingMaxWidth, alignment: .leading)
                ListenButton(session.utterance("read.\(paragraph.key)", paragraph.text), label: "lesson.read.listen", disc: .screen)
            }
            if showsVI {
                Text(verbatim: paragraph.text.vi.keepingHyphenatedWords)
                    .typography(zones == nil ? Tokens.Typography.readingVi : Tokens.Typography.readingViRegular)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: Tokens.Layout.Ipad.readingMaxWidth, alignment: .leading)
                    .accessibilityIdentifier("lesson.read.vi")
            }
            if zones != nil, let fact = paragraph.fact {
                LearnFactNote(fact: fact, mode: mode, showsSecond: showsVI, cornerRadius: Tokens.Radius.scientist, scientist: true)
                    .padding(.top, Tokens.Space.s12)
            }
        }
        .accessibilityLabel(Text("lesson.read.paragraph_a11y \(index + 1) \(count)"))
        .accessibilityIdentifier("lesson.read.paragraph.\(index + 1)")
        .overlay(alignment: .topTrailing) {
            if zones == nil, paragraph.fact != nil {
                factTag
            }
        }
        return sideBySide(card: card, image: paragraph.image, zones: zones)
    }

    private func stopPage(_ stop: StopAndThink, zones: LayoutMetrics.IPadZones?) -> some View {
        let before = session.readPassage?.paragraphs[safe: stop.afterParagraph - 1]
        let card = FolderCard(tab: Text("lesson.read.stop_tab")) {
            ScientistLine(spoken: stop.question, mode: mode, showsSecond: showsVI, listen: session.utterance("read.stop", stop.question),
                          identifier: "lesson.read.stop.question")
            VStack(spacing: Tokens.Space.s12) {
                ForEach(stop.options, id: \.key) { option in
                    PictureChoiceButton(
                        choice: option, mode: mode, showsSecond: showsVI, chosen: session.readThinkChoice == option.key,
                        identifier: "lesson.read.think.\(option.key)"
                    ) {
                        session.chooseThink(option.key)
                        speech?.play(session.utterance("read.think.\(option.key)", option.label))
                    }
                }
            }
            .accessibilityElement(children: .contain)
            .accessibilityLabel(Text("lesson.read.stop_group"))
            Text("lesson.read.stop_note")
                .typography(Tokens.Typography.caption)
                .foregroundStyle(Tokens.Role.textSecondary)
        }
        .accessibilityIdentifier("lesson.read.stop")
        return VStack(alignment: .leading, spacing: Tokens.Space.s12) {
            if zones == nil, before?.image != nil {
                // Designer lượt 2: the paragraph before, whole (fit, not cropped), on light paper.
                picture(before?.image, height: ScientistMetrics.stopPicture, fit: true)
                    .padding(Tokens.Space.s8)
                    .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.scientist)
            }
            sideBySide(card: card, image: before?.image, zones: zones, stop: true)
        }
    }

    private func wordsPage(zones: LayoutMetrics.IPadZones?) -> some View {
        let terms = (session.wordList?.termKeys ?? []).compactMap(session.vocab)
        let columns = zones == nil ? 1 : 2
        return FolderCard(tab: Text("lesson.read.words_tab")) {
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: Tokens.Space.s12, alignment: .top), count: columns),
                      alignment: .leading, spacing: Tokens.Space.s12) {
                ForEach(terms, id: \.key) { term in
                    wordRow(term)
                }
            }
        }
        .accessibilityIdentifier("lesson.read.words")
    }

    /// A word of Từ vựng: picture, the English word, its meaning (not in English mode), the
    /// example when VI is on; the whole row says the word (≥ 48, D7).
    private func wordRow(_ term: VocabTerm) -> some View {
        let say = session.utterance("word.\(term.key)", term.term)
        return Button {
            speech?.play(say)
        } label: {
            HStack(spacing: Tokens.Space.s12) {
                ContentPicture(image: term.image, color: nil, size: Tokens.TouchTarget.scientist, box: .fillWidth)
                    .frame(width: Tokens.TouchTarget.scientist, height: Tokens.TouchTarget.scientist)
                    .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous))
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: term.term.en)
                        .typography(Tokens.Typography.bodyStrong)
                    if mode != .enFirst {
                        Text(verbatim: term.term.vi.keepingHyphenatedWords)
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                PaperIconView(.speaker, size: PaperMetrics.headerChipIcon, color: Tokens.Role.textPrimary)
                    .accessibilityHidden(true)
            }
            .padding(Tokens.Space.s8)
            .frame(maxWidth: .infinity, minHeight: Tokens.Layout.Scientist.choiceRowMinHeight, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.scientist)
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(Text(verbatim: mode == .enFirst ? term.term.en : "\(term.term.en), \(term.term.vi)"))
        .accessibilityAddTraits(.startsMediaSession)
        .accessibilityIdentifier("lesson.word_list.\(term.key)")
    }

    /// iPad landscape: the card in the 640 column, the picture on the right; portrait: the
    /// picture on top, the card under it. Phone: the card alone (its picture is inside).
    /// `stop`: Dừng lại nghĩ shows the paragraph before whole (`scaledToFit`, designer lượt 2).
    @ViewBuilder private func sideBySide(card: some View, image: ContentImage?, zones: LayoutMetrics.IPadZones?, stop: Bool = false) -> some View {
        switch zones {
        case .landscape?:
            HStack(alignment: .top, spacing: Tokens.Layout.Ipad.zoneGapLandscape) {
                card.frame(width: min(Tokens.Layout.Ipad.readingMaxWidth, max(metrics.containerWidth * 0.55, 0)))
                if image != nil {
                    picture(image, height: Tokens.Layout.Ipad.readSidePictureHeight, fit: stop)
                        .padding(Tokens.Space.s10)
                        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.scientist)
                }
            }
        case .portrait?:
            VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.zoneGapPortrait) {
                if image != nil {
                    picture(image, height: stop ? ScientistMetrics.readPictureMinHeightPortrait : fittedPicture(regular: true), fit: stop)
                }
                card
            }
        case nil:
            card
        }
    }

    @ViewBuilder private func picture(_ image: ContentImage?, height: CGFloat, fit: Bool = false) -> some View {
        if fit {
            ContentPicture(image: image, color: nil, size: max(metrics.containerWidth, height), box: .whole(maxHeight: height))
                .frame(maxWidth: .infinity)
                .frame(height: height)
        } else {
            ContentPicture(image: image, color: nil, size: height, box: .fillWidth)
                .frame(maxWidth: .infinity)
                .frame(height: height)
                .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.scientist, style: .continuous))
        }
    }

    /// The paragraph picture's height: phone `150` down to `88`; iPad portrait `560` down to `300`.
    private func fittedPicture(regular: Bool) -> CGFloat {
        let range = Self.pictureRange(regular: regular)
        return min(max(pictureHeight ?? range.upperBound, range.lowerBound), range.upperBound)
    }

    static func pictureRange(regular: Bool) -> ClosedRange<CGFloat> {
        regular
            ? ScientistMetrics.readPictureMinHeightPortrait...Tokens.Layout.Ipad.readPictureMaxHeightPortrait
            : ScientistMetrics.readPictureMinHeight...Tokens.Layout.Scientist.readPictureHeight
    }

    /// Gives the paragraph picture what the page leaves: the page measured `pageHeight` with the
    /// picture at its current height; the picture takes the difference to the content height,
    /// within its range (one step: the rest of the page does not depend on the picture). Phone
    /// and iPad portrait; iPad landscape keeps `420` beside the card.
    static func fittedHeight(current: CGFloat, pageHeight: CGFloat, available: CGFloat, range: ClosedRange<CGFloat>) -> CGFloat {
        min(max(current + available - pageHeight, range.lowerBound), range.upperBound)
    }

    private func fitPicture(pageHeight: CGFloat, page: ReadPage) {
        guard case .paragraph(let index) = page, let available = contentHeight,
              session.readPassage?.paragraphs[safe: index]?.image != nil
        else { return }
        let regular: Bool
        switch metrics.ipadZones {
        case nil: regular = false
        case .portrait?: regular = true
        case .landscape?: return
        }
        let current = fittedPicture(regular: regular)
        let fitted = Self.fittedHeight(current: current, pageHeight: pageHeight, available: available, range: Self.pictureRange(regular: regular))
        if abs(fitted - current) > 0.5 { pictureHeight = fitted }
    }

    // MARK: Bottom

    private func bottomRow(pages: [ReadPage], current: Int) -> some View {
        ScientistBottomRow(mainWidth: nextIsArrow(pages: pages, current: current) ? Tokens.Layout.Ipad.arrowButtonWidth : nil) {
            if current > 0 {
                PaperIconButton(.arrowBack, accessibilityLabel: Text("lesson.read.prev")) { turn(to: current - 1) }
                    .accessibilityIdentifier("lesson.read.prev")
            }
            ReadIndicator(pages: pages, current: current)
        } main: {
            nextButton(pages: pages, current: current)
        }
    }

    private func nextIsArrow(pages: [ReadPage], current: Int) -> Bool {
        guard current + 1 < pages.count, case .paragraph = pages[current] else { return false }
        return pages[current + 1] != .words
    }

    @ViewBuilder private func nextButton(pages: [ReadPage], current: Int) -> some View {
        let next = current + 1 < pages.count ? pages[current + 1] : nil
        switch (pages.indices.contains(current) ? pages[current] : nil, next) {
        case (.stop?, _):
            ScientistMainButton("lesson.read.read_on") { turn(to: current + 1) }
                .accessibilityIdentifier("lesson.read.next")
        case (_, .words?):
            ScientistMainButton("lesson.read.to_words") { turn(to: current + 1) }
                .accessibilityIdentifier("lesson.read.next")
        case (_, .some):
            TwoLayerButton(role: .primary) { turn(to: current + 1) } label: {
                PaperIconView(.arrowForward, size: PaperMetrics.iconGlyphSize, color: Tokens.Role.textOnAccent)
            }
            .accessibilityLabel(nextParagraphLabel(next))
            .accessibilityIdentifier("lesson.read.next")
        case (_, nil):
            ScientistMainButton("lesson.read.done") { session.advance() }
                .accessibilityIdentifier("lesson.read.next")
        }
    }

    private func nextParagraphLabel(_ next: ReadPage?) -> Text {
        if case .paragraph(let index)? = next { return Text("lesson.read.next_a11y \(index + 1)") }
        return Text("lesson.read.next_stop_a11y")
    }

    private func turn(to page: Int) {
        speech?.stop()
        openTerm = nil
        factOpen = false
        forward = page > self.page
        withAnimation(reduced ? nil : .easeOut(duration: Tokens.Motion.Preset.slide.duration)) {
            self.page = page
        }
    }

    private var transition: AnyTransition {
        if reduced { return .identity }
        return .asymmetric(
            insertion: .move(edge: forward ? .trailing : .leading).combined(with: .opacity),
            removal: .opacity
        )
    }

    // MARK: Word slip

    private func open(_ term: ReadTerm) {
        guard session.vocab(term.termKey) != nil else { return }
        factOpen = false
        openTerm = term
    }

    /// iPhone "Did you know?" (designer lượt 3): the vàng hoè tag on the tab row, right of the
    /// tab, a 48 touch target that takes no height from the card; it opens the fact slip.
    private var factTag: some View {
        Button {
            openTerm = nil
            factOpen = true
        } label: {
            PaperTag(Text("lesson.read.fact_tag"), style: .cut(fill: Tokens.Palette.vangHoe, text: Tokens.Role.textPrimary, eyebrow: true))
                .rotationEffect(.degrees(-2))
                .frame(minWidth: Tokens.TouchTarget.scientist, minHeight: Tokens.TouchTarget.scientist)
                .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .offset(x: -Tokens.Space.s2, y: (Tokens.Shape.folderTabHeight - Tokens.TouchTarget.scientist) / 2)
        .accessibilityLabel(Text("lesson.read.fact_open_a11y"))
        .accessibilityAddTraits(factOpen ? .isSelected : [])
        .accessibilityIdentifier("lesson.read.fact_tag")
    }

    /// The fact's slip (canvas "Đoạn 4 · Did you know?"): the tag, the fact with its speaker and
    /// Đóng; slides up at the bottom over the bottom row, a tap outside closes it.
    private func factSlip(_ fact: Spoken, key: String) -> some View {
        let say = session.utterance("read.fact.\(key)", fact)
        return BottomSlip(label: Text("lesson.read.fact_tag"), identifier: "lesson.read.fact_slip") {
            factOpen = false
        } content: {
            PaperTag(Text("lesson.read.fact_tag"), style: .cut(fill: Tokens.Palette.vangHoe, text: Tokens.Role.textPrimary, eyebrow: true))
                .accessibilityHidden(true)
            HStack(alignment: .top, spacing: Tokens.Space.s10) {
                ScientistLine(spoken: fact, mode: mode, showsSecond: showsVI, identifier: "lesson.read.fact")
                ListenButton(say, label: "lesson.read.fact_listen", disc: .screen)
                PaperIconButton(.close, accessibilityLabel: Text("lesson.read.fact_close"), disc: .screen) { factOpen = false }
                    .accessibilityIdentifier("lesson.read.fact_close")
            }
        }
    }

    /// The word's slip (D7, canvas "Đoạn 2 · chạm từ axis"): slides up at the bottom (iPad: at
    /// the bottom of the reading column), over a clear layer that closes it when tapped.
    private func wordSlip(_ vocab: VocabTerm) -> some View {
        let say = session.utterance("word.\(vocab.key)", vocab.term, vocab.example)
        return BottomSlip(label: Text("lesson.read.slip_a11y \(vocab.term.en)"), identifier: "lesson.read.slip") {
            openTerm = nil
        } content: {
            HStack(alignment: .top, spacing: Tokens.Space.s10) {
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: vocab.term.en)
                        .typography(ScientistMetrics.slipWord)
                        .accessibilityIdentifier("lesson.read.slip.word")
                    if mode != .enFirst {
                        Text(verbatim: vocab.term.vi.keepingHyphenatedWords)
                            .typography(Tokens.Typography.bodyStrong)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                ListenButton(say, label: "lesson.read.slip.listen", disc: .screen)
                PaperIconButton(.close, accessibilityLabel: Text("lesson.read.slip.close"), disc: .screen) { openTerm = nil }
                    .accessibilityIdentifier("lesson.read.slip.close")
            }
            Text(verbatim: vocab.example.en)
                .typography(Tokens.Typography.body)
                .fixedSize(horizontal: false, vertical: true)
            if showsVI || mode == .viFirst {
                Text(verbatim: vocab.example.vi.keepingHyphenatedWords)
                    .typography(Tokens.Typography.bodyS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .id(vocab.key)
    }
}

/// A slip that slides up at the bottom (`rise`; iPad: at the bottom of the reading column),
/// over a clear layer that closes it when tapped; modal for VoiceOver.
struct BottomSlip<Content: View>: View {
    let label: Text
    let identifier: String
    let close: () -> Void
    @ViewBuilder let content: Content
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        ZStack(alignment: .bottom) {
            Color.clear
                .contentShape(Rectangle())
                .onTapGesture(perform: close)
                .accessibilityHidden(true)
            VStack(alignment: .leading, spacing: Tokens.Space.s8) {
                content
            }
            .padding(Tokens.Space.s16)
            .frame(maxWidth: metrics.ipadZones != nil ? Tokens.Layout.Ipad.readingMaxWidth : .infinity, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, cornerRadius: Tokens.Shape.folderCorner)
            .padding(.horizontal, metrics.ipadZones != nil ? Tokens.Layout.Ipad.marginX : Tokens.Space.s12)
            .padding(.bottom, Tokens.Space.s12)
            .frame(maxWidth: .infinity, alignment: metrics.ipadZones != nil ? .leading : .center)
            .motion(Tokens.Motion.Preset.rise)
            .accessibilityElement(children: .contain)
            .accessibilityAddTraits(.isModal)
            .accessibilityLabel(label)
            .accessibilityIdentifier(identifier)
        }
    }
}

/// Đọc's indicator (canvas): a bar per paragraph (read: deep giấy lõm, current: vàng hoè, to
/// come: giấy lõm), a diamond for Dừng lại nghĩ, and "Đoạn 2/4" / "Dừng lại nghĩ" / "Từ vựng".
struct ReadIndicator: View {
    let pages: [ReadPage]
    let current: Int
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        let paragraphs = pages.filter { if case .paragraph = $0 { true } else { false } }.count
        VStack(alignment: .leading, spacing: Tokens.Space.s4) {
            HStack(spacing: Tokens.Space.s4) {
                ForEach(Array(pages.enumerated()), id: \.offset) { index, page in
                    switch page {
                    case .paragraph:
                        RoundedRectangle(cornerRadius: Tokens.Radius.bar, style: .continuous)
                            .fill(fill(index))
                            .frame(width: ScientistMetrics.barWidth(paragraphs: paragraphs, regular: metrics.ipadZones != nil),
                                   height: ScientistMetrics.barHeight)
                    case .stop:
                        Rectangle()
                            .fill(fill(index))
                            .frame(width: ScientistMetrics.diamond, height: ScientistMetrics.diamond)
                            .rotationEffect(.degrees(45))
                    case .words:
                        EmptyView()
                    }
                }
            }
            caption(paragraphs: paragraphs)
                .typography(Tokens.Typography.captionS, fixedBox: true)
                .foregroundStyle(Tokens.Role.textSecondary)
                .lineLimit(1)
        }
        .fixedSize()
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(accessibility(paragraphs: paragraphs))
        .accessibilityAddTraits(.isStaticText)
        .accessibilityIdentifier("lesson.read.indicator")
    }

    private func fill(_ index: Int) -> Color {
        if index == current { return Tokens.Role.stateCurrent }
        return index < current ? Tokens.Palette.giayLomDeep : Tokens.Role.surfaceInactive
    }

    private func caption(paragraphs: Int) -> Text {
        switch pages.indices.contains(current) ? pages[current] : nil {
        case .paragraph(let index)?: Text("lesson.read.paragraph_caption \(index + 1) \(paragraphs)")
        case .stop?: Text("lesson.read.stop_caption")
        case .words?, nil: Text("lesson.read.words_caption")
        }
    }

    private func accessibility(paragraphs: Int) -> Text {
        switch pages.indices.contains(current) ? pages[current] : nil {
        case .paragraph(let index)?:
            return Text("lesson.read.paragraph_a11y \(index + 1) \(paragraphs)")
        case .stop?:
            let after = pages[..<current].filter { if case .paragraph = $0 { true } else { false } }.count
            return Text("lesson.read.stop_a11y \(after)")
        case .words?, nil:
            return Text("lesson.read.words_caption")
        }
    }
}

extension Array {
    fileprivate subscript(safe index: Int) -> Element? {
        indices.contains(index) ? self[index] : nil
    }
}
