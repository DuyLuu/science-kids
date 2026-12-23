import DesignSystem
import Profiles
import SwiftUI

/// Màn 2 · Hồ sơ của bé (canvas `Discoverer-Profile`): nickname, avatar, grade, and the voice
/// block added on 28/10 (not on the canvas yet; built like the grade chips, SK-011 default).
struct ProfileSetupScreen: View {
    @Bindable var model: OnboardingModel
    let onBack: () -> Void
    let onCreate: (ChildProfile) throws -> Void
    /// SK-182: the same screen adds a second profile (`AddProfileScreen`): its own title and
    /// button, no step squares, avatars already used dimmed, a busy button and the server's answer.
    var variant = Variant.onboarding

    struct Variant {
        var title: LocalizedStringKey = "profile.title"
        var caption: LocalizedStringKey? = "profile.setup_step"
        var start: LocalizedStringKey = "profile.start"
        var showsSteps = true
        /// Avatar ids other profiles of the device use (Q4: dimmed, "Đã dùng", not tappable).
        var takenAvatars: Set<String> = []
        var isBusy = false
        var notice: Text?
        var noticeIdentifier = "account.add.error"

        static var onboarding: Variant { Variant() }
    }

    @Environment(\.layoutMetrics) private var metrics
    @Environment(\.ageGroup) private var ageGroup
    @FocusState private var nameFocused: Bool
    @State private var saveFailed = false

    var body: some View {
        Group {
            if let zones = metrics.ipadZones {
                ipadBody(zones)
            } else {
                phoneBody
            }
        }
        .scrollDismissesKeyboard(.interactively)
        .safeAreaInset(edge: .bottom, spacing: 0) {
            startBar
                .reveal(order: 6)
        }
    }

    private var phoneBody: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: ScreenMetrics.profileGap) {
                header.reveal(order: 0)
                nameField.reveal(order: 1)
                avatars.reveal(order: 2)
                grades.reveal(order: 3)
                voices.reveal(order: 4)
                privacyNote.reveal(order: 5)
            }
        }
    }

    private var header: some View {
        ScreenHeader(
            back: .init(label: Text("profile.back"), action: onBack),
            title: Text(variant.title),
            caption: variant.caption.map { Text($0) }
        ) {
            if variant.showsSteps {
                ProgressSquares(count: 2, current: 1, accessibilityLabel: Text("profile.step_a11y"))
            } else {
                ParentChip()
            }
        }
    }

    /// SK-112 A (canvas `iPad-Onboarding-*`, state "Hồ sơ của bé"; a grown-up's screen, designer
    /// quyết định 10: lines at most 640). Landscape: the header across, then the words column 400
    /// (mascot 150, the privacy note) | the form at most 620, gap 56. Portrait: one column 640 in
    /// the middle of the screen. The start button is 360 at the bottom right of the form.
    private func ipadBody(_ zones: LayoutMetrics.IPadZones) -> some View {
        ScrollView(.vertical) {
            Group {
                if zones == .landscape {
                    VStack(alignment: .leading, spacing: Tokens.Layout.Ipad.headerGap) {
                        header.reveal(order: 0)
                        HStack(alignment: .top, spacing: ScreenMetrics.ipadProfileGap) {
                            VStack(alignment: .leading, spacing: Tokens.Space.s18) {
                                mascot(ScreenMetrics.ipadProfileMascot)
                                privacyNote
                            }
                            .frame(width: ScreenMetrics.ipadProfileLead, alignment: .leading)
                            .accessibilityElement(children: .contain)
                            .accessibilityIdentifier("ipad.zone.lead")
                            .reveal(order: 1)
                            form
                                .frame(maxWidth: ScreenMetrics.ipadProfileFormMax, alignment: .leading)
                                .accessibilityElement(children: .contain)
                                .accessibilityIdentifier("ipad.zone.content")
                        }
                    }
                } else {
                    VStack(alignment: .leading, spacing: Tokens.Space.s24) {
                        header.reveal(order: 0)
                        HStack(alignment: .center, spacing: Tokens.Space.s18) {
                            mascot(ScreenMetrics.ipadProfileMascot * 0.73)
                            privacyNote
                        }
                        .accessibilityElement(children: .contain)
                        .accessibilityIdentifier("ipad.zone.lead")
                        .reveal(order: 1)
                        form
                            .accessibilityElement(children: .contain)
                            .accessibilityIdentifier("ipad.zone.content")
                    }
                    .frame(maxWidth: Tokens.Layout.Ipad.readingMaxWidth)
                    .frame(maxWidth: .infinity)
                }
            }
            .padding(EdgeInsets(top: Tokens.Layout.Ipad.marginTop, leading: Tokens.Layout.Ipad.marginX, bottom: Tokens.Space.s16, trailing: Tokens.Layout.Ipad.marginX))
        }
        .scrollIndicators(.hidden)
        .foregroundStyle(Tokens.Role.textPrimary)
        .background(Tokens.Role.bgScreen.ignoresSafeArea())
    }

    private var form: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s24) {
            nameField.reveal(order: 2)
            avatars.reveal(order: 3)
            grades.reveal(order: 4)
            voices.reveal(order: 5)
        }
    }

    private func mascot(_ size: CGFloat) -> some View {
        Image("ArtMascot")
            .resizable()
            .scaledToFit()
            .frame(width: size, height: size)
            .paperDropShadow(Tokens.Shadow.dropTag)
            .accessibilityHidden(true)
    }

    /// The save error and "Bắt đầu hành trình": across the phone frame; on iPad 360 wide at the
    /// right of the form (landscape: the screen's right margin; portrait: the 640 column).
    @ViewBuilder private var startBar: some View {
        if let zones = metrics.ipadZones {
            startStack(isPad: true)
                .padding(.horizontal, Tokens.Layout.Ipad.marginX)
                .padding(.top, Tokens.Space.s8)
                .padding(.bottom, Tokens.Layout.Ipad.marginBottom)
                .frame(maxWidth: zones == .portrait ? Tokens.Layout.Ipad.readingMaxWidth + 2 * Tokens.Layout.Ipad.marginX : .infinity)
                .frame(maxWidth: .infinity)
                .background(Tokens.Role.bgScreen)
        } else {
            startStack(isPad: false)
                .padding(.horizontal, metrics.contentInsets.leading)
                .padding(.vertical, Tokens.Space.s8)
                .background(Tokens.Role.bgScreen)
                .alignedToPaperFrame()
        }
    }

    private func startStack(isPad: Bool) -> some View {
        VStack(alignment: isPad ? .trailing : .leading, spacing: Tokens.Space.s8) {
            if saveFailed {
                Text("profile.save_failed")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textAccent)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
            if let notice = variant.notice {
                NoticeSlip(text: notice, identifier: variant.noticeIdentifier)
            }
            TwoLayerButton(variant.start, icon: .arrowForward, action: create)
                .disabled(!model.canCreate || variant.isBusy)
                .accessibilityIdentifier("profile.start")
                .frame(maxWidth: isPad ? Tokens.Layout.Ipad.primaryButtonWidth : .infinity)
        }
        .frame(maxWidth: .infinity, alignment: isPad ? .trailing : .leading)
    }

    private func create() {
        nameFocused = false
        do {
            try onCreate(try model.makeProfile())
        } catch {
            saveFailed = true
        }
    }

    // MARK: Name

    private var nameField: some View {
        VStack(alignment: .leading, spacing: ScreenMetrics.fieldLabelGap) {
            // Canvas label: Phudu 18/700, the same values as the `number` role.
            Text("profile.name.label")
                .typography(Tokens.Typography.number)
                .accessibilityHidden(true) // the field carries the same label
            TextField(
                text: $model.name,
                prompt: Text("profile.name.prompt").foregroundStyle(Tokens.Role.textSecondary)
            ) {
                Text("profile.name.label")
            }
            .typography(Tokens.Typography.sentence)
            .foregroundStyle(Tokens.Role.textPrimary)
            .textInputAutocapitalization(.words)
            .autocorrectionDisabled()
            .submitLabel(.done)
            .focused($nameFocused)
            .padding(.horizontal, ScreenMetrics.fieldPaddingX)
            .frame(minHeight: ageGroup.touchTarget)
            .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunken, cornerRadius: ageGroup.radius)
            .onChange(of: model.name) { _, typed in
                let limited = ChildProfile.limitedNameInput(typed)
                if limited != typed { model.name = limited }
            }
            .accessibilityIdentifier("profile.name")
        }
    }

    // MARK: Avatar

    private var avatars: some View {
        VStack(alignment: .leading, spacing: ScreenMetrics.sectionLabelGap) {
            sectionTitle("profile.avatar.label")
            LazyVGrid(
                // SK-112 A: every avatar on one row on iPad.
                columns: Array(repeating: GridItem(.flexible(), spacing: ScreenMetrics.avatarGap), count: metrics.ipadZones == nil ? 3 : AvatarChoice.allCases.count),
                spacing: ScreenMetrics.avatarGap
            ) {
                ForEach(AvatarChoice.allCases) { avatar in
                    let isSelected = model.avatar == avatar
                    let isTaken = variant.takenAvatars.contains(avatar.rawValue)
                    Button {
                        nameFocused = false
                        model.avatar = avatar
                    } label: {
                        VStack(spacing: Tokens.Space.s2) {
                            AvatarArt(avatar: avatar, size: ScreenMetrics.avatarArt)
                            Text(isTaken ? LocalizedStringKey("account.add.avatar_taken") : avatar.name)
                                .typography(Tokens.Typography.caption, fixedBox: true)
                                .lineLimit(1)
                                .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                        }
                        .frame(maxWidth: .infinity, minHeight: ScreenMetrics.avatarCellHeight)
                        .opacity(isTaken ? 0.38 : 1)
                    }
                    .buttonStyle(PaperChoiceStyle(state: isSelected ? .selected : .idle))
                    .disabled(isTaken)
                    .accessibilityLabel(isTaken ? Text(avatar.name) + Text(verbatim: ". ") + Text("account.add.avatar_taken") : Text(avatar.name))
                    .accessibilityIdentifier("profile.avatar.\(avatar.rawValue)")
                    .overlay(alignment: .topTrailing) {
                        if isSelected { ChosenSeal() }
                    }
                }
            }
            .padding(.trailing, metrics.gridTrailingInset)
            .padding(.bottom, metrics.gridTrailingInset)
        }
    }

    // MARK: Grade and world

    private var grades: some View {
        VStack(alignment: .leading, spacing: ScreenMetrics.sectionLabelGap) {
            sectionTitle("profile.grade.label")
            HStack(spacing: ScreenMetrics.chipGap) {
                ForEach(Array(Grade.range), id: \.self) { grade in
                    Button {
                        nameFocused = false
                        model.grade = grade
                    } label: {
                        Text("profile.grade \(grade)")
                            .typography(Tokens.Typography.number, fixedBox: true)
                            .lineLimit(1)
                            .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                    }
                    .buttonStyle(PaperChipStyle(isSelected: model.grade == grade))
                    .accessibilityIdentifier("profile.grade.\(grade)")
                }
            }
            if let group = model.ageGroup {
                WorldCard(group: group, hasLessons: model.worldsWithLessons.contains(group.rawValue))
                    .id(group)
                    .motion(Tokens.Motion.Preset.pop)
            }
        }
    }

    // MARK: Voice

    private var voices: some View {
        VStack(alignment: .leading, spacing: ScreenMetrics.sectionLabelGap) {
            sectionTitle("profile.voice.label")
            HStack(spacing: ScreenMetrics.chipGap) {
                ForEach(VoiceMode.allCases, id: \.self) { voice in
                    Button {
                        nameFocused = false
                        model.chooseVoice(voice)
                    } label: {
                        Text(voiceTitle(voice))
                            .typography(Tokens.Typography.label, fixedBox: true)
                            .lineLimit(2)
                            .minimumScaleFactor(PaperMetrics.labelMinimumScale)
                    }
                    .buttonStyle(PaperChipStyle(isSelected: model.voiceMode == voice))
                    .accessibilityIdentifier("profile.voice.\(voice.rawValue)")
                }
            }
            Text(Self.voiceHint(for: model.languageMode))
                .typography(Tokens.Typography.caption)
                .foregroundStyle(Tokens.Role.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("profile.voice.hint")
        }
    }

    /// What "Cả hai" sounds like: Song ngữ reads the English and keeps Vietnamese on the VI button
    /// (`AppModel.applyVoiceSplit`); the other modes play both voices one after the other.
    static func voiceHint(for mode: LanguageMode) -> LocalizedStringKey {
        mode == .bilingual ? "profile.voice.hint" : "profile.voice.hint.joined"
    }

    private func voiceTitle(_ voice: VoiceMode) -> LocalizedStringKey {
        switch voice {
        case .en: "profile.voice.en"
        case .vi: "profile.voice.vi"
        case .both: "profile.voice.both"
        }
    }

    // MARK: Privacy

    private var privacyNote: some View {
        HStack(alignment: .top, spacing: Tokens.Space.s8) {
            PaperIconView(.shield, size: ScreenMetrics.privacyIcon, color: Tokens.Role.textSecondary)
            Text("profile.privacy")
                .typography(Tokens.Typography.caption)
                .foregroundStyle(Tokens.Role.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    private func sectionTitle(_ key: LocalizedStringKey) -> some View {
        Text(key)
            .typography(Tokens.Typography.number)
            .accessibilityAddTraits(.isHeader)
    }
}

/// The learning world of the chosen grade (canvas: tag + ages + "Thế giới học của bé"). A world
/// without content says the child tries Discoverer (B18 #14); once the world has a written
/// lesson (SK-040: Explorer #1) the note goes.
private struct WorldCard: View {
    let group: AgeGroup
    let hasLessons: Bool
    @Environment(\.ageGroup) private var ageGroup

    var body: some View {
        HStack(spacing: Tokens.Space.s12) {
            PaperTag(Text(name), style: .cut(fill: color))
            VStack(alignment: .leading, spacing: 1) {
                Text(ages)
                    .typography(Tokens.Typography.bodyStrong)
                Text("profile.world.caption")
                    .typography(Tokens.Typography.captionS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                if group.rawValue != AppFeatures.trialWorld.rawValue, !hasLessons {
                    Text("profile.world.trial")
                        .typography(Tokens.Typography.captionS)
                        .foregroundStyle(Tokens.Role.textAccent)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(ScreenMetrics.worldPadding)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper3, cornerRadius: ageGroup.radius)
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("profile.world")
    }

    private var name: LocalizedStringKey {
        switch group {
        case .explorer: "world.explorer"
        case .discoverer: "world.discoverer"
        case .scientist: "world.scientist"
        }
    }

    private var ages: LocalizedStringKey {
        switch group {
        case .explorer: "profile.world.explorer"
        case .discoverer: "profile.world.discoverer"
        case .scientist: "profile.world.scientist"
        }
    }

    private var color: Color {
        (Tokens.AgeGroup(rawValue: group.rawValue) ?? .discoverer).color
    }
}
