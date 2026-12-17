import ContentKit
import ContentModel
import DesignSystem
import LessonPlayer
import Profiles
import SwiftUI

/// Màn 4 · Trang chủ (canvas `Discoverer-Home`): greeting, "Học tiếp" card, the journey, bottom
/// strip. SK-035: the Thẻ, Huy hiệu and Từ vựng tabs (`CardsTab`, `BadgesTab`, `WordsTab`) show
/// what the child has won and learnt, in the same phone page and iPad content column.
///
/// SK-030: the journey is every topic of the syllabus of one age group, by number, written or
/// not, none locked; it opens on the profile's own group and three chips show the others.
///
/// 10/11 (Duy: a topic finished showed no sign of it): every stop reads the child's progress
/// (`JourneyProgress`): "x/n bài" of the topic's lessons (SK-035: every lesson of the syllabus,
/// written or not), "Đã xong" with a seal when all are done,
/// "Sắp có" on dull paper when none is written. "Học tiếp" points at the first written lesson not
/// done of the group shown; all done, the card says so; nothing written, no card.
///
/// SK-034 (Duy 10/11: "phải nhìn như road map", phương án A): the journey is a road map
/// (`JourneyMap`): a winding road through the topics, a post per stage, the finish flag; every
/// topic has its own icon (`TopicGlyph`), "Học tiếp" shows it on its plate.
///
/// SK-112 A (canvas `iPad-Home-Portrait` / `-Landscape`, designer quyết định 9): the iPad has
/// its own Home in both orientations (it replaced layout A of SK-013, sidebar 340 + column 600).
/// Landscape: a sidebar `layout.ipad.sidebar_width` (300) with the greeting, the streak and stars
/// chips, the four tabs and Cài đặt at its foot; the content column holds "Học tiếp" across its
/// width and the map's stages in two columns. Portrait: the top bar (avatar 64, chips, Cài đặt),
/// "Học tiếp", the map, and the tab strip `layout.ipad.tab_strip_width` (600) centred at the
/// bottom. Compact (iPhone, Split View 1/3, Slide Over) keeps the phone Home with its bottom strip.
struct HomeScreen: View {
    @Bindable var app: AppModel
    let profile: ChildProfile
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        homeBody
            // SK-124: the offline / storage notice, over the whole Home.
            .overlay { DownloadNoticeOverlay(downloads: app.downloads) }
    }

    @ViewBuilder private var homeBody: some View {
        if let zones = metrics.ipadZones {
            IPadHome(app: app, profile: profile, zones: zones)
        } else {
            Group {
                switch app.homeTab {
                case .journey:
                    JourneyPage(app: app, profile: profile)
                case .cards:
                    CollectionPage { CardsTab(app: app, profile: profile) }.id(HomeTab.cards)
                case .badges:
                    CollectionPage { BadgesTab(app: app, profile: profile) }.id(HomeTab.badges)
                case .words:
                    CollectionPage { WordsTab(app: app, profile: profile) }.id(HomeTab.words)
                }
            }
            .safeAreaInset(edge: .bottom, spacing: 0) {
                BottomNavStrip(items: Self.tabs, selection: $app.homeTab, accessibilityLabel: Text("tab.navigation"))
            }
        }
    }

    static let tabs: [BottomNavItem<HomeTab>] = [
        BottomNavItem(id: .journey, icon: .journey, title: Text("tab.journey")),
        BottomNavItem(id: .cards, icon: .cards, title: Text("tab.cards")),
        BottomNavItem(id: .badges, icon: .badge, title: Text("tab.badges")),
        BottomNavItem(id: .words, icon: .book, title: Text("tab.words")),
    ]
}

// MARK: - iPad (SK-112 A)

/// The iPad Home. Rotating only swaps the sidebar for the strip; the tab, the group shown and the
/// map's scroll come from `AppModel`, so nothing is lost. The column reads compact metrics of its
/// own width, so the collection tabs keep their layout until SK-112 E.
private struct IPadHome: View {
    @Bindable var app: AppModel
    let profile: ChildProfile
    let zones: LayoutMetrics.IPadZones
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        Group {
            if let sidebar = metrics.homeSidebarWidth {
                HStack(spacing: 0) {
                    IPadHomeSidebar(app: app, profile: profile)
                        .frame(width: sidebar)
                        .zIndex(1)
                    column(leading: ScreenMetrics.ipadHomeColumnLeading, showsHeader: false, mapColumns: 2)
                }
            } else {
                column(leading: Tokens.Layout.Ipad.marginX, showsHeader: true, mapColumns: 1)
                    .safeAreaInset(edge: .bottom, spacing: 0) {
                        BottomNavStrip(items: HomeScreen.tabs, selection: $app.homeTab, accessibilityLabel: Text("tab.navigation"))
                            .frame(maxWidth: Tokens.Layout.Ipad.tabStripWidth)
                            .frame(maxWidth: .infinity)
                    }
            }
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .background(Tokens.Role.bgScreen.ignoresSafeArea())
    }

    private func column(leading: CGFloat, showsHeader: Bool, mapColumns: Int) -> some View {
        let group = app.shownGroup(for: profile)
        let progress = app.journeyProgress(for: group, profile: profile)
        return ScrollView(.vertical) {
            VStack(alignment: .leading, spacing: ScreenMetrics.ipadHomeGap) {
                switch app.homeTab {
                case .journey:
                    if showsHeader {
                        HomeHeader(app: app, profile: profile, avatarSize: ScreenMetrics.ipadAvatar)
                            .reveal(order: 0)
                    }
                    ContinueSlot(app: app, profile: profile, progress: progress, wide: true)
                        .reveal(order: 1)
                    HStack(alignment: .firstTextBaseline, spacing: Tokens.Space.s16) {
                        JourneyTitle(group: group, profile: profile)
                        JourneyCount(progress: progress)
                        Spacer(minLength: Tokens.Space.s8)
                        GroupPicker(app: app, shown: group)
                    }
                    .reveal(order: 2)
                    if progress.stops.isEmpty {
                        Text("home.empty")
                            .typography(Tokens.Typography.body)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                    IPadJourneyMaps(app: app, profile: profile, progress: progress, columns: mapColumns)
                        .id(group)
                    // SK-033: the credits of the pack's pictures, under the journey.
                    if !app.imageCredits.isEmpty {
                        ImageCreditsLink(action: app.openImageCredits)
                    }
                case .cards:
                    CardsTab(app: app, profile: profile).collectionColumn()
                case .badges:
                    BadgesTab(app: app, profile: profile).collectionColumn()
                case .words:
                    WordsTab(app: app, profile: profile).collectionColumn()
                }
            }
            .padding(EdgeInsets(top: Tokens.Layout.Ipad.marginTop, leading: leading, bottom: Tokens.Layout.Ipad.marginBottom, trailing: Tokens.Layout.Ipad.marginX))
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .scrollIndicators(.hidden)
        .environment(\.layoutMetrics, LayoutMetrics(widthClass: .compact, containerWidth: metrics.homeColumnWidth, ageGroup: metrics.ageGroup))
        .id(app.homeTab)
    }
}

/// The map on iPad: in landscape its stages split into two columns side by side (canvas: "bản đồ
/// hai chặng cạnh nhau"), the first half on the left; one map otherwise. VoiceOver reads the left
/// column, then the right one: the journey's order.
private struct IPadJourneyMaps: View {
    let app: AppModel
    let profile: ChildProfile
    let progress: JourneyProgress
    let columns: Int

    var body: some View {
        let segments = progress.segments.map(\.number)
        if columns >= 2, segments.count > 1 {
            let split = (segments.count + 1) / 2
            HStack(alignment: .top, spacing: ScreenMetrics.ipadMapColumnGap) {
                HomeJourneyMap(app: app, profile: profile, progress: progress, segments: Set(segments.prefix(split)))
                    .frame(maxWidth: .infinity, alignment: .top)
                HomeJourneyMap(app: app, profile: profile, progress: progress, segments: Set(segments.dropFirst(split)))
                    .frame(maxWidth: .infinity, alignment: .top)
            }
        } else {
            HomeJourneyMap(app: app, profile: profile, progress: progress)
        }
    }
}

/// The paper sidebar of Trang chủ iPad landscape (canvas `iPad-Home-Landscape`): greeting, streak
/// and stars chips, the four tabs as rows, Cài đặt at the foot. Torn along its trailing edge, with
/// the frame's side shadow. Scrolls when the text is large.
private struct IPadHomeSidebar: View {
    @Bindable var app: AppModel
    let profile: ChildProfile
    @Environment(\.ageGroup) private var ageGroup

    var body: some View {
        GeometryReader { proxy in
            ScrollView(.vertical) {
                VStack(alignment: .leading, spacing: ScreenMetrics.ipadSidebarGap) {
                    HomeGreeting(profile: profile, avatarSize: ScreenMetrics.ipadAvatar, onAvatar: app.canPickProfile ? { app.showProfilePicker() } : nil)
                        .reveal(order: 0)
                    HStack(spacing: Tokens.Space.s10) {
                        HomeChips(app: app, profile: profile)
                    }
                    .reveal(order: 1)
                    VStack(alignment: .leading, spacing: ScreenMetrics.ipadSidebarNavGap) {
                        ForEach(HomeScreen.tabs) { item in
                            SidebarNavRow(item: item, isCurrent: app.homeTab == item.id) { app.homeTab = item.id }
                        }
                    }
                    .accessibilityElement(children: .contain)
                    .accessibilityLabel(Text("tab.navigation"))
                    .reveal(order: 2)
                    Spacer(minLength: 0)
                    Button(action: app.openSettings) {
                        HStack(spacing: Tokens.Space.s10) {
                            PaperIconView(.gear, size: PaperMetrics.iconGlyphSize, color: Tokens.Role.textSecondary)
                            Text("settings.open")
                                .typography(Tokens.Typography.bodyStrong)
                                .foregroundStyle(Tokens.Role.textSecondary)
                            Spacer(minLength: 0)
                        }
                        .padding(.horizontal, Tokens.Space.s12)
                        .frame(maxWidth: .infinity, minHeight: ageGroup.touchTarget, alignment: .leading)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.paperPress)
                    .accessibilityIdentifier("home.settings")
                }
                .padding(ScreenMetrics.ipadSidebarPadding)
                .frame(maxWidth: .infinity, minHeight: proxy.size.height, alignment: .topLeading)
            }
            .scrollIndicators(.hidden)
            .scrollBounceBehavior(.basedOnSize)
        }
        .background {
            TornEdgeTrailingShape()
                .fill(Tokens.Role.surfacePaper)
                .paperShadow(Tokens.Shadow.frameSides, in: TornEdgeTrailingShape())
                .ignoresSafeArea()
        }
    }
}

/// One tab as a sidebar row: the icon on its chip (vàng hoè when current, as the bottom strip)
/// and the name at 16pt (mặc định tạm, SK-004 open question), at least `sidebarRowHeight` tall.
private struct SidebarNavRow: View {
    let item: BottomNavItem<HomeTab>
    let isCurrent: Bool
    let action: () -> Void
    @Environment(\.ageGroup) private var ageGroup

    var body: some View {
        Button(action: action) {
            HStack(spacing: Tokens.Space.s12) {
                PaperIconView(item.icon, size: PaperMetrics.iconGlyphSize, color: Tokens.Role.textPrimary)
                    .frame(width: PaperMetrics.navChipWidth, height: PaperMetrics.navChipHeight)
                    .paperSurface(
                        isCurrent ? Tokens.Role.stateCurrent : .clear,
                        shadow: isCurrent ? Tokens.Shadow.paper2 : nil,
                        cornerRadius: Tokens.Radius.tag
                    )
                item.title
                    .typography(Tokens.Typography.itemTitle)
                    .foregroundStyle(isCurrent ? Tokens.Role.textPrimary : Tokens.Role.textSecondary)
                    .lineLimit(1)
                    .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                Spacer(minLength: 0)
            }
            .padding(.horizontal, Tokens.Space.s8)
            .frame(maxWidth: .infinity, minHeight: max(ScreenMetrics.sidebarRowHeight, ageGroup.touchTarget), alignment: .leading)
            .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .accessibilityAddTraits(isCurrent ? .isSelected : [])
        .accessibilityIdentifier("tab.\(item.id.rawValue)")
    }
}

// MARK: - Journey tab

private struct JourneyPage: View {
    let app: AppModel
    let profile: ChildProfile
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        let group = app.shownGroup(for: profile)
        let progress = app.journeyProgress(for: group, profile: profile)
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: ScreenMetrics.homeGap) {
                HomeHeader(app: app, profile: profile)
                    .reveal(order: 0)
                ContinueSlot(app: app, profile: profile, progress: progress)
                    .reveal(order: 1)
                HStack(alignment: .firstTextBaseline) {
                    JourneyTitle(group: group, profile: profile)
                    Spacer(minLength: Tokens.Space.s8)
                    JourneyCount(progress: progress)
                }
                .reveal(order: 2)
                GroupPicker(app: app, shown: group)
                    .reveal(order: 3)
                if progress.stops.isEmpty {
                    Text("home.empty")
                        .typography(Tokens.Typography.body)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                // SK-034: the map runs edge to edge (spec 6: W = the screen, not the frame).
                HomeJourneyMap(app: app, profile: profile, progress: progress)
                    .padding(.leading, -metrics.contentInsets.leading)
                    .padding(.trailing, -metrics.contentInsets.trailing)
                    .id(group)
                // SK-033: the credits of the pack's pictures, under the journey.
                if !app.imageCredits.isEmpty {
                    ImageCreditsLink(action: app.openImageCredits)
                }
            }
        }
    }
}

/// The journey map of the group shown (SK-034), at most 600 wide and centred. Seals of topics
/// done since Home last showed them are stamped in; leaving the map marks them as shown.
private struct HomeJourneyMap: View {
    let app: AppModel
    let profile: ChildProfile
    let progress: JourneyProgress
    /// SK-112 A: the stages of one column of the iPad landscape map; `nil`: all of them.
    var segments: Set<Int>? = nil

    var body: some View {
        JourneyMap(
            progress: progress,
            mode: profile.languageMode,
            avatar: .of(profile.avatar),
            freshlyDone: app.freshlyDoneTopics(in: progress),
            segments: segments,
            cardState: { app.cardState(for: $0) },
            justReady: { app.isJustReady($0) }
        ) { key in
            app.tapTopic(key)
        }
        .frame(maxWidth: JourneyMapGeometry.maxWidth)
        .frame(maxWidth: .infinity)
        .onDisappear { app.markDoneShown(progress) }
    }
}

/// "Hành trình Year 3" on the profile's own group; "Hành trình Explorer" on another one.
private struct JourneyTitle: View {
    let group: Topic.AgeGroup
    let profile: ChildProfile

    var body: some View {
        Group {
            if group.rawValue == profile.ageGroup.rawValue {
                Text("home.journey.title \(Grade.ukYear(for: profile.grade))")
            } else {
                Text("home.journey.title_group \(Text(WorldName.key(group)))")
            }
        }
        .typography(Tokens.Typography.title)
        .accessibilityAddTraits(.isHeader)
        .accessibilityIdentifier("home.journey.title")
    }
}

/// "17 chủ đề" and, once a topic is started, "· 3 đã bắt đầu" (10/11: was "· dễ → khó", wrong
/// since the syllabus follows Oak's order, SK-030).
private struct JourneyCount: View {
    let progress: JourneyProgress

    var body: some View {
        let topics = progress.stops.count
        let started = progress.startedCount
        Group {
            if started > 0 {
                Text("home.journey.count \(topics)") + Text(verbatim: " · ") + Text("home.journey.count_started \(started)")
            } else {
                Text("home.journey.count \(topics)")
            }
        }
        .typography(Tokens.Typography.caption)
        .foregroundStyle(Tokens.Role.textSecondary)
        .accessibilityIdentifier("home.journey.count")
    }
}

/// The three age groups as chips (the profile screen's grade chips), the one shown chosen
/// (SK-030: Duy can look at every group's syllabus; the profile's own is the default).
private struct GroupPicker: View {
    let app: AppModel
    let shown: Topic.AgeGroup

    var body: some View {
        HStack(spacing: ScreenMetrics.chipGap) {
            ForEach(Topic.AgeGroup.known, id: \.self) { group in
                Button {
                    app.journeyGroup = group
                } label: {
                    Text(WorldName.key(group))
                        .typography(Tokens.Typography.label, fixedBox: true)
                        .lineLimit(1)
                        .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                }
                .buttonStyle(PaperChipStyle(isSelected: group == shown))
                .accessibilityIdentifier("home.group.\(group.rawValue)")
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel(Text("home.groups_a11y"))
    }
}

/// Name of a learning world ("Explorer"…), from the interface strings.
enum WorldName {
    static func key(_ group: Topic.AgeGroup) -> LocalizedStringKey {
        switch group {
        case .explorer: "world.explorer"
        case .scientist: "world.scientist"
        default: "world.discoverer"
        }
    }
}

/// Avatar, "Chào Minh!", world and year; streak and stars chips (SK-022: from the device's lesson
/// history, settled by the server's `get_home` once nothing waits to be sent); Cài đặt.
/// SK-112 A: avatar 64 on the iPad portrait top bar; the iPad landscape sidebar uses the greeting
/// and the chips on their own (`HomeGreeting`, `HomeChips`).
private struct HomeHeader: View {
    let app: AppModel
    let profile: ChildProfile
    var avatarSize: CGFloat = ScreenMetrics.homeAvatar

    var body: some View {
        HStack(spacing: Tokens.Space.s10) {
            HomeGreeting(profile: profile, avatarSize: avatarSize, onAvatar: app.canPickProfile ? { app.showProfilePicker() } : nil)
                .frame(maxWidth: .infinity, alignment: .leading)
            HomeChips(app: app, profile: profile)
            // SK-042: Cài đặt (language of the profile).
            PaperIconButton(.gear, accessibilityLabel: Text("settings.open"), action: app.openSettings)
                .accessibilityIdentifier("home.settings")
        }
    }
}

/// Avatar, "Chào Minh!" and "Discoverer · Year 3".
private struct HomeGreeting: View {
    let profile: ChildProfile
    let avatarSize: CGFloat
    /// SK-182: the avatar opens "Ai đang học?" (switch profile, no gate) when accounts are on.
    var onAvatar: (() -> Void)?

    var body: some View {
        HStack(spacing: Tokens.Space.s10) {
            if let onAvatar {
                Button(action: onAvatar) {
                    AvatarArt(avatar: .of(profile.avatar), size: avatarSize)
                        .frame(minWidth: Tokens.AgeGroup.discoverer.touchTarget, minHeight: Tokens.AgeGroup.discoverer.touchTarget)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.paperPress)
                .accessibilityLabel(Text("home.avatar_a11y \(profile.displayName)"))
                .accessibilityHint(Text("home.switch_profile"))
                .accessibilityIdentifier("home.avatar")
            } else {
                AvatarArt(
                    avatar: .of(profile.avatar),
                    size: avatarSize,
                    accessibilityLabel: Text("home.avatar_a11y \(profile.displayName)")
                )
            }
            VStack(alignment: .leading, spacing: 1) {
                Text("home.greeting \(profile.displayName)")
                    .typography(Tokens.Typography.title)
                    .lineLimit(2)
                    .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("home.greeting")
                Text("home.subtitle \(Text(worldName)) \(Grade.ukYear(for: profile.grade))")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
            }
        }
    }

    /// The profile's own world (SK-030; was the Discoverer trial world).
    private var worldName: LocalizedStringKey {
        WorldName.key(Topic.AgeGroup(rawValue: profile.ageGroup.rawValue))
    }
}

/// The streak and stars chips; both open Huy hiệu.
private struct HomeChips: View {
    let app: AppModel
    let profile: ChildProfile

    var body: some View {
        let progress = app.homeProgress(for: profile)
        let streakDays = progress.streakDays
        let stars = progress.stars
        HeaderChip(value: streakDays, label: Text("home.streak_a11y \(streakDays)"), identifier: "home.streak") {
            ZStack {
                PaperIconView(.flame, size: PaperMetrics.headerChipIcon, color: Tokens.Role.actionPrimary)
                PaperIconView(.flameCore, size: PaperMetrics.headerChipIcon, color: Tokens.Role.stateCurrent)
            }
        } action: {
            app.showTab(.badges)
        }
        HeaderChip(value: stars, label: Text("home.stars_a11y \(stars)"), identifier: "home.stars") {
            PaperIconView(.star, size: PaperMetrics.headerChipIcon, color: Tokens.Role.stateCurrent)
        } action: {
            app.showTab(.badges)
        }
    }
}

/// A chip of the header: 56pt, the touch target itself (SK-013: the iPad spec of SK-004 raised it
/// from the phone canvas's 44px, on the phone too).
private struct HeaderChip<Icon: View>: View {
    let value: Int
    let label: Text
    let identifier: String
    @ViewBuilder let icon: Icon
    let action: () -> Void
    @Environment(\.ageGroup) private var ageGroup

    var body: some View {
        Button(action: action) {
            HStack(spacing: ScreenMetrics.chipIconGap) {
                icon
                Text(verbatim: "\(value)")
                    .typography(Tokens.Typography.buttonS, fixedBox: true)
                    .foregroundStyle(Tokens.Role.textPrimary)
            }
            .padding(.leading, ScreenMetrics.chipPaddingLeading)
            .padding(.trailing, ScreenMetrics.chipPaddingTrailing)
            // SK-013 (SK-004 iPad spec, phone too): the chip itself is the 56pt touch target.
            .frame(minWidth: ageGroup.touchTarget, minHeight: ageGroup.touchTarget)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(label)
        .accessibilityIdentifier(identifier)
    }
}

/// Under the header: the "Học tiếp" card, or the "all done" card when every written lesson of the
/// group shown is done, or nothing when the group has nothing written.
private struct ContinueSlot: View {
    let app: AppModel
    let profile: ChildProfile
    let progress: JourneyProgress
    /// SK-112 A: the iPad card (art on the left, play disc on the right, across the column).
    var wide = false

    var body: some View {
        // SK-124: the first topic of the journey with something left to do: a lesson not done, or
        // a topic not on the device that can be downloaded.
        let target = progress.stops.first { stop in
            if stop.next != nil { return true }
            let card = app.cardState(for: stop.topic)
            return card != .ready && card != .unavailable
        }
        if let target, target.next == nil {
            DownloadContinueCard(app: app, profile: profile, topic: target.topic, card: app.cardState(for: target.topic))
        } else if let next = progress.next, let stop = progress.stops.first(where: { $0.topic.key == next.topic.key }) {
            ContinueCard(app: app, profile: profile, stop: stop, lesson: next.lesson, wide: wide)
        } else if progress.allDone {
            AllDoneCard()
        }
    }
}

/// "Học tiếp" card: topic, lesson n/count with its title, squares, minutes, play button (the
/// screen's one looping motion, `nudge`). Art: a plate with the topic's icon (SK-034).
/// 10/11: the lesson is the first written one not done on the journey shown (`JourneyProgress`);
/// the squares are the topic's written lessons, done ones ticked; "x/n bài" counts all its lessons.
private struct ContinueCard: View {
    let app: AppModel
    let profile: ChildProfile
    let stop: JourneyStop
    let lesson: JourneyLesson
    /// SK-112 A (canvas `iPad-Home-*`): one row across the iPad column, the topic's plate on the
    /// left, the text, the play disc on the right; lifted on the vàng hoè layer.
    var wide = false
    @Environment(\.ageGroup) private var ageGroup

    private var topic: JourneyTopic { stop.topic }

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: ageGroup.radius, style: .continuous)
        Group {
            if wide {
                HStack(spacing: Tokens.Space.s20) {
                    TopicPlate(key: topic.key, strand: topic.strand, size: ScreenMetrics.ipadContinueArt)
                    VStack(alignment: .leading, spacing: ScreenMetrics.cardGap) {
                        texts(titleTrailing: 0)
                        progressLine
                            .padding(.top, Tokens.Space.s4)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    playButton
                }
                .padding(ScreenMetrics.ipadContinuePadding)
                .frame(maxWidth: .infinity, alignment: .leading)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.offsetAccent, in: shape)
            } else {
                VStack(alignment: .leading, spacing: ScreenMetrics.cardGap) {
                    texts(titleTrailing: ScreenMetrics.cardTitleTrailing)
                    HStack(spacing: Tokens.Space.s12) {
                        progressLine
                            .frame(maxWidth: .infinity, alignment: .leading)
                        playButton
                    }
                    .padding(.top, Tokens.Space.s4)
                }
                .padding(ScreenMetrics.cardPadding)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(alignment: .topTrailing) {
                    TopicPlate(key: topic.key, strand: topic.strand, size: ScreenMetrics.cardArt)
                        .offset(x: ScreenMetrics.cardArtOffset.width, y: ScreenMetrics.cardArtOffset.height)
                }
                .clipShape(shape)
                .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, in: shape)
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("home.continue")
    }

    @ViewBuilder private func texts(titleTrailing: CGFloat) -> some View {
        let mode = profile.languageMode
        let isFree = AppFeatures.paidPlanEnabled && (topic.content?.topic.isFree ?? false)
        PaperTag(Text(isFree ? "home.continue_free" : "home.continue"), style: .cut(eyebrow: true))
        Text(verbatim: mode.name(topic.title))
            .typography(Tokens.Typography.titleL)
            .padding(.trailing, titleTrailing)
            .fixedSize(horizontal: false, vertical: true)
        Text("home.continue.lesson \(lesson.number) \(topic.lessons.count) \(mode.name(lesson.title))")
            .typography(Tokens.Typography.bodyStrong)
            .foregroundStyle(Tokens.Role.textSecondary)
            .fixedSize(horizontal: false, vertical: true)
    }

    private var progressLine: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s4) {
            LessonSquares(
                states: stop.squareStates,
                sizes: [PaperMetrics.progressSquareSmall],
                accessibilityLabel: Text("progress.lessons_a11y \(stop.doneCount) \(stop.lessonCount)")
            )
            Text("home.continue.progress \(stop.doneCount) \(stop.lessonCount) \(lesson.lesson?.estMinutes ?? 0)")
                .typography(Tokens.Typography.caption)
                .foregroundStyle(Tokens.Role.textSecondary)
        }
    }

    private var playButton: some View {
        Button {
            if let topicID = topic.content?.id, let lessonID = lesson.lesson?.id {
                app.openLesson(topicID: topicID, lessonID: lessonID)
            }
        } label: {
            PaperPlayDisc(size: PaperMetrics.playDiscLarge)
        }
        .buttonStyle(.paperPress)
        .accessibilityLabel(Text("home.continue.start \(lesson.number)"))
        .accessibilityIdentifier("home.start_lesson")
        .motion(Tokens.Motion.Preset.nudge)
    }
}

/// Every written lesson of the group shown is done (10/11): instead of "Học tiếp", a card that
/// says so, with the lá tre seal stamped in.
private struct AllDoneCard: View {
    var body: some View {
        PaperCard {
            HStack(alignment: .top, spacing: Tokens.Space.s12) {
                VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                    PaperTag(Text("home.all_done.tag"), style: .cut(eyebrow: true))
                    Text("home.all_done.body")
                        .typography(Tokens.Typography.body)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                Seal(icon: .check, size: .large, tone: .correct)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("home.all_done")
    }
}
