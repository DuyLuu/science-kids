import ContentModel
import DesignSystem
import Reports
import SwiftUI
import Sync

// SK-185: pieces of the parent report (canvas `Account-Report`, `Account-Report-iPad`; designer
// spec in the ticket, decisions 18–21). Colours, type, radii and shadows come from the tokens; no
// outline on paper shapes, no gradient, no red / green for right and wrong.

/// Sizes and type of the report (designer decision 19, 20).
enum ReportMetrics {
    static let topBar: CGFloat = 48
    /// Tabs and the 7 / 30 days choice.
    static let segment: CGFloat = 44
    static let row: CGFloat = 80
    static let rowAvatar: CGFloat = 52
    static let barAvatar: CGFloat = 40
    static let cardGap: CGFloat = Tokens.Space.s14
    static let cardRadius: CGFloat = Tokens.Radius.discoverer
    static let innerRadius: CGFloat = 6
    static let segmentRadius: CGFloat = 7
    static let textLink: CGFloat = 44
    static let button: CGFloat = 52
    /// iPad: the profile list beside the report, the whole width at most.
    static let ipadList: CGFloat = 250
    static let ipadMaxWidth: CGFloat = 780
    static let ipadGap: CGFloat = 20
    static let guestMaxWidth: CGFloat = 520
    static let sheetMaxWidth: CGFloat = 560
    /// Lessons and words shown before "Xem thêm".
    static let lessonsShown = 3
    static let wordsShown = 12

    // Chart (decision 20).
    static let chartHeight: CGFloat = 96
    static let barMax: CGFloat = 70
    static let barMin: CGFloat = 6
    static let zeroStub: CGFloat = 3
    static let ghost: CGFloat = 78
    static let weekBar: CGFloat = 26
    static let weekGap: CGFloat = 6
    static let monthGap: CGFloat = 2
    static let baseline: CGFloat = 6
    /// The number sits this far above its column (13 pt line + 4).
    static let valueLift: CGFloat = 20
    static let monthLabels: Set<Int> = [0, 6, 12, 18, 24, 29]
    /// Kinds of answers: the groove.
    static let track: CGFloat = 12
    static let strip: CGFloat = 6

    static func display(_ size: CGFloat, _ weight: Int, lineHeight: CGFloat = 1.15) -> Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.display, size: size, weight: weight, lineHeight: lineHeight, letterSpacing: 0, textCase: nil)
    }

    static func text(_ size: CGFloat, _ weight: Int, lineHeight: CGFloat = 1.4) -> Tokens.Typography {
        Tokens.Typography(family: Tokens.FontFamily.text, size: size, weight: weight, lineHeight: lineHeight, letterSpacing: 0, textCase: nil)
    }

    static let total = display(42, Tokens.FontWeight.displayBlack, lineHeight: 1.05)
    static let totalUnit = display(18, Tokens.FontWeight.displayBold)
    static let cellValue = display(20, Tokens.FontWeight.displayBlack)
    static let smallValue = display(16, 800)
    static let blockTitle = display(19, Tokens.FontWeight.displayBlack)
    static let screenTitle = display(26, Tokens.FontWeight.displayBlack, lineHeight: 1.12)
    static let lessonTitle = display(17, 800, lineHeight: 1.2)
    static let kindName = display(16, 800)
    static let rowName = display(22, 800)
    static let segmentLabel = display(16, Tokens.FontWeight.displayBold, lineHeight: 1.1)
    static let barValue = display(13, Tokens.FontWeight.displayBold, lineHeight: 1.2)
    static let tag = display(12, Tokens.FontWeight.displayBold)
    static let label = text(12, Tokens.FontWeight.textSemibold, lineHeight: 1.3)
    static let labelStrong = text(12, Tokens.FontWeight.textBold, lineHeight: 1.3)
    static let note = text(13, Tokens.FontWeight.textRegular, lineHeight: 1.45)
    static let noteStrong = text(13, Tokens.FontWeight.textBold, lineHeight: 1.4)
    static let sentence = text(14, Tokens.FontWeight.textRegular, lineHeight: 1.45)
    static let sentenceStrong = text(15, Tokens.FontWeight.textSemibold, lineHeight: 1.4)
}

/// Words of the report that depend on the language the parent reads: the content text of a
/// lesson (EN or VI), dates and minutes.
struct ReportText {
    let locale: Locale

    var isVietnamese: Bool { (locale.language.languageCode?.identifier ?? "en") == "vi" }
    var language: String { isVietnamese ? "vi" : "en" }

    func pick(_ text: BilingualText) -> String { isVietnamese ? text.vi : text.en }
    func pick(_ title: Syllabus.Title) -> String { isVietnamese ? (title.vi ?? title.en) : title.en }

    /// "155 phút", "2 giờ 35 phút" from 60 minutes on (strings file mục 4).
    func minutes(_ minutes: Int) -> String {
        minutes >= 60
            ? String(localized: "report.sum.minutes_hours \(minutes / 60) \(minutes % 60)")
            : String(localized: "report.sum.screen.value \(minutes)")
    }

    /// `YYYY-MM-DD` of the report (the child's own day) as a date at noon UTC, formatted in UTC so
    /// no time zone moves it.
    static func day(_ value: String) -> Date? {
        let parts = value.split(separator: "-").compactMap { Int($0) }
        guard parts.count == 3 else { return nil }
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: "UTC") ?? .gmt
        return calendar.date(from: DateComponents(year: parts[0], month: parts[1], day: parts[2], hour: 12))
    }

    func format(_ value: String, template: String) -> String {
        guard let date = Self.day(value) else { return value }
        let formatter = DateFormatter()
        formatter.locale = locale
        formatter.timeZone = TimeZone(identifier: "UTC")
        formatter.setLocalizedDateFormatFromTemplate(template)
        return formatter.string(from: date)
    }

    /// "17 tháng 12" / "December 17": the dates line and the "before …" note.
    func longDay(_ value: String) -> String { format(value, template: "dMMMM") }
    /// "17/12": the 30-day chart's labels.
    func shortDay(_ value: String) -> String { format(value, template: "dM") }
    /// "Thứ Ba, 16 tháng 12": the chart's VoiceOver line.
    func spokenDay(_ value: String) -> String { format(value, template: "EEEEdMMMM") }

    /// "T5" / "Thu": the 7-day chart's labels.
    func weekday(_ value: String) -> String {
        guard let date = Self.day(value) else { return "" }
        var calendar = Calendar(identifier: .gregorian)
        calendar.locale = locale
        calendar.timeZone = TimeZone(identifier: "UTC") ?? .gmt
        let index = calendar.component(.weekday, from: date) - 1
        let symbols = isVietnamese ? calendar.veryShortStandaloneWeekdaySymbols : calendar.shortStandaloneWeekdaySymbols
        return symbols.indices.contains(index) ? symbols[index] : ""
    }

    /// The string catalog key of a strand (strings file mục 8).
    static func strandKey(_ strand: Topic.Strand) -> LocalizedStringKey {
        switch strand {
        case .plantsAnimals: "report.strand.plants_animals"
        case .livingEnvironment: "report.strand.living_environment"
        case .humansHealth: "report.strand.humans_health"
        case .materials: "report.strand.matter_materials"
        case .energyForces: "report.strand.energy_forces"
        case .earthSky: "report.strand.earth_sky"
        default: "report.strand.unknown"
        }
    }
}

/// A paper card of the report (radius 10, `paper_2`, padding 12–16).
struct ReportCard<Content: View>: View {
    var spacing: CGFloat = Tokens.Space.s12
    var padding = EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s12, trailing: Tokens.Space.s14)
    @ViewBuilder let content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: spacing) { content }
            .padding(padding)
            .frame(maxWidth: .infinity, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: ReportMetrics.cardRadius)
    }
}

/// Title of a block (Phudu 19/900) with an optional count on the right.
struct ReportBlockTitle: View {
    let title: Text
    var detail: Text?
    var identifier: String?

    var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: Tokens.Space.s8) {
            title
                .typography(ReportMetrics.blockTitle)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier(identifier ?? "report.block")
            Spacer(minLength: 0)
            if let detail {
                detail
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
            }
        }
    }
}

/// Two choices on a sunken slip, the chosen one vàng hoè (the tabs of Góc phụ huynh, 7 / 30 days).
struct ReportSegments<Value: Hashable>: View {
    struct Option {
        let value: Value
        let title: LocalizedStringKey
        let identifier: String
    }

    let options: [Option]
    @Binding var selection: Value
    let label: LocalizedStringKey

    var body: some View {
        HStack(spacing: Tokens.Space.s4) {
            ForEach(options, id: \.identifier) { option in
                let isOn = option.value == selection
                Button {
                    selection = option.value
                } label: {
                    Text(option.title)
                        .typography(ReportMetrics.segmentLabel)
                        .foregroundStyle(isOn ? Tokens.Role.textPrimary : Tokens.Role.textSecondary)
                        .lineLimit(1)
                        .minimumScaleFactor(0.8)
                        .padding(.horizontal, Tokens.Space.s6)
                        .frame(maxWidth: .infinity, minHeight: ReportMetrics.segment)
                        .background {
                            if isOn {
                                RoundedRectangle(cornerRadius: ReportMetrics.segmentRadius)
                                    .fill(Tokens.Role.stateSelected)
                                    .paperShadow(Tokens.Shadow.paper1)
                            }
                        }
                        .contentShape(Rectangle())
                }
                .buttonStyle(.paperPress)
                .accessibilityAddTraits(isOn ? .isSelected : [])
                .accessibilityIdentifier(option.identifier)
            }
        }
        .padding(Tokens.Space.s4)
        .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunken, cornerRadius: ReportMetrics.cardRadius)
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text(label))
    }
}

/// Góc phụ huynh's two tabs (decision 18): Báo cáo (first, the default) and Tài khoản.
enum ParentCornerTab: Hashable {
    case report
    case account
}

struct ParentCornerTabs: View {
    @Binding var selection: ParentCornerTab

    var body: some View {
        ReportSegments(
            options: [
                .init(value: .report, title: "report.title", identifier: "parent.tab.report"),
                .init(value: .account, title: "account.title", identifier: "parent.tab.account"),
            ],
            selection: $selection, label: "parent.tab.label"
        )
    }
}

/// A plain message on paper: a round điệp slab with a glyph, a title, a line, a button (empty,
/// offline, locked, an error).
struct ReportMessage<Actions: View>: View {
    let icon: PaperIcon
    let title: Text
    let message: Text?
    var identifier: String
    @ViewBuilder var actions: Actions

    var body: some View {
        ReportCard(spacing: Tokens.Space.s12, padding: EdgeInsets(top: Tokens.Space.s20, leading: Tokens.Space.s18, bottom: Tokens.Space.s20, trailing: Tokens.Space.s18)) {
            VStack(spacing: Tokens.Space.s12) {
                PaperIconView(icon, size: 34, color: Tokens.Role.textSecondary)
                    .frame(width: 72, height: 72)
                    .paperSurface(Tokens.Palette.diep, shadow: Tokens.Shadow.paper1, in: Circle())
                    .accessibilityHidden(true)
                title
                    .typography(Tokens.Typography.title)
                    .multilineTextAlignment(.center)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier(identifier)
                if let message {
                    message
                        .typography(Tokens.Typography.body)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .multilineTextAlignment(.center)
                        .fixedSize(horizontal: false, vertical: true)
                }
                actions
                    .padding(.top, Tokens.Space.s6)
            }
            .frame(maxWidth: .infinity)
        }
    }
}

/// A secondary button of the report: bright paper, 52 tall.
struct ReportSecondaryButton: View {
    let title: Text
    var identifier: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            title
                .typography(Tokens.Typography.itemTitle)
                .foregroundStyle(Tokens.Role.textPrimary)
                .multilineTextAlignment(.center)
                .padding(.horizontal, Tokens.Space.s16)
                .frame(maxWidth: .infinity, minHeight: ReportMetrics.button)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: ReportMetrics.cardRadius)
                .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .accessibilityIdentifier(identifier)
    }
}

/// Stars of a lesson (3), vàng hoè on giấy lõm.
struct ReportStars: View {
    let count: Int

    var body: some View {
        HStack(spacing: Tokens.Space.s2) {
            ForEach(0..<3, id: \.self) { index in
                PaperIconView(.star, size: 20, color: index < count ? Tokens.Palette.vangHoe : Tokens.Palette.giayLom)
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(count > 0 ? Text("report.lessons.stars.a11y \(count)") : Text("report.lessons.stars.none"))
    }
}

/// Lays its children left to right, wrapping when the width runs out (the words).
struct ReportWrap: Layout {
    var spacing: CGFloat

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let width = proposal.width ?? .infinity
        let frames = arrange(subviews, width: width)
        let height = frames.map(\.maxY).max() ?? 0
        let used = frames.map(\.maxX).max() ?? 0
        return CGSize(width: proposal.width ?? used, height: height)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        for (index, frame) in arrange(subviews, width: bounds.width).enumerated() {
            subviews[index].place(at: CGPoint(x: bounds.minX + frame.minX, y: bounds.minY + frame.minY), proposal: ProposedViewSize(frame.size))
        }
    }

    private func arrange(_ subviews: Subviews, width: CGFloat) -> [CGRect] {
        var frames: [CGRect] = []
        var x: CGFloat = 0
        var y: CGFloat = 0
        var rowHeight: CGFloat = 0
        for subview in subviews {
            var size = subview.sizeThatFits(.unspecified)
            size.width = min(size.width, width)
            if x > 0, x + size.width > width {
                x = 0
                y += rowHeight + spacing
                rowHeight = 0
            }
            if size.width == width { size = subview.sizeThatFits(ProposedViewSize(width: width, height: nil)) }
            frames.append(CGRect(origin: CGPoint(x: x, y: y), size: size))
            x += size.width + spacing
            rowHeight = max(rowHeight, size.height)
        }
        return frames
    }
}

/// The big number of minutes: digits in Phudu 42/900, the words ("phút", "giờ") in Phudu 18.
struct MinutesFigure: View {
    let text: String

    var body: some View {
        runs.reduce(Text(verbatim: "")) { line, run in
            line + Text(verbatim: run.text).font(SKFont.font(run.isNumber ? ReportMetrics.total : ReportMetrics.totalUnit))
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .lineLimit(1)
        .minimumScaleFactor(0.6)
    }

    private var runs: [(text: String, isNumber: Bool)] {
        var result: [(String, Bool)] = []
        for character in text {
            let isNumber = character.isNumber
            if let last = result.last, last.1 == isNumber {
                result[result.count - 1].0.append(character)
            } else {
                result.append((String(character), isNumber))
            }
        }
        return result
    }
}
