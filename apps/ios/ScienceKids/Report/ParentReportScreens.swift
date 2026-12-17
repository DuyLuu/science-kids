import ContentModel
import DesignSystem
import Profiles
import Reports
import SwiftUI
import Sync

// SK-185: the Báo cáo tab of Góc phụ huynh and one child's report (canvas `Account-Report`,
// `Account-Report-iPad`).
//
// - A guest sees the invitation (no call, R1); "Đăng ký tài khoản" opens SK-182's sign-up.
// - An account sees its profiles (no figures side by side); a tap opens that child's report:
//   gate → report is two taps (R2). iPhone pushes the report under a fixed bar; iPad shows the
//   list and the report side by side.
// - Opening a report sends what waits first (≤ 3 s, R7); switching 7 ↔ 30 days does not. Nothing
//   is kept: no network → "Thử lại" (decision 16).

/// The Báo cáo tab's content under the tabs: the guest invitation or the profile list.
struct ReportHome: View {
    let app: AppModel
    var selected: UUID?
    let onSignUp: () -> Void
    let onLater: () -> Void
    let onOpen: (UUID) -> Void

    var body: some View {
        if app.account?.isParent == true {
            ReportProfileList(profiles: app.profiles.profiles, selected: selected, onOpen: onOpen)
        } else {
            ReportGuestCard(onSignUp: onSignUp, onLater: onLater)
        }
    }
}

/// "Xem con đã học được gì": three paper bars, the line, Đăng ký tài khoản, Để sau.
struct ReportGuestCard: View {
    let onSignUp: () -> Void
    let onLater: () -> Void

    var body: some View {
        ReportCard(spacing: Tokens.Space.s12, padding: EdgeInsets(top: Tokens.Space.s20, leading: Tokens.Space.s18, bottom: Tokens.Space.s16, trailing: Tokens.Space.s18)) {
            VStack(spacing: Tokens.Space.s12) {
                bars
                Text("report.guest.title")
                    .typography(ReportMetrics.display(22, 800, lineHeight: 1.2))
                    .multilineTextAlignment(.center)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("report.guest.title")
                Text("report.guest.body")
                    .typography(Tokens.Typography.body)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .multilineTextAlignment(.center)
                    .fixedSize(horizontal: false, vertical: true)
                VStack(spacing: Tokens.Space.s10) {
                    TwoLayerButton("report.guest.signup", action: onSignUp)
                        .accessibilityIdentifier("report.guest.signup")
                    ReportSecondaryButton(title: Text("report.guest.later"), identifier: "report.guest.later", action: onLater)
                }
                .padding(.top, Tokens.Space.s4)
            }
            .frame(maxWidth: .infinity)
        }
    }

    /// Three cut paper bars on a strip (the canvas picture), decorative.
    private var bars: some View {
        VStack(spacing: 0) {
            HStack(alignment: .bottom, spacing: Tokens.Space.s8) {
                bar(Tokens.Palette.cham, 26)
                bar(Tokens.Palette.vangHoe, 44)
                bar(Tokens.Palette.doSon, 58)
            }
            RoundedRectangle(cornerRadius: Tokens.Radius.tag)
                .fill(Tokens.Role.surfaceInactive)
                .frame(width: 120, height: 12)
                .paperShadow(Tokens.Shadow.paper1)
        }
        .accessibilityHidden(true)
    }

    private func bar(_ color: Color, _ height: CGFloat) -> some View {
        RoundedRectangle(cornerRadius: Tokens.Radius.bar)
            .fill(color)
            .frame(width: 22, height: height)
            .paperShadow(Tokens.Shadow.paper1)
    }
}

/// "Chọn hồ sơ": one row per profile, 80 tall: avatar, name, world · year. No numbers here.
struct ReportProfileList: View {
    let profiles: [ChildProfile]
    var selected: UUID?
    var compactRows = false
    let onOpen: (UUID) -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s12) {
            VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                Text("report.list.title")
                    .typography(ReportMetrics.blockTitle)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("report.list.title")
                Text("report.list.subtitle")
                    .typography(Tokens.Typography.bodyS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if profiles.isEmpty {
                Text("report.list.empty")
                    .typography(Tokens.Typography.body)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityIdentifier("report.list.empty")
            }
            ForEach(profiles) { profile in
                row(profile)
            }
        }
    }

    private func row(_ profile: ChildProfile) -> some View {
        let isOn = profile.id == selected
        return Button {
            onOpen(profile.id)
        } label: {
            HStack(spacing: compactRows ? Tokens.Space.s12 : Tokens.Space.s14) {
                AvatarArt(avatar: .of(profile.avatar), size: ReportMetrics.rowAvatar)
                VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                    Text(verbatim: profile.displayName)
                        .typography(compactRows ? ReportMetrics.display(20, 800) : ReportMetrics.rowName)
                        .lineLimit(1)
                        .minimumScaleFactor(0.7)
                    Text("home.subtitle \(Text(WorldName.key(.init(rawValue: profile.ageGroup.rawValue)))) \(Grade.ukYear(for: profile.grade))")
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                if !compactRows {
                    PaperIconView(.arrowForward, size: 20, color: Tokens.Role.textSecondary)
                }
            }
            .foregroundStyle(Tokens.Role.textPrimary)
            .padding(.horizontal, compactRows ? Tokens.Space.s12 : Tokens.Space.s14)
            .padding(.vertical, Tokens.Space.s10)
            .frame(maxWidth: .infinity, minHeight: ReportMetrics.row, alignment: .leading)
            .paperSurface(isOn ? Tokens.Role.stateSelected : Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: ReportMetrics.cardRadius)
            .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("report.list.row.a11y \(profile.displayName) \(AgeGroupName.ages(profile.ageGroup.rawValue))"))
        .accessibilityAddTraits(isOn ? [.isButton, .isSelected] : .isButton)
        .accessibilityIdentifier("report.row.\(profile.displayName)")
    }
}

/// One child's report (everything under the fixed bar on iPhone; the right pane on iPad). Laid out
/// in a `VStack`; the container scrolls.
struct ParentReportBody: View {
    let app: AppModel
    let profile: ChildProfile
    /// Back to the profile list (locked, a child no longer there).
    let onBack: () -> Void

    @State private var range: ReportRange = .week
    @State private var load: ParentReportLoad?
    @State private var tries = 0
    @State private var hasSent = false
    @State private var showsHelp = false
    @Environment(\.locale) private var locale

    private struct LoadKey: Hashable {
        let range: ReportRange
        let tries: Int
    }

    private var words: ReportText { ReportText(locale: locale) }

    var body: some View {
        VStack(alignment: .leading, spacing: ReportMetrics.cardGap) {
            title.reveal(order: 0)
            if showsRange {
                ReportSegments(
                    options: [
                        .init(value: ReportRange.week, title: "report.range.7d", identifier: "report.range.7d"),
                        .init(value: ReportRange.month, title: "report.range.30d", identifier: "report.range.30d"),
                    ],
                    selection: $range, label: "report.range.label"
                )
                .reveal(order: 1)
                if case .ready(let summary) = load {
                    (Text("report.range.dates \(words.longDay(summary.from)) \(words.longDay(summary.to))") + Text(verbatim: " · ") + Text("report.range.today_included"))
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                        .accessibilityIdentifier("report.range.dates")
                }
            }
            content
        }
        .task(id: LoadKey(range: range, tries: tries)) {
            load = nil
            let result = await app.loadParentReport(childId: profile.id, range: range, sendsFirst: !hasSent)
            hasSent = true
            guard !Task.isCancelled else { return }
            load = result
        }
        .sheet(isPresented: $showsHelp) {
            ReportUsageSheet { showsHelp = false }
                .presentationDetents([.medium, .large])
                .presentationBackground(Tokens.Role.surfacePaper)
        }
    }

    private var showsRange: Bool {
        switch load {
        case nil, .ready: true
        default: false
        }
    }

    private var title: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s2) {
            Text("report.title")
                .typography(ReportMetrics.screenTitle)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier("report.title")
            Text("\(Text(verbatim: profile.displayName)) · \(Text("home.subtitle \(Text(WorldName.key(.init(rawValue: profile.ageGroup.rawValue)))) \(Grade.ukYear(for: profile.grade))"))")
                .typography(Tokens.Typography.bodyS.withWeight(Tokens.FontWeight.textSemibold))
                .foregroundStyle(Tokens.Role.textSecondary)
        }
    }

    @ViewBuilder private var content: some View {
        switch load {
        case nil:
            ReportSkeleton()
        case .ready(let summary):
            if summary.isEmpty {
                ReportMessage(
                    icon: .book, title: Text("report.empty.title"), message: Text("report.empty.body \(profile.displayName)"),
                    identifier: "report.empty"
                ) {
                    if range == .week {
                        ReportSecondaryButton(title: Text("report.empty.try30"), identifier: "report.empty.try30") { range = .month }
                    }
                }
                .reveal(order: 2)
            } else {
                ready(summary)
            }
        case .offline:
            ReportMessage(icon: .offline, title: Text("report.offline.title"), message: Text("report.offline.body"), identifier: "report.offline") {
                TwoLayerButton("report.retry", icon: .retry) { tries += 1 }
                    .accessibilityIdentifier("report.retry")
            }
            .reveal(order: 1)
        case .locked:
            // `premium_required`: no price, no plan name, no buy button (decision 21, R5).
            ReportMessage(
                icon: .lock, title: Text("report.locked.title"),
                message: Text("\(Text("report.locked.body"))\n\(Text("report.locked.child_ok"))"),
                identifier: "report.locked"
            ) {
                ReportSecondaryButton(title: Text("report.locked.back"), identifier: "report.locked.back", action: onBack)
            }
            .reveal(order: 1)
        case .needsAccount, .gone:
            // A guest never gets here; a lost account has left for Welcome (SK-183 B4).
            EmptyView()
        case .failed(let error):
            if error == .childNotFound {
                ReportMessage(icon: .book, title: Text("report.error.child_gone"), message: nil, identifier: "report.error") {
                    ReportSecondaryButton(title: Text("report.back"), identifier: "report.back", action: onBack)
                }
            } else {
                ReportMessage(icon: .offline, title: Text("report.error.generic"), message: nil, identifier: "report.error") {
                    TwoLayerButton("report.retry", icon: .retry) { tries += 1 }
                        .accessibilityIdentifier("report.retry")
                }
            }
        }
    }

    @ViewBuilder private func ready(_ summary: ParentReportSummary) -> some View {
        ReportOverview(summary: summary, words: words) { showsHelp = true }
            .reveal(order: 2)
        ReportChart(summary: summary, words: words)
            .reveal(order: 3)
        ReportCompare(summary: summary, words: words)
            .reveal(order: 4)
        if !summary.lessons.isEmpty {
            ReportLessons(summary: summary, words: words)
            ReportTopics(summary: summary, words: words)
        }
        ReportWords(summary: summary)
        ReportReview(summary: summary, words: words, titles: titles(summary))
        ReportKinds(summary: summary)
    }

    private func titles(_ summary: ParentReportSummary) -> [UUID: String] {
        Dictionary(summary.lessons.compactMap { line in line.title.map { (line.lessonId, words.pick($0)) } }, uniquingKeysWith: { first, _ in first })
    }
}

/// Paper slabs while the report comes (no loop), and "Đang tải báo cáo…".
struct ReportSkeleton: View {
    var body: some View {
        VStack(spacing: ReportMetrics.cardGap) {
            ReportCard(spacing: Tokens.Space.s10) {
                slab(14, 0.4)
                slab(40, 0.55)
                slab(14, 0.8)
                HStack(spacing: Tokens.Space.s8) { slab(54); slab(54); slab(54) }
            }
            ReportCard(spacing: Tokens.Space.s10) {
                slab(14, 0.5)
                slab(ReportMetrics.chartHeight)
            }
            Text("report.loading")
                .typography(Tokens.Typography.bodyS.withWeight(Tokens.FontWeight.textSemibold))
                .foregroundStyle(Tokens.Role.textSecondary)
                .frame(maxWidth: .infinity)
                .accessibilityIdentifier("report.loading")
        }
        .reveal(order: 2)
    }

    private func slab(_ height: CGFloat, _ share: CGFloat = 1) -> some View {
        GeometryReader { proxy in
            RoundedRectangle(cornerRadius: ReportMetrics.innerRadius)
                .fill(Tokens.Role.surfaceSunken)
                .frame(width: proxy.size.width * share, height: height)
                .paperShadow(Tokens.Shadow.sunkenS)
        }
        .frame(height: height)
        .accessibilityHidden(true)
    }
}

/// iPhone (and compact iPad windows): one child's report under a fixed 48 pt bar — back to the
/// list, avatar and name, "Dành cho bố mẹ".
struct ParentReportScreen: View {
    let app: AppModel
    let profile: ChildProfile
    let onBack: () -> Void

    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: Tokens.Space.s10) {
                PaperIconButton(.arrowBack, accessibilityLabel: Text("report.back"), action: onBack)
                    .accessibilityIdentifier("report.back")
                HStack(spacing: Tokens.Space.s8) {
                    AvatarArt(avatar: .of(profile.avatar), size: ReportMetrics.barAvatar)
                    Text(verbatim: profile.displayName)
                        .typography(Tokens.Typography.bodyStrong)
                        .lineLimit(1)
                }
                .accessibilityElement(children: .combine)
                Spacer(minLength: 0)
                ParentChip()
            }
            .frame(minHeight: ReportMetrics.topBar)
            .frame(width: metrics.contentWidth)
            .padding(.top, metrics.contentInsets.top)
            .padding(.bottom, Tokens.Space.s4)
            .frame(maxWidth: .infinity)
            .background(Tokens.Role.bgScreen)
            ScrollView(.vertical) {
                ParentReportBody(app: app, profile: profile, onBack: onBack)
                    .frame(width: metrics.contentWidth, alignment: .topLeading)
                    .padding(.top, Tokens.Space.s14)
                    .padding(.bottom, Tokens.Space.s28)
                    .frame(maxWidth: .infinity)
            }
            .scrollIndicators(.hidden)
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .background(Tokens.Role.bgScreen.ignoresSafeArea())
    }
}

/// iPad regular width: Góc phụ huynh's header and tabs over the list (250) | the report (decision
/// 19: list and report side by side; at most 780 wide, centred).
struct ParentReportSplit<Header: View>: View {
    let app: AppModel
    @Binding var selected: UUID?
    let onSignUp: () -> Void
    let onLater: () -> Void
    @ViewBuilder let header: Header

    @Environment(\.layoutMetrics) private var metrics

    private var width: CGFloat {
        min(max(metrics.containerWidth - 2 * Tokens.Layout.Ipad.marginX, 0), ReportMetrics.ipadMaxWidth)
    }

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s18) {
            header
            if app.account?.isParent == true {
                HStack(alignment: .top, spacing: ReportMetrics.ipadGap) {
                    ScrollView(.vertical) {
                        ReportProfileList(profiles: app.profiles.profiles, selected: selected, compactRows: true) { selected = $0 }
                            .padding(.bottom, Tokens.Space.s20)
                            .padding(.trailing, Tokens.Space.s6)
                    }
                    .scrollIndicators(.hidden)
                    .frame(width: ReportMetrics.ipadList)
                    detail
                        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
                }
            } else {
                ReportGuestCard(onSignUp: onSignUp, onLater: onLater)
                    .frame(maxWidth: ReportMetrics.guestMaxWidth)
                    .frame(maxWidth: .infinity)
                    .padding(.top, Tokens.Space.s24)
                Spacer(minLength: 0)
            }
        }
        .frame(width: width)
        .padding(.top, metrics.contentInsets.top)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .foregroundStyle(Tokens.Role.textPrimary)
        .background(Tokens.Role.bgScreen.ignoresSafeArea())
    }

    @ViewBuilder private var detail: some View {
        if let selected, let profile = app.profiles.profile(id: selected) {
            ScrollView(.vertical) {
                ParentReportBody(app: app, profile: profile) { self.selected = nil }
                    .id(profile.id)
                    .padding(.bottom, Tokens.Space.s28)
                    .padding(.trailing, Tokens.Space.s6)
            }
            .scrollIndicators(.hidden)
        } else {
            VStack(spacing: Tokens.Space.s12) {
                PaperIconView(.book, size: 34, color: Tokens.Role.textSecondary)
                    .frame(width: 72, height: 72)
                    .paperSurface(Tokens.Palette.diep, shadow: Tokens.Shadow.paper1, in: Circle())
                    .accessibilityHidden(true)
                Text("report.list.title")
                    .typography(Tokens.Typography.title)
                Text("report.list.subtitle")
                    .typography(Tokens.Typography.body)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .multilineTextAlignment(.center)
            }
            .frame(maxWidth: 340)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .accessibilityElement(children: .combine)
        }
    }
}
