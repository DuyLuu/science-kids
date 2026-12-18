import AudioKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

// SK-101 (designer 02/12, canvas `Scientist-{Read,Experiment,OpenResponse}`, note `sk101Rules`):
// the pieces the three Scientist screens share. The lesson frame is Discoverer's (header with
// back, title, the step squares; the main đỏ son button at the bottom); the Scientist mark is the
// folder card with its tab (`shape.folder_*`), corners 6, touch 48, the chàm speaker.

/// Sizes of the Scientist screens with no token (`ipad-gen/gen_s101.py`).
enum ScientistMetrics {
    /// "Làm sau" beside the main button: `128` on the phone, `180` on iPad.
    static func laterWidth(regular: Bool) -> CGFloat { regular ? 180 : 128 }
    /// How far a main button's words may shrink to stay on one line.
    static let labelMinimumScale: CGFloat = 0.6
    /// The phone's arrow-only main button (`132`).
    static let phoneArrow: CGFloat = 132
    /// A paragraph bar of Đọc's indicator (`28 × 8`), the diamond of Dừng lại nghĩ (`10`).
    static let barWidth: CGFloat = 28
    static let barHeight: CGFloat = 8
    static let diamond: CGFloat = 10
    /// The picture of a choice row (`84 × 54`) and of an iPad choice card (`150`).
    static let rowPicture = CGSize(width: 84, height: 54)
    static let cardPicture: CGFloat = 150
    /// The grown-up box (`28`), the material cells' well (phone `54`, iPad `112`) and icon in it
    /// (`48`, `96`; designer lượt 2, D4).
    static let checkBox: CGFloat = 28
    static func materialPicture(regular: Bool) -> CGFloat { regular ? 112 : 54 }
    static func materialIcon(regular: Bool) -> CGFloat { regular ? 96 : 48 }
    /// Đọc iPhone (designer lượt 3): the paragraph picture shrinks from `150`
    /// (`layout.scientist.read_picture_height`) down to `88` when the page would not fit; the
    /// words never shrink. iPad portrait: `300`–`560` (`layout.ipad.read_picture_max_height_portrait`).
    /// SK-186: `104` → `88`. SK-019 vòng 2 let the header's "topic · Lesson n/N" take a second
    /// line (16 pt), so the longest paragraphs with VI on ran 4 pt under the bottom row on
    /// iPhone 16; the picture gives those 16 pt back, the words stay as they are.
    static let readPictureMinHeight: CGFloat = 88
    static let readPictureMinHeightPortrait: CGFloat = 300
    /// Đọc iPhone: a paragraph bar is `18 × 8` when the passage has 5 paragraphs or more (else
    /// `28 × 8`), so the bottom row fits 390.
    static func barWidth(paragraphs: Int, regular: Bool) -> CGFloat { !regular && paragraphs >= 5 ? 18 : barWidth }
    /// The word slip's word (`Phudu 28`): `typography.title_l`.
    static let slipWord = Tokens.Typography.titleL
    /// The phone header's lesson title: Phudu 20 (`typography.title_s` at 20), up to 2 lines.
    static let phoneTitle = Tokens.Typography(
        family: Tokens.Typography.titleS.family, size: 20, weight: Tokens.Typography.titleS.weight,
        lineHeight: Tokens.Typography.titleS.lineHeight, letterSpacing: 0, textCase: nil
    )
    /// The picture of Dừng lại nghĩ (the paragraph before, small), and of the open question.
    static let stopPicture: CGFloat = 110
    static func openPicture(regular: Bool) -> CGFloat { regular ? 200 : 130 }
    /// iPad: the sunken sheet that keeps the model answer's place (`240`).
    static let answerPlaceholder: CGFloat = 240
}

extension LanguageMode {
    /// SK-101: Scientist lines show English first, except in Tiếng Việt; the VI button of the
    /// header adds the other language under them.
    func scientistLine(_ spoken: Spoken) -> String { sentence(spoken) }
    func scientistSecond(_ spoken: Spoken) -> String { secondSentence(spoken) }
}

/// The header of a Scientist screen (canvas `header()`): back, the lesson's title over "topic ·
/// Bài n/N" (or the experiment's time), the VI button (vàng hoè when on); the step squares under
/// it on the phone, on the right of it on iPad. `counter` replaces the squares (Câu hỏi mở).
struct ScientistHeader<Counter: View>: View {
    @Bindable var session: LessonSession
    let heading: LessonHeading
    var subtitle: Text?
    let onBack: () -> Void
    @ViewBuilder var counter: Counter
    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.ageGroup) private var ageGroup
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    /// iPad (SK-101 vòng 3): the title would need a third line beside the step squares ("Vì sao
    /// có mùa? Trục Trái Đất nghiêng" was cut at "NG…"), so the squares go under the title row.
    @State private var ipadStacked = false

    private var mode: LanguageMode { session.languageMode }

    var body: some View {
        if metrics.ipadZones != nil {
            if ipadStacked {
                VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                    HStack(spacing: Tokens.Space.s16) {
                        back
                        titles.frame(maxWidth: .infinity, alignment: .leading)
                        viButton
                    }
                    steps
                        .frame(maxWidth: .infinity, alignment: .trailing)
                }
                .frame(minHeight: IPadMetrics.header(explorer: false))
            } else {
                HStack(spacing: Tokens.Space.s16) {
                    back
                    titles
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .onGeometryChange(for: CGFloat.self) { $0.size.width } action: { width in
                            if !Self.fitsTwoLines(mode.name(session.lesson.title), width: width, dynamicTypeSize: dynamicTypeSize) {
                                ipadStacked = true
                            }
                        }
                    steps
                    viButton
                }
                .frame(minHeight: IPadMetrics.header(explorer: false))
            }
        } else {
            VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                HStack(spacing: Tokens.Space.s12) {
                    back
                    titles.frame(maxWidth: .infinity, alignment: .leading)
                    viButton
                }
                .frame(minHeight: Tokens.TouchTarget.scientist)
                steps
            }
        }
    }

    /// Whether `title` in the iPad title role (`typography.title_s`, Dynamic Type capped) takes at
    /// most two lines at `width`. Once it does not, the header stays stacked (no back and forth).
    static func fitsTwoLines(_ title: String, width: CGFloat, dynamicTypeSize: DynamicTypeSize) -> Bool {
        guard width > 1 else { return true }
        let style = Tokens.Typography.titleS
        let size = SKFont.scaledSize(style.size, dynamicTypeSize: dynamicTypeSize)
        let font = SKFont.uiFont(style, size: size)
        let lineHeight = max(style.lineHeight * size, font.lineHeight)
        let paragraph = NSMutableParagraphStyle()
        paragraph.lineSpacing = max(style.lineHeight * size - font.lineHeight, 0)
        paragraph.lineBreakMode = .byWordWrapping
        let height = (title as NSString).boundingRect(
            with: CGSize(width: width, height: .greatestFiniteMagnitude),
            options: [.usesLineFragmentOrigin, .usesFontLeading],
            attributes: [.font: font, .paragraphStyle: paragraph], context: nil
        ).height
        return (height / lineHeight).rounded() <= 2
    }

    private var back: some View {
        PaperIconButton(.arrowBack, accessibilityLabel: Text("lesson.scientist.back"), action: onBack)
            .accessibilityIdentifier("lesson.back")
    }

    private var titles: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            // Designer lượt 3 (pm (e)): a long Vietnamese title ("Vì sao có mùa? Trục Trái Đất
            // nghiêng") takes two lines on the phone, Phudu 20; the row is at least 48 high.
            Text(verbatim: mode.name(session.lesson.title))
                .typography(metrics.ipadZones == nil ? ScientistMetrics.phoneTitle : Tokens.Typography.titleS)
                .lineLimit(2)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier("lesson.title")
            (subtitle ?? Text("lesson.scientist.subtitle \(mode.name(heading.topicTitle)) \(heading.lessonNumber) \(heading.lessonCount)"))
                .typography(Tokens.Typography.captionS)
                .foregroundStyle(Tokens.Role.textSecondary)
                // iPad (SK-101 vòng 3): "topic · Lesson n of N" may take a second line too.
                // SK-019 vòng 2: the phone too; at the default text size "Hệ Mặt Trời và trọng lực
                // · Lesson 2/8" and "Home experiment · 10 minutes" were cut in 213 pt.
                .lineLimit(2)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    @ViewBuilder private var steps: some View {
        if Counter.self != EmptyView.self {
            counter
        } else if metrics.ipadZones != nil {
            IPadStepSquares(phases: session.phases, current: session.phaseIndex)
        } else {
            let phases = session.phases
            let index = min(max(session.phaseIndex, 0), max(phases.count - 1, 0))
            HStack(spacing: Tokens.Space.s12) {
                StepSquaresPlain(phases: phases, current: index)
                if phases.indices.contains(index) {
                    Text("lesson.scientist.step_caption \(index + 1) \(phases.count) \(Text(StepSquaresPlain.label(phases[index])))")
                        .typography(Tokens.Typography.captionS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .lineLimit(1)
                        .accessibilityHidden(true)
                }
            }
        }
    }

    /// "Phụ đề tiếng Việt": shows or hides the Vietnamese lines of the whole screen.
    private var viButton: some View {
        Button {
            session.scientistShowsVI.toggle()
        } label: {
            Text(verbatim: "VI")
                .typography(Tokens.Typography.label, fixedBox: true)
                .foregroundStyle(Tokens.Role.textPrimary)
                .frame(width: ageGroup.touchTarget, height: ageGroup.touchTarget)
                .paperSurface(session.scientistShowsVI ? Tokens.Role.stateSelected : Tokens.Role.surfacePaper,
                              shadow: Tokens.Shadow.paper2, in: Circle())
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(Text("lesson.scientist.vi"))
        .accessibilityAddTraits(session.scientistShowsVI ? [.isSelected, .isToggle] : .isToggle)
        .accessibilityIdentifier("lesson.scientist.vi")
    }
}

extension ScientistHeader where Counter == EmptyView {
    init(session: LessonSession, heading: LessonHeading, subtitle: Text? = nil, onBack: @escaping () -> Void) {
        self.init(session: session, heading: heading, subtitle: subtitle, onBack: onBack) { EmptyView() }
    }
}

/// The folder card (thẻ sổ hồ sơ): a tab with the chàm eyebrow on top of the left edge
/// (`shape.folder_tab_height`, slanted `folder_tab_slant`), then the card (`folder_corner`).
struct FolderCard<Content: View>: View {
    let tab: Text
    var fill: Color = Tokens.Role.surfacePaper
    @ViewBuilder let content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            tab
                .typography(Tokens.Typography.eyebrow, fixedBox: true)
                .foregroundStyle(Tokens.Palette.cham)
                .lineLimit(1)
                .padding(.leading, Tokens.Space.s14)
                .padding(.trailing, Tokens.Shape.folderTabSlant + Tokens.Space.s8)
                .frame(height: Tokens.Shape.folderTabHeight)
                .background(FolderTabShape().fill(fill))
                .accessibilityAddTraits(.isHeader)
            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                content
            }
            .padding(Tokens.Space.s16)
            .frame(maxWidth: .infinity, alignment: .leading)
            .paperSurface(fill, shadow: Tokens.Shadow.paper2, in: UnevenRoundedRectangle(
                topLeadingRadius: 0, bottomLeadingRadius: Tokens.Shape.folderCorner,
                bottomTrailingRadius: Tokens.Shape.folderCorner, topTrailingRadius: Tokens.Shape.folderCorner, style: .continuous
            ))
        }
        .accessibilityElement(children: .contain)
    }
}

/// The tab: straight on the left, slanted down to the card on the right.
struct FolderTabShape: SwiftUI.Shape {
    func path(in rect: CGRect) -> Path {
        var path = Path()
        let slant = min(Tokens.Shape.folderTabSlant, rect.width / 2)
        path.move(to: CGPoint(x: rect.minX, y: rect.maxY))
        path.addLine(to: CGPoint(x: rect.minX, y: rect.minY + Tokens.Shape.folderCorner))
        path.addQuadCurve(to: CGPoint(x: rect.minX + Tokens.Shape.folderCorner, y: rect.minY), control: CGPoint(x: rect.minX, y: rect.minY))
        path.addLine(to: CGPoint(x: rect.maxX - slant, y: rect.minY))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        path.closeSubpath()
        return path
    }
}

/// A line of content with its speaker on the right and, when the VI button is on, the other
/// language under it.
struct ScientistLine: View {
    let spoken: Spoken
    let mode: LanguageMode
    let showsSecond: Bool
    var style: Tokens.Typography = Tokens.Typography.itemTitle
    var listen: Utterance?
    var listenLabel: LocalizedStringKey = "lesson.listen"
    var identifier: String?

    var body: some View {
        HStack(alignment: .top, spacing: Tokens.Space.s10) {
            VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                Text(verbatim: mode.scientistLine(spoken))
                    .typography(style)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityIdentifier(identifier ?? "")
                if showsSecond {
                    Text(verbatim: mode.scientistSecond(spoken))
                        .typography(Tokens.Typography.bodyS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            if let listen {
                ListenButton(listen, label: listenLabel, disc: .screen)
            }
        }
    }
}

/// A choice with a picture and no right answer (Dừng lại nghĩ, Dự đoán, Quan sát): chosen, the
/// vàng hoè layer and the đỏ son "Đã chọn" seal (`stamp`); never right or wrong (D6).
struct PictureChoiceButton: View {
    let choice: PictureChoice
    let mode: LanguageMode
    let showsSecond: Bool
    let chosen: Bool
    /// iPad: a card with the picture on top (three in a row); phone: a row.
    var card = false
    let identifier: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Group {
                if card {
                    VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                        ContentPicture(image: choice.image, color: nil, size: ScientistMetrics.cardPicture, box: .fillWidth)
                            .frame(height: ScientistMetrics.cardPicture)
                            .frame(maxWidth: .infinity)
                            .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.scientist, style: .continuous))
                        labels
                    }
                    .padding(Tokens.Space.s10)
                    .frame(maxHeight: .infinity, alignment: .top)
                } else {
                    HStack(spacing: Tokens.Space.s12) {
                        if choice.image != nil {
                            ContentPicture(image: choice.image, color: nil, size: ScientistMetrics.rowPicture.height, box: .fillWidth)
                                .frame(width: ScientistMetrics.rowPicture.width, height: ScientistMetrics.rowPicture.height)
                                .clipShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous))
                        }
                        labels
                    }
                    .padding(.horizontal, Tokens.Space.s10)
                    .padding(.vertical, Tokens.Space.s6)
                    .frame(minHeight: Tokens.Layout.Scientist.optionRowMinHeight)
                }
            }
            .accessibilityHidden(true)
        }
        .buttonStyle(PaperChoiceStyle(state: chosen ? .selected : .idle))
        .overlay(alignment: .topTrailing) {
            if chosen {
                Seal(icon: .tick, size: .small, accessibilityLabel: Text("lesson.scientist.chosen"))
                    .offset(x: -Tokens.Space.s8, y: -Tokens.Space.s8)
                    .accessibilityHidden(true)
            }
        }
        .accessibilityLabel(Text(verbatim: mode.spokenName(choice.label)))
        .accessibilityValue(chosen ? Text("lesson.scientist.chosen") : Text(verbatim: ""))
        .accessibilityIdentifier(identifier)
    }

    private var labels: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            Text(verbatim: mode.scientistLine(choice.label))
                .typography(Tokens.Typography.bodyStrong)
                .fixedSize(horizontal: false, vertical: true)
            if showsSecond {
                Text(verbatim: mode.scientistSecond(choice.label))
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .multilineTextAlignment(.leading)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

/// A box the child ticks (role checkbox): "Em làm cùng người lớn", an idea of the model answer.
/// Ticked: the đỏ son seal in the box and the vàng hoè layer (`stamp`).
struct ScientistCheckRow<Leading: View>: View {
    let checked: Bool
    let label: Text
    var detail: Text?
    var minHeight: CGFloat = Tokens.Layout.Scientist.choiceRowMinHeight
    let identifier: String
    @ViewBuilder var leading: Leading
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: Tokens.Space.s12) {
                ZStack {
                    RoundedRectangle(cornerRadius: Tokens.Radius.tag, style: .continuous)
                        .fill(Tokens.Role.surfaceInactive)
                        .paperShadow(Tokens.Shadow.sunken, cornerRadius: Tokens.Radius.tag)
                    if checked {
                        Seal(icon: .tick, size: .small)
                    }
                }
                .frame(width: ScientistMetrics.checkBox, height: ScientistMetrics.checkBox)
                leading
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    label
                        .typography(Tokens.Typography.bodyStrong)
                        .fixedSize(horizontal: false, vertical: true)
                    if let detail {
                        detail
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                .multilineTextAlignment(.leading)
                .frame(maxWidth: .infinity, alignment: .leading)
            }
            .padding(.horizontal, Tokens.Space.s14)
            .padding(.vertical, Tokens.Space.s8)
            .frame(minHeight: minHeight)
            .accessibilityHidden(true)
        }
        .buttonStyle(PaperChoiceStyle(state: checked ? .selected : .idle))
        .accessibilityLabel(label)
        .accessibilityAddTraits(checked ? [.isToggle, .isSelected] : .isToggle)
        .accessibilityValue(checked ? Text("lesson.scientist.checked") : Text("lesson.scientist.unchecked"))
        .accessibilityIdentifier(identifier)
    }
}

extension ScientistCheckRow where Leading == EmptyView {
    init(checked: Bool, label: Text, detail: Text? = nil, minHeight: CGFloat = Tokens.Layout.Scientist.choiceRowMinHeight,
         identifier: String, action: @escaping () -> Void) {
        self.init(checked: checked, label: label, detail: detail, minHeight: minHeight, identifier: identifier, leading: { EmptyView() }, action: action)
    }
}

/// The main button of a Scientist screen: its words shrink to fit one line (a long Vietnamese
/// label beside "Làm sau" on the phone) instead of being cut.
struct ScientistMainButton: View {
    let title: LocalizedStringKey
    var role: PaperButtonRole = .primary
    var icon: PaperIcon? = .arrowForward
    let action: () -> Void

    init(_ title: LocalizedStringKey, role: PaperButtonRole = .primary, icon: PaperIcon? = .arrowForward, action: @escaping () -> Void) {
        self.title = title
        self.role = role
        self.icon = icon
        self.action = action
    }

    var body: some View {
        TwoLayerButton(role: role, action: action) {
            // SK-019 vòng 2: two lines before the words shrink, so a long label at large text
            // ("STEP 1 DONE" beside "Làm sau") wraps instead of ending in "…"; the face's least
            // height (touch 48) stays and it grows with the second line.
            PaperButtonLabel(Text(title), icon: icon)
                .lineLimit(2)
                .multilineTextAlignment(.center)
                .fixedSize(horizontal: false, vertical: true)
                .minimumScaleFactor(ScientistMetrics.labelMinimumScale)
                // A secondary face hugs its words; "Làm sau" takes its whole slot (canvas 128 / 180).
                .frame(maxWidth: role == .secondary ? .infinity : nil)
        }
    }
}

/// "Làm sau" (D5): secondary paper, beside the main button, as wide as the canvas (128 phone,
/// 180 iPad), words centred. The canvas clock icon is not drawn (no `PaperIcon` for it yet).
struct ExperimentLaterButton: View {
    let action: () -> Void
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        ScientistMainButton("lesson.experiment.later", role: .secondary, icon: nil, action: action)
            .frame(width: ScientistMetrics.laterWidth(regular: metrics.ipadZones != nil))
            .accessibilityLabel(Text("lesson.experiment.later_a11y"))
            .accessibilityIdentifier("lesson.experiment.later")
    }
}

/// The bottom of a Scientist screen: the leading pieces, then the main button. Phone: in the
/// bar under the paper frame; iPad: the bottom right of the content (360, or 200 for an arrow).
struct ScientistBottomRow<Leading: View, Main: View>: View {
    var mainWidth: CGFloat? = nil
    @ViewBuilder let leading: Leading
    @ViewBuilder let main: Main
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        if metrics.ipadZones != nil {
            IPadPrimarySlot(width: mainWidth ?? Tokens.Layout.Ipad.primaryButtonWidth) {
                leading
            } button: {
                main
            }
        } else {
            HStack(spacing: Tokens.Space.s12) {
                leading
                // Canvas: an arrow-only button is `132` wide; one with words takes the rest.
                if mainWidth == Tokens.Layout.Ipad.arrowButtonWidth {
                    Spacer(minLength: 0)
                    main.frame(width: ScientistMetrics.phoneArrow)
                } else {
                    main.frame(maxWidth: .infinity)
                }
            }
        }
    }
}

/// A Scientist screen: the paper frame and the bottom bar on the phone; `IPadStepScreen` with
/// the bottom row under the content on iPad.
struct ScientistScreen<Header: View, Content: View, Bottom: View>: View {
    /// Receives the height the content may take (phone: the scroll view less its bottom padding;
    /// iPad: the zone between header and bottom row), for pictures that give way (Đọc). A binding
    /// to the caller's state: SK-101 vòng 3, an environment value set here never reached
    /// `ScientistReadStep`, which builds this screen (it reads its own ancestors' environment),
    /// so the paragraph picture never shrank.
    var measured: Binding<CGFloat?>? = nil
    @ViewBuilder let header: Header
    @ViewBuilder let content: Content
    @ViewBuilder let bottom: Bottom
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        if metrics.ipadZones != nil {
            IPadStepScreen {
                VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                    header.reveal(order: 0)
                    content
                        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                        .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { measured?.wrappedValue = $0 }
                    bottom
                }
            }
        } else {
            PaperFrame {
                VStack(alignment: .leading, spacing: LessonMetrics.gap) {
                    header.reveal(order: 0)
                    ScrollView {
                        content
                            .frame(maxWidth: .infinity, alignment: .topLeading)
                            .padding(.bottom, Tokens.Space.s12)
                    }
                    .scrollBounceBehavior(.basedOnSize)
                    // The vàng hoè layer of a chosen card sits a few points out to the right.
                    .scrollClipDisabled()
                    .frame(maxHeight: .infinity, alignment: .top)
                    .onGeometryChange(for: CGFloat.self) { $0.size.height } action: { measured?.wrappedValue = $0 - Tokens.Space.s12 }
                }
            }
            .safeAreaInset(edge: .bottom, spacing: 0) {
                BottomBar { bottom }
            }
        }
    }
}

