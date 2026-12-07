import ContentKit
import ContentModel
import DesignSystem
import Profiles
import SwiftUI

// SK-124 · cards of topics not on the device and the notices (designer spec and content-editor
// strings in docs/backlog/SK-124-ios-topic-downloader.md). Every number lives in `ScreenMetrics`;
// colours, type, shadows and motion come from the tokens. Nothing here loops or blinks: the ring
// pieces and the percentage change in place, so Reduce Motion needs no branch of its own; the
// notice's `rise` is a preset and turns off with it.

/// The disc of a topic not on the device: paper with the topic's icon; the 10-piece ring while it
/// downloads; a chip on the seal's corner (download, retry, offline). Decorative.
struct DownloadDisc: View {
    let topic: JourneyTopic
    let card: TopicCardState
    let style: JourneyMapGeometry.Style

    var body: some View {
        let diameter = JourneyMapGeometry.discDiameter(style, isCurrent: false)
        let icons = style == .winding ? ScreenMetrics.stopIcon : ScreenMetrics.stopIconTrail
        ZStack {
            if card.isBusy {
                LessonRing(
                    pieces: (0..<ScreenMetrics.downloadRingPieces).map { $0 < card.ringPieces ? .done : .todo },
                    diameter: diameter, thickness: ScreenMetrics.downloadRing,
                    doneColor: Tokens.Palette.giDong, todoColor: Tokens.Palette.giayLomDeep
                )
            }
            TopicGlyph(key: topic.key, strand: topic.strand, size: card.isBusy ? icons.started : icons.open, muted: card == .unavailable)
                .opacity(card.isBusy || card == .failed ? ScreenMetrics.downloadIconOpacity : 1)
        }
        .frame(width: diameter, height: diameter)
        .paperSurface(fill, shadow: card == .unavailable || card == .offline ? Tokens.Shadow.paper2 : Tokens.Shadow.paper3, in: Circle())
        .overlay(alignment: .bottomTrailing) {
            if let chip {
                DownloadChip(icon: chip.icon, color: chip.color, size: style == .winding ? ScreenMetrics.downloadChip : ScreenMetrics.downloadChipTrail)
                    .offset(x: ScreenMetrics.stopSealOffset.width, y: ScreenMetrics.stopSealOffset.height)
                    .allowsHitTesting(false)
            }
        }
        .accessibilityHidden(true)
    }

    private var fill: Color {
        switch card {
        case .offline, .unavailable: Tokens.Role.surfaceInactive
        default: Tokens.Role.surfacePaper
        }
    }

    private var chip: (icon: PaperIcon, color: Color)? {
        switch card {
        case .notDownloaded: (.download, Tokens.Palette.doSon)
        case .failed: (.retry, Tokens.Palette.doSon)
        case .offline: (.offline, Tokens.Role.textSecondary)
        case .ready, .unavailable, .preparing, .downloading: nil
        }
    }
}

/// The chip of a disc: paper, the stamp's shadow, tilted like a seal.
struct DownloadChip: View {
    let icon: PaperIcon
    let color: Color
    let size: CGFloat

    var body: some View {
        PaperIconView(icon, size: ScreenMetrics.downloadChipIcon, color: color)
            .frame(width: size, height: size)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.stamp, in: Circle())
            .rotationEffect(Tokens.Shape.tiltStamp)
            .accessibilityHidden(true)
    }
}

/// The status line of a topic not on the device (content-editor's labels).
struct DownloadStatus: View {
    let card: TopicCardState
    let alignment: HorizontalAlignment

    var body: some View {
        switch card {
        case .notDownloaded(let bytes):
            ViewThatFits(in: .horizontal) {
                HStack(spacing: ScreenMetrics.sizeTagGap) {
                    caption("topic.card.notDownloaded")
                    SizeTag(bytes: bytes, large: card.isLarge)
                }
                VStack(alignment: alignment, spacing: Tokens.Space.s4) {
                    caption("topic.card.notDownloaded")
                    SizeTag(bytes: bytes, large: card.isLarge)
                }
            }
        case .unavailable:
            caption("topic.card.unavailable")
        case .offline:
            caption("topic.card.offline")
        case .preparing:
            progressText(0)
        case .downloading(let percent):
            progressText(percent)
        case .failed:
            VStack(alignment: alignment, spacing: Tokens.Space.s4) {
                Text("topic.alert.error.title")
                    .typography(Tokens.Typography.captionS)
                    .foregroundStyle(Tokens.Role.textPrimary)
                RetryTag()
            }
        case .ready:
            EmptyView()
        }
    }

    private func caption(_ key: LocalizedStringKey) -> some View {
        Text(key)
            .typography(Tokens.Typography.captionS)
            .foregroundStyle(Tokens.Role.textSecondary)
            .fixedSize(horizontal: false, vertical: true)
    }

    private func progressText(_ percent: Int) -> some View {
        Text("topic.card.downloading \(percent)")
            .typography(ScreenMetrics.stopStatusStrong)
            .foregroundStyle(Tokens.Role.textPrimary)
            .monospacedDigit()
            .accessibilityIdentifier("topic.download.progress")
    }

    /// One VoiceOver label per state (content-editor's `topic.a11y.*`: "megabyte", "phần trăm").
    static func accessibilityLabel(_ card: TopicCardState, title: String) -> Text {
        switch card {
        case .notDownloaded(let bytes):
            Text("topic.a11y.notDownloaded \(title) \(TopicDownloads.megabytes(bytes))")
        case .preparing:
            Text("topic.a11y.downloading \(title) \(0)")
        case .downloading(let percent):
            Text("topic.a11y.downloading \(title) \(percent)")
        case .failed:
            Text("topic.a11y.error \(title)")
        case .offline:
            Text("topic.a11y.offline \(title)")
        case .unavailable:
            Text("topic.a11y.unavailable \(title)")
        case .ready:
            Text("topic.a11y.ready \(title)")
        }
    }
}

/// "18 MB" for parents: a cut paper label, giấy lõm (vàng hoè light when the topic is big).
struct SizeTag: View {
    let bytes: Int64
    let large: Bool

    var body: some View {
        Text("topic.card.size \(TopicDownloads.megabytes(bytes))")
            .typography(Tokens.Typography.captionS)
            .fontWeight(.semibold)
            .foregroundStyle(Tokens.Role.textPrimary)
            .lineLimit(1)
            .padding(.horizontal, ScreenMetrics.sizeTagPaddingX)
            .frame(minHeight: ScreenMetrics.sizeTagHeight)
            .paperSurface(large ? Tokens.Palette.vangHoeLight : Tokens.Palette.giayLom, shadow: Tokens.Shadow.paper1, cornerRadius: Tokens.Radius.tag)
            .fixedSize()
            .accessibilityIdentifier("topic.download.size")
    }
}

/// "Thử lại" as a paper label (a picture of a button: the whole row is the button).
struct RetryTag: View {
    var body: some View {
        Text("topic.card.error")
            .typography(Tokens.Typography.buttonS)
            .foregroundStyle(Tokens.Role.textOnAccent)
            .lineLimit(1)
            .padding(.horizontal, ScreenMetrics.retryTagPaddingX)
            .frame(minHeight: ScreenMetrics.retryTagHeight)
            .paperSurface(Tokens.Role.actionPrimary, shadow: Tokens.Shadow.buttonUnder, cornerRadius: Tokens.Radius.tag)
            .fixedSize()
    }
}

/// "Học tiếp" when the next topic of the journey is not on the device (designer spec): the topic,
/// then the main button "Chạm để tải về" (progress, "Thử lại"), the MB for parents under it and
/// the 10-piece strip while it downloads.
struct DownloadContinueCard: View {
    let app: AppModel
    let profile: ChildProfile
    let topic: JourneyTopic
    let card: TopicCardState
    @Environment(\.ageGroup) private var ageGroup

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: ageGroup.radius, style: .continuous)
        let title = profile.languageMode.name(topic.title)
        VStack(alignment: .leading, spacing: ScreenMetrics.cardGap) {
            PaperTag(Text("home.continue"), style: .cut(eyebrow: true))
            Text(verbatim: title)
                .typography(Tokens.Typography.titleL)
                .padding(.trailing, ScreenMetrics.cardTitleTrailing)
                .fixedSize(horizontal: false, vertical: true)
            TwoLayerButton(role: .primary, action: { app.tapTopic(topic.key) }) {
                buttonLabel
            }
            .accessibilityLabel(DownloadStatus.accessibilityLabel(card, title: title))
            .accessibilityAddTraits(card.isBusy ? .updatesFrequently : [])
            .accessibilityIdentifier("home.continue.download")
            .padding(.top, Tokens.Space.s4)
            if case .notDownloaded(let bytes) = card {
                SizeTag(bytes: bytes, large: card.isLarge)
                    .accessibilityHidden(true)
            }
            if card.isBusy {
                DownloadStrip(done: card.ringPieces)
            }
        }
        .padding(ScreenMetrics.cardPadding)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(alignment: .topTrailing) {
            TopicPlate(key: topic.key, strand: topic.strand, size: ScreenMetrics.cardArt)
                .offset(x: ScreenMetrics.cardArtOffset.width, y: ScreenMetrics.cardArtOffset.height)
        }
        .clipShape(shape)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, in: shape)
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("home.continue")
    }

    @ViewBuilder private var buttonLabel: some View {
        switch card {
        case .preparing:
            Text("topic.card.downloading \(0)").monospacedDigit()
        case .downloading(let percent):
            Text("topic.card.downloading \(percent)").monospacedDigit()
        case .failed:
            PaperButtonLabel(Text("topic.card.error"), icon: .retry, leadingIcon: true)
        case .offline:
            Text("topic.card.offline")
        default:
            PaperButtonLabel(Text("topic.card.notDownloaded"), icon: .download, leadingIcon: true)
        }
    }
}

/// 10 paper pieces in a 6pt groove: done ones gỉ đồng, the rest giấy lõm deep.
struct DownloadStrip: View {
    let done: Int

    var body: some View {
        HStack(spacing: Tokens.Space.s2) {
            ForEach(0..<ScreenMetrics.downloadRingPieces, id: \.self) { index in
                RoundedRectangle(cornerRadius: Tokens.Radius.tag / 2, style: .continuous)
                    .fill(index < done ? Tokens.Palette.giDong : Tokens.Palette.giayLomDeep)
            }
        }
        .frame(height: ScreenMetrics.continueStripHeight)
        .accessibilityHidden(true)
    }
}

// MARK: - Notices

/// The notice over Home (no `alert`): a paper sheet risen from the bottom on a than tre scrim;
/// on iPad (regular width) a 480 sheet in the middle. Tapping the scrim, the button or the
/// escape gesture closes it.
struct DownloadNoticeOverlay: View {
    @Bindable var downloads: TopicDownloads
    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        ZStack(alignment: metrics.ipadZones != nil ? .center : .bottom) {
            if let notice = downloads.notice {
                Tokens.Palette.thanTre.opacity(ScreenMetrics.noticeScrimOpacity)
                    .ignoresSafeArea()
                    .onTapGesture { downloads.notice = nil }
                    .accessibilityHidden(true)
                DownloadNoticeSheet(notice: notice, wide: metrics.ipadZones != nil) { downloads.notice = nil }
                    .padding(.horizontal, metrics.ipadZones != nil ? 0 : Tokens.Layout.screenPaddingX)
                    .padding(.bottom, metrics.ipadZones != nil ? 0 : ScreenMetrics.noticeBottom)
                    .motion(Tokens.Motion.Preset.rise)
                    .id(notice.id)
            }
        }
        .animation(nil, value: downloads.notice)
    }
}

struct DownloadNoticeSheet: View {
    let notice: DownloadNotice
    let wide: Bool
    let close: () -> Void
    @Environment(\.ageGroup) private var ageGroup
    @AccessibilityFocusState private var titleFocused: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: ScreenMetrics.noticeGap) {
            Image(artName)
                .resizable()
                .scaledToFit()
                .frame(width: ScreenMetrics.noticeArt.width, height: ScreenMetrics.noticeArt.height)
                .paperDropShadow(Tokens.Shadow.dropTag)
                .frame(maxWidth: .infinity)
                .accessibilityHidden(true)
            Text(titleKey)
                .typography(Tokens.Typography.titleS)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityAddTraits(.isHeader)
                .accessibilityFocused($titleFocused)
                .accessibilityIdentifier("download.notice.title")
            if let bodyKey {
                Text(bodyKey)
                    .typography(Tokens.Typography.body)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if let parentText {
                VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                    Text("topic.parent.label")
                        .typography(Tokens.Typography.eyebrow)
                        .foregroundStyle(Tokens.Role.textSecondary)
                    parentText
                        .typography(Tokens.Typography.bodyS)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .padding(ScreenMetrics.noticeWellPadding)
                .frame(maxWidth: .infinity, alignment: .leading)
                .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunken, cornerRadius: ScreenMetrics.noticeWellRadius)
                .accessibilityElement(children: .combine)
            }
            TwoLayerButton(buttonKey, action: close)
                .accessibilityIdentifier("download.notice.ok")
                .padding(.top, Tokens.Space.s4)
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .padding(ScreenMetrics.noticePadding)
        .frame(maxWidth: wide ? ScreenMetrics.noticeIpadWidth : .infinity, alignment: .leading)
        .frame(width: wide ? ScreenMetrics.noticeIpadWidth : nil)
        .background {
            let shape = RoundedRectangle(cornerRadius: ageGroup.radius, style: .continuous)
            shape
                .fill(Tokens.Role.surfacePaper)
                .paperShadow(wide ? Tokens.Shadow.paper3 : Tokens.Shadow.dropSheetUp, in: shape)
        }
        .accessibilityElement(children: .contain)
        .accessibilityAction(.escape, close)
        .accessibilityIdentifier("download.notice.\(notice.id)")
        .onAppear { titleFocused = true }
    }

    private var artName: String {
        switch notice {
        case .offline: "ArtDownloadOffline"
        case .storage: "ArtDownloadStorageFull"
        }
    }

    private var titleKey: LocalizedStringKey {
        switch notice {
        case .offline: "topic.alert.offline.title"
        case .storage: "topic.parent.storage.title"
        }
    }

    private var bodyKey: LocalizedStringKey? {
        switch notice {
        case .offline: "topic.alert.offline.body"
        case .storage: nil
        }
    }

    private var parentText: Text? {
        switch notice {
        case .offline: nil
        case .storage(let needed): Text("topic.parent.storage.body \(needed)")
        }
    }

    private var buttonKey: LocalizedStringKey {
        switch notice {
        case .offline: "topic.parent.storage.button"
        case .storage: "topic.parent.storage.button"
        }
    }
}
