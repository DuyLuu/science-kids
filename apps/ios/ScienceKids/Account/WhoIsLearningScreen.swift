import AudioKit
import DesignSystem
import Profiles
import SwiftUI

/// "Ai đang học?" (canvas `Account-Who`, `Account-Who-iPad`): a profile card per child, tap to
/// learn as them; no gate (decision 9). The Add tile needs a parent (gate); a guest sees "Cần tài
/// khoản" on it. Full account: "Đã đủ n hồ sơ" and no tile. Any Explorer profile on the device →
/// the Explorer layout for all (big avatar, name, a read-aloud title; phiên chính 17/12).
struct WhoIsLearningScreen: View {
    let app: AppModel

    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.accessibilityVoiceOverEnabled) private var voiceOver

    private var profiles: [ChildProfile] { app.profiles.profiles }
    private var explorerLayout: Bool { profiles.contains { $0.ageGroup == .explorer } }
    private var card: AccountMetrics.Who { explorerLayout ? .explorer : .discoverer }
    private var isParent: Bool { app.account?.isParent == true }
    private var limit: Int? { isParent ? app.profileLimit : (app.account != nil ? 1 : nil) }

    private var titleKey: String {
        if explorerLayout { return "who.title.explorer" }
        if profiles.allSatisfy({ $0.ageGroup == .scientist }) { return "who.title.scientist" }
        return "who.title.discoverer"
    }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                header.reveal(order: 0)
                grid.reveal(order: 1)
                footer.reveal(order: 2)
            }
        }
        .task {
            await app.refreshProfileLimit()
        }
        .onAppear(perform: readTitle)
    }

    private var header: some View {
        HStack(alignment: .top, spacing: Tokens.Space.s12) {
            if app.pickerCanClose {
                PaperIconButton(.arrowBack, accessibilityLabel: Text("who.back")) { app.closeProfilePicker() }
                    .accessibilityIdentifier("who.back")
            }
            VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                Text(LocalizedStringKey(titleKey))
                    .typography(explorerLayout ? Tokens.Typography.titleXl : Tokens.Typography.title)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("who.title")
                if explorerLayout {
                    Text("who.hint.explorer")
                        .typography(Tokens.Typography.body)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
            }
            Spacer(minLength: 0)
            if explorerLayout {
                PaperIconButton(.speaker, accessibilityLabel: Text("who.title.explorer"), action: { readTitle(force: true) })
                    .accessibilityIdentifier("who.speaker")
            }
        }
    }

    private var columns: [GridItem] {
        if metrics.ipadZones != nil {
            return [GridItem(.adaptive(minimum: AccountMetrics.Who.ipadCardWidth, maximum: AccountMetrics.Who.ipadCardWidth + 40), spacing: Tokens.Space.s18)]
        }
        return Array(repeating: GridItem(.flexible(), spacing: Tokens.Space.s14), count: 2)
    }

    private var grid: some View {
        LazyVGrid(columns: columns, alignment: .leading, spacing: Tokens.Space.s14) {
            ForEach(profiles) { profile in
                profileCard(profile)
            }
            if showsAddTile { addTile }
        }
    }

    private var showsAddTile: Bool {
        guard app.account != nil else { return false }
        return isParent ? app.canOfferAnotherProfile : true
    }

    private func profileCard(_ profile: ChildProfile) -> some View {
        let isActive = profile.id == app.profiles.activeId
        let streak = app.streakDays(for: profile)
        return Button {
            _ = app.switchProfile(to: profile.id)
        } label: {
            VStack(spacing: Tokens.Space.s8) {
                AvatarArt(avatar: .of(profile.avatar), size: card.avatar)
                Text(verbatim: profile.displayName)
                    .typography(explorerLayout ? Tokens.Typography.titleS : Tokens.Typography.itemTitle)
                    .lineLimit(1)
                    .minimumScaleFactor(0.7)
                if card.showsDetail {
                    HStack(spacing: Tokens.Space.s6) {
                        Text("home.subtitle \(Text(WorldName.key(.init(rawValue: profile.ageGroup.rawValue)))) \(Grade.ukYear(for: profile.grade))")
                            .typography(Tokens.Typography.captionS)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .lineLimit(1)
                            .minimumScaleFactor(0.7)
                    }
                    if streak > 0 {
                        HStack(spacing: Tokens.Space.s4) {
                            PaperIconView(.flame, size: PaperMetrics.iconGlyphSize * 0.8, color: Tokens.Palette.doSon)
                            Text(verbatim: "\(streak)")
                                .typography(Tokens.Typography.number, fixedBox: true)
                        }
                        .accessibilityHidden(true)
                    }
                }
            }
            .foregroundStyle(Tokens.Role.textPrimary)
            .padding(Tokens.Space.s12)
            .frame(maxWidth: .infinity, minHeight: card.minHeight)
            .overlay(alignment: .topTrailing) {
                if isActive && app.pickerCanClose {
                    ChosenSeal().padding(Tokens.Space.s6)
                }
            }
        }
        .buttonStyle(PaperChoiceStyle(state: isActive && app.pickerCanClose ? .selected : .idle))
        .accessibilityLabel(Text("who.profile.a11y \(profile.displayName) \(profile.grade)"))
        .accessibilityValue(streak > 0 ? Text("home.streak_a11y \(streak)") : Text(verbatim: ""))
        .accessibilityAddTraits(isActive ? .isSelected : [])
        .accessibilityIdentifier("who.profile.\(profile.displayName)")
    }

    private var addTile: some View {
        Button {
            app.accountFlow = .addProfile
        } label: {
            VStack(spacing: Tokens.Space.s8) {
                ZStack {
                    Circle()
                        .fill(Tokens.Role.surfaceSunken)
                        .frame(width: card.avatar * 0.7, height: card.avatar * 0.7)
                    Text(verbatim: "+")
                        .typography(Tokens.Typography.titleXl, fixedBox: true)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                Text("who.add")
                    .typography(Tokens.Typography.itemTitle)
                if !isParent {
                    PaperTag(Text("who.add.needs_account"), style: .cut(fill: Tokens.Palette.vangHoe))
                } else {
                    HStack(spacing: Tokens.Space.s4) {
                        PaperIconView(.lock, size: PaperMetrics.iconGlyphSize * 0.7, color: Tokens.Role.textSecondary)
                        Text("parent.chip")
                            .typography(Tokens.Typography.captionS)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                }
            }
            .foregroundStyle(Tokens.Role.textPrimary)
            .padding(Tokens.Space.s12)
            .frame(maxWidth: .infinity, minHeight: card.minHeight)
        }
        .buttonStyle(PaperChoiceStyle(state: .idle))
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text("who.add.a11y"))
        .accessibilityAddTraits(.isButton)
        .accessibilityIdentifier("who.add")
    }

    @ViewBuilder private var footer: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s8) {
            if let limit, app.account != nil {
                HStack(spacing: Tokens.Space.s10) {
                    Text(verbatim: "\(profiles.count)/\(limit)")
                        .typography(Tokens.Typography.number, fixedBox: true)
                        .padding(.horizontal, Tokens.Space.s10)
                        .padding(.vertical, Tokens.Space.s4)
                        .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunkenS, cornerRadius: Tokens.Radius.tag)
                        .accessibilityLabel(Text("account.profiles.count \(profiles.count) \(limit)"))
                        .accessibilityIdentifier("who.count")
                    if isParent, profiles.count >= limit {
                        Text("account.profiles.full_n \(limit)")
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .accessibilityIdentifier("who.full")
                    } else if isParent {
                        Text("who.room_left \(limit - profiles.count)")
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                }
            }
            if app.account != nil {
                AccountLink(title: Text("parent.title"), identifier: "who.parent") { app.accountFlow = .parentCorner }
            }
        }
    }

    /// The title read aloud once per appearance (Explorer and Discoverer lines have clips; the
    /// Scientist line too). VoiceOver users hear the header instead.
    private func readTitle() { readTitle(force: false) }

    private func readTitle(force: Bool) {
        guard force || !voiceOver else { return }
        let keys = explorerLayout ? [titleKey, "who.hint.explorer"] : [titleKey]
        let line = AccountVoice.utterance(keys: keys, voice: app.profile?.voiceMode ?? .both)
        guard !line.isEmpty else { return }
        app.speech.play(line)
    }
}
