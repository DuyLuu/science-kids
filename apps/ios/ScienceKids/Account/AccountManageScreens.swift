import ContentModel
import DesignSystem
import Profiles
import SwiftUI
import Sync

// SK-183 screens (canvas Account-Delete, Account-Merge, Account-ProfileManage, Account-Gone).
// Every screen is a grown-up one, behind the parent gate; the safe button (đỏ son) is on top, what
// removes data (`DestructiveButton`) under it.

// MARK: - Account-Delete

/// "Xoá tài khoản này?" (parent) / "Xoá dữ liệu của bé?" (guest): what goes, then Giữ (on top) and
/// the button that removes. A parent goes on to a code (`onCodeSent`); a guest's data is deleted
/// here (`onDeleted`). Offline → the slip, nothing deleted, the button says Thử lại.
struct AccountDeleteScreen: View {
    enum Who: Hashable { case parent, guest }

    let app: AppModel
    let who: Who
    let onBack: () -> Void
    let onCodeSent: () -> Void
    let onDeleted: () -> Void

    @State private var busy = false
    @State private var offline = false
    @State private var failure: AccountError?
    @State private var summary: DeletionSummary?

    var body: some View {
        PaperFrame(scrolls: true) {
            if busy, who == .guest {
                AccountBusyView(title: "guest.delete.deleting", identifier: "guest.delete.deleting")
            } else {
                content
            }
        }
        .onAppear { summary = app.deletionSummary() }
    }

    private var content: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            AccountHeader(
                backLabel: "gate.cancel", onBack: onBack,
                title: Text(who == .parent ? "account.delete.title" : "guest.delete.title"),
                titleIdentifier: who == .parent ? "account.delete.title" : "guest.delete.title"
            )
            .reveal(order: 0)
            if offline {
                NoticeSlip(
                    text: Text(who == .parent ? "account.delete.offline" : "guest.delete.offline"),
                    identifier: "account.delete.offline",
                    announcement: String(localized: who == .parent ? "account.delete.offline" : "guest.delete.offline")
                )
            } else if let failure {
                NoticeSlip(text: Text(AccountMessage.key(for: failure)), identifier: "account.delete.failed")
            }
            explanation.reveal(order: 1)
            VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                TwoLayerButton(who == .parent ? "account.delete.keep" : "guest.delete.keep", action: onBack)
                    .accessibilityIdentifier("account.delete.keep")
                DestructiveButton(
                    title: offline ? "account.delete.offline.retry" : (who == .parent ? "account.delete.send" : "guest.delete.confirm"),
                    glyph: offline ? nil : .trash,
                    identifier: "account.delete.go",
                    action: go
                )
                .disabled(busy)
            }
            .reveal(order: 2)
        }
    }

    @ViewBuilder private var explanation: some View {
        let summary = summary ?? app.deletionSummary()
        switch who {
        case .parent:
            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                Text("account.delete.intro")
                    .typography(Tokens.Typography.body)
                    .fixedSize(horizontal: false, vertical: true)
                AccountCard {
                    Text("account.delete.list.title")
                        .typography(Tokens.Typography.itemTitle)
                        .accessibilityAddTraits(.isHeader)
                    bullet(Text("account.delete.item.profiles \(summary.names.joined(separator: ", "))"), id: "account.delete.item.profiles")
                    bullet(Text("account.delete.item.lessons"), id: "account.delete.item.lessons")
                    bullet(Text("account.delete.item.streak"), id: "account.delete.item.streak")
                    bullet(Text("account.delete.item.devices"), id: "account.delete.item.devices")
                    bullet(Text("account.delete.item.email"), id: "account.delete.item.email")
                }
                Text("account.delete.final")
                    .typography(Tokens.Typography.bodyStrong)
                    .fixedSize(horizontal: false, vertical: true)
                if summary.unsent > 0 {
                    NoticeSlip(text: Text("account.delete.unsent \(summary.unsent)"), identifier: "account.delete.unsent")
                }
            }
        case .guest:
            let name = summary.names.first ?? ""
            Text(summary.lessons > 0 ? "guest.delete.body \(name) \(summary.lessons)" : "guest.delete.body_empty \(name)")
                .typography(Tokens.Typography.body)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("guest.delete.body")
        }
    }

    private func bullet(_ text: Text, id: String) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: Tokens.Space.s8) {
            RoundedRectangle(cornerRadius: 1.5)
                .fill(Tokens.Palette.giDong)
                .frame(width: 8, height: 8)
                .accessibilityHidden(true)
            text
                .typography(Tokens.Typography.body)
                .fixedSize(horizontal: false, vertical: true)
        }
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier(id)
    }

    private func go() {
        guard !busy else { return }
        busy = true
        offline = false
        failure = nil
        Task {
            defer { busy = false }
            switch who {
            case .parent:
                guard let account = app.account else { return }
                do {
                    try await account.startDeletionCode()
                    onCodeSent()
                } catch {
                    let error = AccountError.from(error)
                    if error.meansAccountGone {
                        await app.handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded)
                    } else if error == .offline {
                        offline = true
                    } else {
                        failure = error
                    }
                }
            case .guest:
                switch await app.deleteAccount() {
                case .deleted: onDeleted()
                case .offline: offline = true
                case .needsCode: failure = .reauthRequired
                case .failed(let error): failure = error
                }
            }
        }
    }
}

// MARK: - Account-Merge

/// "Bố mẹ muốn làm gì với hồ sơ đang có trên máy này?" (B5): the guest's card, "Thêm thành hồ sơ
/// mới" while the account has room, one "Gộp vào hồ sơ X" card per profile of the account (with
/// its age group and what is lost), "Không giữ tiến độ trên máy này" at the foot (asks once more).
struct MergeScreen: View {
    let app: AppModel
    let onDone: (MergeMode?, String) -> Void

    enum Phase: Hashable {
        case choosing
        case merging
        case offline
        case expired
        case loadFailed
    }

    @State private var phase: Phase = .choosing
    @State private var full = false
    @State private var lastTry: (MergeMode, UUID?)?
    @State private var askDiscard = false
    @State private var failure: AccountError?

    var body: some View {
        PaperFrame(scrolls: true) {
            switch phase {
            case .merging:
                AccountBusyView(title: "merge.merging", identifier: "merge.merging")
            case .expired:
                expired
            default:
                if let choice = app.mergeChoice {
                    chooser(choice)
                } else {
                    loading
                }
            }
        }
        .sheet(isPresented: $askDiscard) {
            if let choice = app.mergeChoice {
                AccountDialogView(
                    dialog: .discardMerge(name: choice.guest.displayName, lessons: choice.lessons),
                    actions: AccountDialogActions(safe: { askDiscard = false }, proceed: {
                        askDiscard = false
                        run(.discard, nil)
                    })
                )
                .presentationDetents([.medium, .large])
                .presentationBackground(Tokens.Role.surfacePaper)
            }
        }
        .task {
            if app.mergeChoice == nil { await reload() }
        }
    }

    private var header: some View {
        HStack {
            Spacer()
            ParentChip()
        }
    }

    private func chooser(_ choice: MergeChoice) -> some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            header
            Text("merge.title")
                .typography(Tokens.Typography.title)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier("merge.title")
                .reveal(order: 0)
            AccountCard {
                // One line that carries the name ("Minh · 3 bài đã học trên máy này"): the name is
                // not written twice (tester SK-183 góp ý 2).
                HStack(spacing: Tokens.Space.s12) {
                    AvatarArt(avatar: .of(choice.guest.avatar), size: AccountMetrics.rowAvatar)
                    (choice.lessons > 0
                        ? Text("merge.guest.card \(choice.guest.displayName) \(choice.lessons)")
                        : Text("merge.guest.card_empty \(choice.guest.displayName)"))
                        .typography(Tokens.Typography.itemTitle)
                        .fixedSize(horizontal: false, vertical: true)
                    Spacer(minLength: 0)
                }
            }
            .accessibilityElement(children: .combine)
            .accessibilityIdentifier("merge.guest")
            .reveal(order: 1)
            if phase == .offline {
                NoticeSlip(text: Text("merge.offline.merge"), identifier: "merge.offline", announcement: String(localized: "merge.offline.merge"))
            } else if let failure {
                NoticeSlip(text: Text(AccountMessage.key(for: failure)), identifier: "merge.failed")
            }
            if !choice.canAddNew || full {
                NoticeSlip(text: Text("merge.full"), identifier: "merge.full")
            }
            VStack(alignment: .leading, spacing: Tokens.Space.s12) {
                if choice.canAddNew, !full {
                    VStack(alignment: .leading, spacing: Tokens.Space.s6) {
                        TwoLayerButton("merge.new") { run(.new, nil) }
                            .accessibilityIdentifier("merge.new")
                        Text("merge.new.note")
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
                ForEach(choice.accountProfiles, id: \.id) { profile in
                    intoCard(profile)
                }
                if phase == .offline, let lastTry {
                    TwoLayerButton("merge.offline.retry", icon: .retry) { run(lastTry.0, lastTry.1) }
                        .accessibilityIdentifier("merge.retry")
                }
                AccountLink(title: Text("merge.discard"), identifier: "merge.discard") { askDiscard = true }
            }
            .reveal(order: 2)
        }
    }

    private func intoCard(_ profile: ServerChildProfile) -> some View {
        Button { run(.into, profile.id) } label: {
            VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                Text("merge.into \(profile.displayName)")
                    .typography(Tokens.Typography.buttonS)
                    .foregroundStyle(Tokens.Role.textAccent)
                Text("merge.into.group \(Text(AgeGroupName.key(profile.ageGroup))) \(AgeGroupName.ages(profile.ageGroup))")
                    .typography(Tokens.Typography.captionS)
                    .foregroundStyle(Tokens.Role.textSecondary)
                Text("merge.into.warn")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textPrimary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .multilineTextAlignment(.leading)
            .padding(Tokens.Space.s16)
            .frame(maxWidth: .infinity, minHeight: AccountMetrics.parentTarget, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
            .contentShape(RoundedRectangle(cornerRadius: Tokens.Radius.tag))
        }
        .buttonStyle(.paperPress)
        .accessibilityIdentifier("merge.into.\(profile.displayName)")
    }

    private var loading: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            header
            if phase == .loadFailed {
                NoticeSlip(text: Text("merge.offline.merge"), identifier: "merge.offline")
                TwoLayerButton("merge.offline.retry", icon: .retry) { Task { await reload() } }
                    .accessibilityIdentifier("merge.retry")
            } else {
                HStack(spacing: Tokens.Space.s10) {
                    ProgressView().tint(Tokens.Role.textSecondary)
                    Text("auth.loading_profiles")
                        .typography(Tokens.Typography.bodyStrong)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                .accessibilityElement(children: .combine)
            }
        }
    }

    private var expired: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            header
            Text("merge.expired.title")
                .typography(Tokens.Typography.title)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier("merge.expired.title")
                .reveal(order: 0)
            Text("merge.expired.body")
                .typography(Tokens.Typography.body)
                .fixedSize(horizontal: false, vertical: true)
                .reveal(order: 1)
            TwoLayerButton("merge.expired.button", icon: .arrowForward) { onDone(nil, "") }
                .accessibilityIdentifier("merge.expired.button")
                .reveal(order: 2)
        }
    }

    private func reload() async {
        phase = .choosing
        do {
            try await app.loadMergeChoice()
        } catch {
            let error = AccountError.from(error)
            if error == .ticketInvalid {
                phase = .expired
            } else {
                phase = .loadFailed
            }
        }
    }

    private func run(_ mode: MergeMode, _ target: UUID?) {
        guard phase != .merging else { return }
        lastTry = (mode, target)
        failure = nil
        phase = .merging
        Task {
            switch await app.merge(mode, into: target) {
            case .merged(let mode, let name):
                onDone(mode, name)
            case .full:
                full = true
                phase = .choosing
            case .expired:
                phase = .expired
            case .offline:
                phase = .offline
            case .failed(let error):
                failure = error
                phase = .choosing
            }
        }
    }
}

// MARK: - Account-ProfileManage

/// "Quản lý hồ sơ X": the profile, "Ẩn hồ sơ này" (asks once) and its note; the last active
/// profile warns that a new one must be made after.
struct ProfileManageScreen: View {
    let app: AppModel
    let profile: ChildProfile
    let onBack: () -> Void
    /// Hidden: back to Góc phụ huynh with "Đã ẩn hồ sơ X".
    let onArchived: (String) -> Void

    @State private var ask = false
    @State private var busy = false
    @State private var notice: LocalizedStringKey?

    private var isLast: Bool { app.profiles.count <= 1 }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s16) {
                AccountHeader(backLabel: "gate.cancel", onBack: onBack, title: Text("profile.manage.title \(profile.displayName)"), titleIdentifier: "profile.manage.title")
                    .reveal(order: 0)
                AccountCard {
                    AccountProfileRow(
                        name: profile.displayName, avatar: profile.avatar,
                        detail: Text("home.subtitle \(Text(WorldName.key(.init(rawValue: profile.ageGroup.rawValue)))) \(Grade.ukYear(for: profile.grade))")
                    ) { EmptyView() }
                }
                .reveal(order: 1)
                if isLast {
                    NoticeSlip(text: Text("profile.archive.last_warn"), identifier: "profile.archive.last_warn")
                }
                if let notice {
                    NoticeSlip(text: Text(notice), identifier: "profile.archive.notice", announcement: nil)
                }
                VStack(alignment: .leading, spacing: Tokens.Space.s6) {
                    DestructiveButton(title: "profile.archive.button", glyph: .archive, identifier: "profile.archive.button") { ask = true }
                        .disabled(busy)
                    Text("profile.archive.note")
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .fixedSize(horizontal: false, vertical: true)
                }
                .reveal(order: 2)
            }
        }
        .sheet(isPresented: $ask) {
            AccountDialogView(
                dialog: .archive(name: profile.displayName, last: isLast),
                actions: AccountDialogActions(safe: { ask = false }, proceed: {
                    ask = false
                    hide()
                })
            )
            .presentationDetents([.medium, .large])
            .presentationBackground(Tokens.Role.surfacePaper)
        }
    }

    private func hide() {
        busy = true
        notice = nil
        Task {
            defer { busy = false }
            switch await app.archiveProfile(profile.id) {
            case .done: onArchived(profile.displayName)
            case .offline: notice = "profile.archive.offline"
            case .limit, .failed: notice = "profile.archive.failed"
            }
        }
    }
}

/// "Hồ sơ đã ẩn": each hidden profile with "Đưa về lại" (locked, with the reason, when the account
/// is full) and "Xoá hẳn" (gate, then two asks: `onDelete`).
struct HiddenProfilesScreen: View {
    let app: AppModel
    let onBack: () -> Void
    /// What the flow says after "Xoá hẳn" (deleting, done, offline).
    var flowNotice: LocalizedStringKey? = nil
    let onDelete: (ServerChildProfile) -> Void

    @State private var busy: UUID?
    @State private var notice: LocalizedStringKey?
    @State private var blocked = false

    private var hasRoom: Bool { app.profiles.count < (app.profileLimit ?? Int.max) }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s16) {
                AccountHeader(backLabel: "gate.cancel", onBack: onBack, title: Text("profile.hidden.title"), titleIdentifier: "profile.hidden.title")
                    .reveal(order: 0)
                Text("profile.hidden.note")
                    .typography(Tokens.Typography.body)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .reveal(order: 1)
                if let shown = notice ?? flowNotice {
                    NoticeSlip(text: Text(shown), identifier: "profile.hidden.notice")
                }
                ForEach(app.archivedProfiles, id: \.id) { profile in
                    row(profile)
                }
                .reveal(order: 2)
            }
        }
        .sheet(isPresented: $blocked) {
            AccountDialogView(dialog: .restoreBlocked, actions: AccountDialogActions(safe: { blocked = false }, proceed: { blocked = false }))
                .presentationDetents([.medium])
                .presentationBackground(Tokens.Role.surfacePaper)
        }
        .task { await app.refreshArchived() }
        .onChange(of: app.archivedProfiles.isEmpty) { _, empty in
            if empty { onBack() }
        }
    }

    private func row(_ profile: ServerChildProfile) -> some View {
        AccountCard {
            AccountProfileRow(
                name: profile.displayName, avatar: profile.avatar,
                detail: Text(AgeGroupName.key(profile.ageGroup))
            ) { EmptyView() }
            TwoLayerButton("profile.restore.button", role: .secondary) { restore(profile) }
                .disabled(!hasRoom || busy != nil)
                .accessibilityIdentifier("profile.restore.\(profile.displayName)")
            if !hasRoom {
                Text("profile.restore.blocked")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
                    .accessibilityIdentifier("profile.restore.blocked")
            }
            DestructiveButton(title: "profile.delete.button", identifier: "profile.delete.\(profile.displayName)") { onDelete(profile) }
                .disabled(busy != nil)
        }
    }

    private func restore(_ profile: ServerChildProfile) {
        busy = profile.id
        notice = nil
        Task {
            defer { busy = nil }
            switch await app.restoreProfile(profile.id) {
            case .done: notice = "profile.restore.done \(profile.displayName)"
            case .limit: blocked = true
            case .offline: notice = "account.error.offline"
            case .failed: notice = "profile.restore.failed"
            }
        }
    }
}

// MARK: - Account-Gone

/// The slip at the top of Welcome after the account left the device (canvas Account-Gone):
/// folded paper, the words of its kind, "Đã hiểu" closes it.
struct WelcomeNoticeSlip: View {
    let notice: WelcomeNotice
    let onDismiss: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s4) {
            switch notice {
            case .accountGone:
                Text("account.gone.title").typography(Tokens.Typography.bodyStrong)
                Text("account.gone.body").typography(Tokens.Typography.body)
                Text("account.gone.next").typography(Tokens.Typography.body)
            case .sessionEnded:
                Text("account.ended.title").typography(Tokens.Typography.bodyStrong)
                Text("account.ended.body").typography(Tokens.Typography.body)
            case .accountDeleted:
                Text("account.delete.done").typography(Tokens.Typography.bodyStrong)
            case .guestDeleted:
                Text("guest.delete.done").typography(Tokens.Typography.bodyStrong)
            }
            Button(action: onDismiss) {
                Text("account.gone.button")
                    .typography(Tokens.Typography.bodyStrong)
                    .foregroundStyle(Tokens.Role.textPrimary)
                    .padding(.horizontal, Tokens.Space.s16)
                    .frame(minHeight: 44)
                    .background(Tokens.Role.surfaceInactive, in: RoundedRectangle(cornerRadius: Tokens.Radius.tag))
            }
            .buttonStyle(.paperPress)
            .padding(.top, Tokens.Space.s8)
            .accessibilityIdentifier("welcome.notice.ok")
        }
        .foregroundStyle(Tokens.Role.textPrimary)
        .fixedSize(horizontal: false, vertical: true)
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(EdgeInsets(top: Tokens.Space.s14, leading: Tokens.Space.s16, bottom: Tokens.Space.s14, trailing: Tokens.Space.s24 + Tokens.Space.s12))
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: FoldedCornerShape(fold: Tokens.Space.s20))
        .accessibilityElement(children: .contain)
        .accessibilityIdentifier("welcome.notice")
        .motion(Tokens.Motion.Preset.rise)
    }
}
