import ContentModel
import DesignSystem
import Reports
import SwiftUI
import Sync

// SK-185: the blocks of one child's report, in the canvas order (designer note): thời gian dùng
// app and three cells, minutes each day, compared with the days before, lessons, topics, new
// words, "Nên ôn cùng con", "Cách con trả lời". Neutral words only (no praise, no blame).

// MARK: - Overview

struct ReportOverview: View {
    let summary: ParentReportSummary
    let words: ReportText
    let onHelp: () -> Void

    var body: some View {
        ReportCard(spacing: Tokens.Space.s12, padding: EdgeInsets(top: Tokens.Space.s14, leading: Tokens.Space.s16, bottom: Tokens.Space.s10, trailing: Tokens.Space.s16)) {
            if summary.hasNoUsage {
                noUsage
            } else {
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text("report.sum.screen")
                        .typography(ReportMetrics.noteStrong)
                        .foregroundStyle(Tokens.Role.textSecondary)
                    MinutesFigure(text: words.minutes(summary.overview.screenMinutes))
                        .accessibilityLabel(Text(verbatim: "\(String(localized: "report.sum.screen")): \(words.minutes(summary.overview.screenMinutes))"))
                        .accessibilityIdentifier("report.sum.screen")
                    HStack(alignment: .top, spacing: Tokens.Space.s16) {
                        smallStat("report.sum.avg", value: summary.overview.averageScreenMinutes.map(averageText) ?? "–", identifier: "report.sum.avg")
                        smallStat("report.sum.lesson", value: words.minutes(summary.overview.lessonMinutes), identifier: "report.sum.lesson")
                    }
                    .padding(.top, Tokens.Space.s4)
                    helpButton
                }
            }
            HStack(spacing: Tokens.Space.s8) {
                cell(Text("report.sum.lessons.value \(summary.overview.distinctLessons)"), label: "report.sum.lessons", identifier: "report.sum.lessons")
                cell(Text("report.sum.days.value \(summary.overview.activeDays)"), label: "report.sum.days", identifier: "report.sum.days")
                cell(
                    summary.overview.streakDays > 0 ? Text("report.sum.streak.value \(summary.overview.streakDays)") : Text("report.sum.streak.none"),
                    label: "report.sum.streak", identifier: "report.sum.streak"
                )
            }
            if summary.hasNoUsage { helpButton }
        }
    }

    private func averageText(_ minutes: Int) -> String {
        minutes >= 60 ? words.minutes(minutes) : String(localized: "report.sum.avg.value \(minutes)")
    }

    private var noUsage: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            Text("report.sum.screen")
                .typography(ReportMetrics.noteStrong)
                .foregroundStyle(Tokens.Role.textSecondary)
            Text("report.nousage.title")
                .typography(ReportMetrics.cellValue)
                .fixedSize(horizontal: false, vertical: true)
            Group {
                if let since = summary.usageSince {
                    Text("report.nousage.body \(words.longDay(since))")
                } else {
                    Text("report.nousage.none")
                }
            }
            .typography(ReportMetrics.note)
            .foregroundStyle(Tokens.Role.textSecondary)
            .fixedSize(horizontal: false, vertical: true)
        }
        .padding(.horizontal, Tokens.Space.s12)
        .padding(.vertical, Tokens.Space.s10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Tokens.Palette.diep, in: RoundedRectangle(cornerRadius: ReportMetrics.innerRadius))
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("report.nousage")
    }

    private var helpButton: some View {
        Button(action: onHelp) {
            Text("report.usage.help")
                .typography(Tokens.Typography.bodyS.withWeight(Tokens.FontWeight.textBold))
                .underline()
                .foregroundStyle(Tokens.Role.link)
                .frame(minHeight: ReportMetrics.textLink, alignment: .leading)
                .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .accessibilityIdentifier("report.usage.help")
    }

    private func smallStat(_ label: LocalizedStringKey, value: String, identifier: String) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            Text(label)
                .typography(ReportMetrics.label)
                .foregroundStyle(Tokens.Role.textSecondary)
            Text(verbatim: value)
                .typography(ReportMetrics.smallValue)
        }
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier(identifier)
    }

    private func cell(_ value: Text, label: LocalizedStringKey, identifier: String) -> some View {
        VStack(spacing: Tokens.Space.s2) {
            value
                .typography(ReportMetrics.cellValue)
                .lineLimit(1)
                .minimumScaleFactor(0.7)
            Text(label)
                .typography(ReportMetrics.label)
                .foregroundStyle(Tokens.Role.textSecondary)
                .multilineTextAlignment(.center)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(.horizontal, Tokens.Space.s6)
        .padding(.vertical, Tokens.Space.s8)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background(Tokens.Palette.diep, in: RoundedRectangle(cornerRadius: ReportMetrics.innerRadius))
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier(identifier)
    }
}

extension Tokens.Typography {
    /// The same face at another weight.
    func withWeight(_ weight: Int) -> Tokens.Typography {
        Tokens.Typography(family: family, size: size, weight: weight, lineHeight: lineHeight, letterSpacing: letterSpacing, textCase: textCase)
    }
}

// MARK: - Chart

/// Minutes each day (decision 20): 7 columns 26 wide with their number, or 30 thin columns with
/// only the highest number; a 3 pt stub for 0 minutes; a sunken slot 78 high for a day before
/// `usage_since` (not known, not 0). One VoiceOver line for the whole chart; the columns grow in
/// once (off with Reduce Motion).
struct ReportChart: View {
    let summary: ParentReportSummary
    let words: ReportText

    private var bars: [ParentReportSummary.Bar] { summary.chart }
    private var isWeek: Bool { bars.count <= 7 }
    private var highest: Int { bars.filter(\.hasData).map(\.screenMinutes).max() ?? 0 }
    private var highestIndex: Int? { highest > 0 ? bars.firstIndex { $0.hasData && $0.screenMinutes == highest } : nil }
    private var gap: CGFloat { isWeek ? ReportMetrics.weekGap : ReportMetrics.monthGap }

    var body: some View {
        ReportCard(spacing: Tokens.Space.s10) {
            HStack(alignment: .firstTextBaseline) {
                Text("report.chart.title")
                    .typography(Tokens.Typography.bodyStrong)
                    .accessibilityAddTraits(.isHeader)
                Spacer(minLength: 0)
                if !summary.hasNoUsage {
                    Text(verbatim: words.minutes(summary.overview.screenMinutes))
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
            }
            VStack(spacing: 0) {
                HStack(alignment: .bottom, spacing: gap) {
                    ForEach(Array(bars.enumerated()), id: \.offset) { index, bar in
                        column(bar, index: index)
                    }
                }
                .frame(height: ReportMetrics.chartHeight, alignment: .bottom)
                Capsule()
                    .fill(Tokens.Role.surfaceSunken)
                    .frame(height: ReportMetrics.baseline)
                    .paperShadow(Tokens.Shadow.sunkenS)
                    .padding(.top, Tokens.Space.s2)
                HStack(alignment: .top, spacing: gap) {
                    ForEach(Array(bars.enumerated()), id: \.offset) { index, bar in
                        dayLabel(bar, index: index)
                    }
                }
                .frame(height: 16)
                .padding(.top, Tokens.Space.s4)
            }
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(summaryLine)
            .accessibilityIdentifier("report.chart")
            if summary.hasDaysWithoutUsage { legend }
        }
    }

    private var summaryLine: Text {
        if summary.hasNoUsage {
            return Text("report.chart.nodata.a11y")
        }
        guard let busiest = summary.busiestDay else {
            return Text("report.chart.a11y_zero \(bars.count)")
        }
        return Text("report.chart.a11y \(bars.count) \(summary.overview.screenMinutes) \(words.spokenDay(busiest.date)) \(busiest.screenMinutes)")
    }

    @ViewBuilder private func column(_ bar: ParentReportSummary.Bar, index: Int) -> some View {
        Group {
            if !bar.hasData {
                RoundedRectangle(cornerRadius: Tokens.Radius.tag)
                    .fill(Tokens.Role.surfaceSunken)
                    .frame(height: ReportMetrics.ghost)
                    .paperShadow(Tokens.Shadow.sunkenS)
            } else if bar.screenMinutes == 0 {
                RoundedRectangle(cornerRadius: Tokens.Radius.bar)
                    .fill(Tokens.Palette.giayLomDeep)
                    .frame(width: isWeek ? ReportMetrics.weekBar : nil, height: ReportMetrics.zeroStub)
                    .overlay(alignment: .top) {
                        if isWeek { value(0, color: Tokens.Role.textSecondary) }
                    }
            } else {
                let height = max(ReportMetrics.barMin, (CGFloat(bar.screenMinutes) / CGFloat(max(highest, 1)) * ReportMetrics.barMax).rounded())
                UnevenRoundedRectangle(topLeadingRadius: Tokens.Radius.tag, bottomLeadingRadius: 1, bottomTrailingRadius: 1, topTrailingRadius: Tokens.Radius.tag)
                    .fill(Tokens.Palette.cham)
                    .frame(width: isWeek ? ReportMetrics.weekBar : nil, height: height)
                    .paperShadow(Tokens.Shadow.paper1)
                    .motion(Tokens.Motion.Preset.grow, delay: min(Double(index) * (isWeek ? 0.06 : 0.014), 0.4))
                    .overlay(alignment: .top) {
                        if isWeek || index == highestIndex { value(bar.screenMinutes, color: Tokens.Role.textPrimary) }
                    }
            }
        }
        .frame(maxWidth: .infinity)
    }

    /// The number over a column (overlay, so a wide number does not widen a thin column).
    private func value(_ minutes: Int, color: Color) -> some View {
        Text(verbatim: "\(minutes)")
            .typography(ReportMetrics.barValue)
            .foregroundStyle(color)
            .fixedSize()
            .offset(y: -ReportMetrics.valueLift)
    }

    @ViewBuilder private func dayLabel(_ bar: ParentReportSummary.Bar, index: Int) -> some View {
        if isWeek {
            Text(verbatim: words.weekday(bar.date))
                .typography(ReportMetrics.label)
                .foregroundStyle(Tokens.Role.textSecondary)
                .lineLimit(1)
                .minimumScaleFactor(0.7)
                .frame(maxWidth: .infinity)
        } else {
            let alignment: Alignment = index == 0 ? .leading : (index == bars.count - 1 ? .trailing : .center)
            Color.clear
                .frame(maxWidth: .infinity)
                .overlay(alignment: alignment) {
                    if ReportMetrics.monthLabels.contains(index) || index == bars.count - 1 {
                        Text(verbatim: words.shortDay(bar.date))
                            .typography(ReportMetrics.label)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .fixedSize()
                    }
                }
        }
    }

    private var legend: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s6) {
            HStack(alignment: .firstTextBaseline, spacing: Tokens.Space.s6) {
                RoundedRectangle(cornerRadius: Tokens.Radius.tag)
                    .fill(Tokens.Role.surfaceSunken)
                    .frame(width: 14, height: 14)
                    .paperShadow(Tokens.Shadow.sunkenS)
                Group {
                    if let since = summary.usageSince, !summary.hasNoUsage {
                        Text("report.chart.nodata \(words.longDay(since))")
                    } else {
                        Text("report.nousage.none")
                    }
                }
                .typography(ReportMetrics.note)
                .foregroundStyle(Tokens.Role.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("report.chart.nodata")
            }
            if !summary.hasNoUsage {
                HStack(spacing: Tokens.Space.s6) {
                    RoundedRectangle(cornerRadius: Tokens.Radius.bar)
                        .fill(Tokens.Palette.giayLomDeep)
                        .frame(width: 14, height: ReportMetrics.zeroStub)
                    Text("report.chart.zero_day")
                        .typography(ReportMetrics.label)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                .accessibilityHidden(true)
            }
        }
    }
}

// MARK: - Compared with the days before

/// Two strips each (Lần này chàm, Lần trước giấy lõm đậm) and one neutral sentence; minutes are
/// compared only when the days before were all counted (decision 22).
struct ReportCompare: View {
    let summary: ParentReportSummary
    let words: ReportText

    var body: some View {
        ReportCard(spacing: Tokens.Space.s12) {
            ReportBlockTitle(title: Text("report.compare.title"), identifier: "report.compare")
            if let before = summary.previousScreenMinutes {
                CompareRow(
                    title: Text("report.sum.screen"), now: summary.overview.screenMinutes, before: before,
                    nowText: words.minutes(summary.overview.screenMinutes), beforeText: words.minutes(before)
                )
            }
            CompareRow(
                title: Text("report.sum.lessons"), now: summary.overview.distinctLessons, before: summary.previousDistinctLessons,
                nowText: String(localized: "report.sum.lessons.value \(summary.overview.distinctLessons)"),
                beforeText: String(localized: "report.sum.lessons.value \(summary.previousDistinctLessons)")
            )
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(Text("report.compare.lessons \(summary.overview.distinctLessons) \(summary.previousDistinctLessons)"))
            sentence
                .typography(Tokens.Typography.bodyS)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("report.compare.sentence")
        }
    }

    private var sentence: Text {
        guard let before = summary.previousScreenMinutes else { return Text("report.compare.none") }
        let days = summary.range.days
        let difference = abs(summary.overview.screenMinutes - before)
        switch summary.comparison.screenTime {
        case .more: return Text("report.compare.more \(difference) \(days)")
        case .less: return Text("report.compare.less \(difference) \(days)")
        case .same, .unknown: return Text("report.compare.same \(days)")
        }
    }
}

private struct CompareRow: View {
    let title: Text
    let now: Int
    let before: Int
    let nowText: String
    let beforeText: String

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s6) {
            title.typography(Tokens.Typography.bodyS.withWeight(Tokens.FontWeight.textBold))
            strip(Text("report.compare.this"), value: now, text: nowText, color: Tokens.Palette.cham)
            strip(Text("report.compare.before"), value: before, text: beforeText, color: Tokens.Palette.giayLomDeep)
        }
        .accessibilityElement(children: .combine)
    }

    private func strip(_ label: Text, value: Int, text: String, color: Color) -> some View {
        HStack(spacing: Tokens.Space.s8) {
            label
                .typography(ReportMetrics.label)
                .foregroundStyle(Tokens.Role.textSecondary)
                .frame(width: 70, alignment: .leading)
            GeometryReader { proxy in
                let room = max(proxy.size.width - 110, 6)
                let share = CGFloat(value) / CGFloat(max(now, before, 1))
                HStack(spacing: Tokens.Space.s8) {
                    RoundedRectangle(cornerRadius: Tokens.Radius.bar)
                        .fill(color)
                        .frame(width: max(6, room * share), height: 14)
                        .paperShadow(Tokens.Shadow.paper1)
                    Text(verbatim: text)
                        .typography(ReportMetrics.barValue.withWeight(Tokens.FontWeight.displayBold))
                        .lineLimit(1)
                        .fixedSize()
                }
                .frame(maxHeight: .infinity)
            }
            .frame(height: 20)
        }
    }
}

// MARK: - Lessons

struct ReportLessons: View {
    let summary: ParentReportSummary
    let words: ReportText
    @State private var showsAll = false

    private var lines: [ParentReportSummary.LessonLine] { summary.lessons.filter { $0.title != nil } }

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s8) {
            ReportBlockTitle(title: Text("report.lessons.title"), detail: Text("report.lessons.count \(summary.overview.distinctLessons)"), identifier: "report.lessons")
            ForEach(showsAll ? lines : Array(lines.prefix(ReportMetrics.lessonsShown))) { line in
                card(line)
            }
            if !showsAll, lines.count > ReportMetrics.lessonsShown {
                ReportSecondaryButton(title: Text("report.lessons.more \(lines.count - ReportMetrics.lessonsShown)"), identifier: "report.lessons.more") {
                    showsAll = true
                }
            }
        }
    }

    private func card(_ line: ParentReportSummary.LessonLine) -> some View {
        let id = line.lessonId.uuidString.lowercased()
        return ReportCard(spacing: Tokens.Space.s8) {
            HStack(alignment: .top, spacing: Tokens.Space.s10) {
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: line.title.map(words.pick) ?? "")
                        .typography(ReportMetrics.lessonTitle)
                        .fixedSize(horizontal: false, vertical: true)
                    if let topic = line.topic {
                        Text(verbatim: words.pick(topic.title))
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                    if line.attemptsInRange >= 2 {
                        Text("report.lessons.again \(line.attemptsInRange)")
                            .typography(ReportMetrics.label)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                ReportStars(count: line.stars)
            }
            .accessibilityElement(children: .combine)
            .accessibilityIdentifier("report.lesson.\(id)")
            if let objective = line.objective, let sentence = ParentReportSummary.parentObjective(objective, language: words.language) {
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text("report.lessons.can.label")
                        .typography(ReportMetrics.labelStrong)
                        .foregroundStyle(Tokens.Role.textSecondary)
                    Text(verbatim: sentence)
                        .typography(ReportMetrics.sentence)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("report.lesson.objective.\(id)")
            } else if !line.isIndexed {
                Text("report.lessons.name_only")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }
}

// MARK: - Topics and areas

struct ReportTopics: View {
    let summary: ParentReportSummary
    let words: ReportText

    private struct Area: Identifiable {
        let strand: Topic.Strand
        var topics: [(topic: ParentReportSummary.TopicRef, done: Int)]
        var id: String { strand.rawValue }
    }

    private var areas: [Area] {
        var list: [Area] = []
        for group in summary.topics {
            guard let topic = group.topic else { continue }
            let done = group.lessonIds.count
            if let index = list.firstIndex(where: { $0.strand == topic.strand }) {
                list[index].topics.append((topic, done))
            } else {
                list.append(Area(strand: topic.strand, topics: [(topic, done)]))
            }
        }
        return list
    }

    var body: some View {
        if !areas.isEmpty {
            ReportCard(spacing: Tokens.Space.s12) {
                ReportBlockTitle(title: Text("report.topics.title"), identifier: "report.topics")
                ForEach(areas) { area in
                    VStack(alignment: .leading, spacing: Tokens.Space.s6) {
                        HStack(spacing: Tokens.Space.s8) {
                            Text("report.strand.heading")
                                .typography(ReportMetrics.label)
                                .foregroundStyle(Tokens.Role.textSecondary)
                            Text(ReportText.strandKey(area.strand))
                                .typography(ReportMetrics.tag)
                                .foregroundStyle(Tokens.Role.TextOnContent.cham)
                                .padding(.horizontal, Tokens.Space.s8)
                                .padding(.vertical, Tokens.Space.s2)
                                .background(Tokens.Palette.cham, in: RoundedRectangle(cornerRadius: Tokens.Radius.tag))
                        }
                        .accessibilityElement(children: .combine)
                        ForEach(area.topics, id: \.topic.key) { entry in
                            HStack(alignment: .firstTextBaseline, spacing: Tokens.Space.s8) {
                                Text(verbatim: words.pick(entry.topic.title))
                                    .typography(Tokens.Typography.body.withWeight(Tokens.FontWeight.textSemibold))
                                    .fixedSize(horizontal: false, vertical: true)
                                Spacer(minLength: 0)
                                Text("report.topics.lessons \(entry.done) \(max(entry.topic.lessonCount, entry.done))")
                                    .typography(ReportMetrics.noteStrong)
                                    .foregroundStyle(Tokens.Role.textSecondary)
                                    .fixedSize()
                            }
                            .frame(minHeight: 28)
                            .accessibilityElement(children: .combine)
                        }
                    }
                }
            }
        }
    }
}

// MARK: - New words

struct ReportWords: View {
    let summary: ParentReportSummary
    @State private var showsAll = false

    var body: some View {
        ReportCard(spacing: Tokens.Space.s10) {
            ReportBlockTitle(
                title: Text("report.words.title"),
                detail: summary.newWords.isEmpty ? nil : Text("report.words.count \(summary.newWords.count)"),
                identifier: "report.words"
            )
            if summary.newWords.isEmpty {
                Text("report.words.none")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
            } else {
                Text("report.words.sub")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                ReportWrap(spacing: Tokens.Space.s8) {
                    ForEach(Array(shown.enumerated()), id: \.offset) { _, word in
                        (Text(verbatim: word.en).bold() + Text(verbatim: " · ").foregroundColor(Tokens.Role.textSecondary)
                            + Text(verbatim: word.vi).foregroundColor(Tokens.Role.textSecondary))
                            .typography(Tokens.Typography.bodyS)
                            .padding(.horizontal, Tokens.Space.s10)
                            .padding(.vertical, Tokens.Space.s6)
                            .background(Tokens.Palette.diep, in: RoundedRectangle(cornerRadius: Tokens.Radius.tag))
                            .accessibilityElement(children: .ignore)
                            .accessibilityLabel(Text("report.words.row.a11y \(word.en) \(word.vi)"))
                    }
                }
                if !showsAll, summary.newWords.count > ReportMetrics.wordsShown {
                    ReportSecondaryButton(title: Text("report.words.more \(summary.newWords.count - ReportMetrics.wordsShown)"), identifier: "report.words.more") {
                        showsAll = true
                    }
                }
            }
        }
    }

    private var shown: [ReportIndex.Word] {
        showsAll ? summary.newWords : Array(summary.newWords.prefix(ReportMetrics.wordsShown))
    }
}

// MARK: - Talk about it together

/// At most three points, a misconception first: "Con có thể đang nghĩ" on a sunken slip with its
/// corner folded, "Ý đúng hơn" on điệp with a lá tre strip; otherwise the question itself.
struct ReportReview: View {
    let summary: ParentReportSummary
    let words: ReportText
    let titles: [UUID: String]

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s8) {
            ReportBlockTitle(title: Text("report.review.title"), identifier: "report.review")
            if summary.review.isEmpty {
                ReportCard(spacing: Tokens.Space.s4) {
                    Text("report.review.none")
                        .typography(Tokens.Typography.bodyStrong)
                    if summary.allLastAnswersRight {
                        Text("report.review.none.sub")
                            .typography(ReportMetrics.note)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("report.review.none")
            } else {
                Text("report.review.sub")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                ForEach(Array(summary.review.enumerated()), id: \.offset) { index, point in
                    card(point)
                        .accessibilityElement(children: .combine)
                        .accessibilityIdentifier("report.review.item.\(index)")
                }
                Text("report.review.tip")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    @ViewBuilder private func card(_ point: ParentReportSummary.ReviewPoint) -> some View {
        ReportCard(spacing: Tokens.Space.s8) {
            switch point.kind {
            case .misconception(let wrong, let right):
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text("report.review.wrong.label")
                        .typography(ReportMetrics.labelStrong)
                        .foregroundStyle(Tokens.Role.textSecondary)
                    Text(verbatim: words.pick(wrong))
                        .typography(ReportMetrics.sentenceStrong)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(EdgeInsets(top: Tokens.Space.s8, leading: Tokens.Space.s10, bottom: Tokens.Space.s8, trailing: Tokens.Space.s24))
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(Tokens.Role.surfaceInactive, in: FoldedCornerShape(fold: Tokens.Space.s16))
                HStack(spacing: 0) {
                    Rectangle()
                        .fill(Tokens.Palette.laTre)
                        .frame(width: ReportMetrics.strip)
                        .accessibilityHidden(true)
                    VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                        Text("report.review.right.label")
                            .typography(ReportMetrics.labelStrong)
                            .foregroundStyle(Tokens.Role.textSecondary)
                        Text(verbatim: words.pick(right))
                            .typography(ReportMetrics.sentenceStrong)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .padding(.horizontal, Tokens.Space.s10)
                    .padding(.vertical, Tokens.Space.s8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                }
                .background(Tokens.Palette.diep)
                .clipShape(RoundedRectangle(cornerRadius: ReportMetrics.innerRadius))
            case .question(let prompt):
                Text("report.review.question.label")
                    .typography(ReportMetrics.labelStrong)
                    .foregroundStyle(Tokens.Role.textSecondary)
                Text(verbatim: words.pick(prompt))
                    .typography(ReportMetrics.sentenceStrong)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if let title = titles[point.lessonId] {
                Text("report.review.from \(title)")
                    .typography(ReportMetrics.label)
                    .foregroundStyle(Tokens.Role.textSecondary)
            }
        }
    }
}

// MARK: - How the child answers

/// The three kinds of question (decision 13, 21): name, one line, a 12 pt groove filled in chàm
/// as far as the answers right the first time go, "Đúng ngay lần đầu: x trên y câu". No percent,
/// no red or green; a kind without answers is left out.
struct ReportKinds: View {
    let summary: ParentReportSummary

    var body: some View {
        ReportCard(spacing: Tokens.Space.s12) {
            ReportBlockTitle(title: Text("report.kinds.title"), identifier: "report.kinds")
            if summary.answerStyles.isEmpty {
                Text("report.kinds.none")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
            } else {
                if summary.answerStyles.count == ParentReportSummary.AnswerKind.allCases.count {
                    Text("report.kinds.sub")
                        .typography(ReportMetrics.note)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                ForEach(summary.answerStyles, id: \.kind) { style in
                    row(style)
                }
                Text("report.kinds.note")
                    .typography(ReportMetrics.note)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    private func names(_ kind: ParentReportSummary.AnswerKind) -> (name: LocalizedStringKey, line: LocalizedStringKey, id: String) {
        switch kind {
        case .recall: ("report.kinds.recall", "report.kinds.recall.desc", "recall")
        case .understand: ("report.kinds.understand", "report.kinds.understand.desc", "understand")
        case .reason: ("report.kinds.reason", "report.kinds.reason.desc", "reason")
        }
    }

    private func row(_ style: ParentReportSummary.AnswerStyle) -> some View {
        let text = names(style.kind)
        return VStack(alignment: .leading, spacing: Tokens.Space.s4) {
            Text(text.name)
                .typography(ReportMetrics.kindName)
            Text(text.line)
                .typography(ReportMetrics.note)
                .foregroundStyle(Tokens.Role.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
            Capsule()
                .fill(Tokens.Role.surfaceSunken)
                .frame(height: ReportMetrics.track)
                .overlay(alignment: .leading) {
                    GeometryReader { proxy in
                        Capsule()
                            .fill(Tokens.Palette.cham)
                            .frame(width: proxy.size.width * style.share)
                    }
                }
                .clipShape(Capsule())
                .paperShadow(Tokens.Shadow.sunkenS)
            Text("report.kinds.row \(style.firstTryCorrect) \(style.answered)")
                .typography(ReportMetrics.noteStrong)
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("report.kinds.row.a11y \(Text(text.name)) \(style.firstTryCorrect) \(style.answered)"))
        .accessibilityIdentifier("report.kinds.\(text.id)")
    }
}

// MARK: - What the minutes count

/// "Con số này đếm gì?": a sheet of paper sliding up with four lines and "Đã hiểu" (iPad: 560
/// wide). The four lines wait for Duy's legal review (strings file, cho-duy 22a).
struct ReportUsageSheet: View {
    let onClose: () -> Void

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                Text("report.usage.title")
                    .typography(ReportMetrics.display(20, 800))
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("report.usage.title")
                ForEach(["report.usage.what", "report.usage.devices", "report.usage.skip", "report.usage.keeps"], id: \.self) { key in
                    Text(LocalizedStringKey(key))
                        .typography(Tokens.Typography.body)
                        .fixedSize(horizontal: false, vertical: true)
                }
                Button(action: onClose) {
                    Text("report.usage.close")
                        .typography(Tokens.Typography.itemTitle)
                        .foregroundStyle(Tokens.Role.textPrimary)
                        .frame(maxWidth: .infinity, minHeight: ReportMetrics.button)
                        .background(Tokens.Role.surfaceInactive, in: RoundedRectangle(cornerRadius: ReportMetrics.cardRadius))
                        .contentShape(Rectangle())
                }
                .buttonStyle(.paperPress)
                .padding(.top, Tokens.Space.s4)
                .accessibilityIdentifier("report.usage.close")
            }
            .padding(EdgeInsets(top: Tokens.Space.s24, leading: Tokens.Space.s20, bottom: Tokens.Space.s24, trailing: Tokens.Space.s20))
            .frame(maxWidth: ReportMetrics.sheetMaxWidth)
            .frame(maxWidth: .infinity)
        }
        .foregroundStyle(Tokens.Role.textPrimary)
    }
}
