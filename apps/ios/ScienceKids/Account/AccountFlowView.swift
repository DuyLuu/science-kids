import DesignSystem
import Profiles
import SwiftUI
import Sync

/// A grown-up flow (SK-182, SK-183), full screen over the root: the parent gate first, then the steps.
///
/// - `signUp`: email (`linkEmail`) → code → "Đã đăng nhập xong".
/// - `signIn`: email (`signIn`) → code (`AppModel.confirmSignIn`) → with a guest profile on the
///   device, "Bố mẹ muốn làm gì với hồ sơ…" (merge, B5) → done; without one, the account's
///   profiles come down → done. Two profiles → "Ai đang học?" behind.
/// - `addProfile`: a parent → "Thêm hồ sơ"; a guest → "cần tài khoản" → sign-up → then Thêm hồ sơ (A2, A6).
/// - `parentCorner`: Góc phụ huynh: SK-185 Báo cáo (the default tab: invitation or profiles →
///   one child's report) and Tài khoản (account, profiles, sign-out, SK-183 deleting, hiding).
/// - `merge`: the merge choice again at launch (M10), no gate (passed before the code).
struct AccountFlowView: View {
    let app: AppModel
    let entry: AccountEntry
    let onClose: () -> Void

    enum Step: Hashable {
        case email(CodePurpose)
        case code(CodePurpose)
        case done(CodePurpose)
        case needAccount
        case addProfile
        case parentCorner
        /// SK-183: the gate again before what deletes (D6, D8, H6).
        case gate(GatePurpose)
        case deleteAccount
        case deleteGuest
        case deleteCode
        case merge
        case mergeDone(MergeMode, String)
        case manageProfile(UUID)
        case hiddenProfiles
        /// SK-185: one child's report (iPhone; iPad shows it beside the list).
        case report(UUID)
    }

    enum GatePurpose: Hashable {
        case deleteAccount
        case deleteGuest
        case deleteProfile(UUID, String)

        var line: LocalizedStringKey {
            switch self {
            case .deleteAccount: "gate.purpose.delete_account"
            case .deleteGuest: "gate.purpose.delete_guest"
            case .deleteProfile: "gate.purpose.delete_profile"
            }
        }
    }

    @State private var passed = false
    @State private var root: Step = .parentCorner
    @State private var path: [Step] = []
    @State private var dialog: AccountDialog?
    @State private var signingOut = false
    @State private var cornerNotice: LocalizedStringKey?
    @State private var hiddenNotice: LocalizedStringKey?
    /// The hidden profile "Xoá hẳn" is about (between the two asks).
    @State private var deleting: ServerChildProfile?
    /// SK-185: Góc phụ huynh opens on Báo cáo (decision 18) and keeps the tab while steps come
    /// and go.
    @State private var cornerTab: ParentCornerTab = .report

    private var voice: VoiceMode { app.profile?.voiceMode ?? .both }

    var body: some View {
        Group {
            if passed {
                NavigationStack(path: $path) {
                    screen(root)
                        .toolbar(.hidden, for: .navigationBar)
                        .navigationDestination(for: Step.self) { step in
                            screen(step).toolbar(.hidden, for: .navigationBar)
                        }
                }
            } else {
                ParentGateScreen(purpose: entry.purpose, voice: voice, speech: app.speech, onPass: start, onCancel: onClose)
            }
        }
        .sheet(item: $dialog) { shown in
            AccountDialogView(dialog: shown, actions: actions(for: shown))
                .presentationDetents([.medium, .large])
                .presentationBackground(Tokens.Role.surfacePaper)
        }
        .onAppear {
            if entry == .merge { start() }
        }
    }

    // MARK: Steps

    private func start() {
        switch entry {
        case .signUp: root = .email(.linkEmail)
        case .signIn: root = .email(.signIn)
        case .addProfile: root = app.account?.isParent == true ? .addProfile : .needAccount
        case .parentCorner: root = .parentCorner
        case .merge: root = .merge
        }
        passed = true
    }

    @ViewBuilder private func screen(_ step: Step) -> some View {
        switch step {
        case .email(let purpose):
            AccountEmailScreen(
                app: app, purpose: purpose, onBack: back, onCodeSent: { path.append(.code(purpose)) },
                onSwitch: { switchTo($0) },
                onLater: purpose == .linkEmail ? onClose : nil
            )
        case .code(let purpose):
            codeScreen(purpose)
        case .done(let purpose):
            AccountDoneScreen(purpose: purpose) { finish(after: purpose) }
        case .needAccount:
            NeedAccountScreen(onBack: back, onSignUp: { path.append(.email(.linkEmail)) })
        case .addProfile:
            AddProfileScreen(app: app, onBack: back, onDone: onClose)
        case .parentCorner:
            ParentCornerScreen(
                app: app, onClose: onClose,
                onSignUp: { path.append(.email(.linkEmail)) },
                onSignIn: { path.append(.email(.signIn)) },
                onAddProfile: { path.append(.addProfile) },
                onSignOut: { dialog = .signOut },
                onManage: { path.append(.manageProfile($0)) },
                onHidden: { path.append(.hiddenProfiles) },
                onDeleteAccount: { path.append(.gate(.deleteAccount)) },
                onDeleteGuest: { path.append(.gate(.deleteGuest)) },
                signingOut: signingOut,
                notice: cornerNotice.map { Text($0) },
                tab: $cornerTab,
                onOpenReport: { path.append(.report($0)) }
            )
        case .gate(let purpose):
            ParentGateScreen(purpose: purpose.line, voice: voice, speech: app.speech, onPass: { passedGate(purpose) }, onCancel: back)
        case .deleteAccount:
            AccountDeleteScreen(app: app, who: .parent, onBack: back, onCodeSent: { path.append(.deleteCode) }, onDeleted: onClose)
        case .deleteGuest:
            AccountDeleteScreen(app: app, who: .guest, onBack: back, onCodeSent: {}, onDeleted: onClose)
        case .deleteCode:
            AccountCodeScreen(app: app, onBack: back, onVerified: deleteVerified, onKeep: keepAccount)
        case .merge:
            MergeScreen(app: app) { mode, name in
                if let mode {
                    path = [.mergeDone(mode, name)]
                } else {
                    onClose()
                }
            }
        case .mergeDone(let mode, let name):
            AccountDoneScreen(purpose: .signIn, note: mergeNote(mode, name), onContinue: onClose)
        case .manageProfile(let id):
            if let profile = app.profiles.profile(id: id) {
                ProfileManageScreen(app: app, profile: profile, onBack: back) { name in
                    cornerNotice = "profile.archive.done \(name)"
                    path = []
                }
            }
        case .report(let id):
            if let profile = app.profiles.profile(id: id) {
                ParentReportScreen(app: app, profile: profile, onBack: back)
            }
        case .hiddenProfiles:
            HiddenProfilesScreen(app: app, onBack: back, flowNotice: hiddenNotice) { profile in
                hiddenNotice = nil
                path.append(.gate(.deleteProfile(profile.id, profile.displayName)))
            }
        }
    }

    /// The code step: the sign-in goes through `AppModel.confirmSignIn` (merge, B5).
    @ViewBuilder private func codeScreen(_ purpose: CodePurpose) -> some View {
        if purpose == .signIn {
            let merging = app.guestForMerge != nil
            AccountCodeScreen(
                app: app, onBack: back, onVerified: verified,
                submit: { code in try await signedIn(code) },
                busyNote: merging ? "merge.sending" : nil,
                offlineNote: merging ? "merge.offline.send" : nil
            )
        } else {
            AccountCodeScreen(app: app, onBack: back, onVerified: verified)
        }
    }

    private func mergeNote(_ mode: MergeMode, _ name: String) -> Text {
        switch mode {
        case .new: Text("merge.done.new \(name)")
        case .into: Text("merge.done.into \(name)")
        case .discard: Text("merge.done.discard")
        }
    }

    /// Back one step; from the first step, out of the flow.
    private func back() {
        if path.isEmpty { onClose() } else { path.removeLast() }
    }

    /// "Đã có tài khoản" → sign in; "chưa có tài khoản" → sign up (only with a profile to sign up:
    /// on Welcome there is none yet, so the flow closes and onboarding makes it first).
    private func switchTo(_ purpose: CodePurpose) {
        app.account?.cancelCode()
        switch purpose {
        case .signIn:
            replaceTop(with: .email(.signIn))
        case .linkEmail:
            if app.profile == nil { onClose() } else { replaceTop(with: .email(.linkEmail)) }
        case .deleteAccount:
            break
        }
    }

    private func replaceTop(with step: Step) {
        if path.isEmpty { root = step } else { path[path.count - 1] = step }
    }

    /// The code was right (sign-up; the sign-in goes through `signedIn`).
    private func verified(_ purpose: CodePurpose) async throws(AccountError) {
        switch purpose {
        case .linkEmail:
            await app.refreshProfileLimit()
        case .signIn:
            try await app.finishSignIn()
        case .deleteAccount:
            try await deleteVerified(purpose)
            return
        }
        path.append(.done(purpose))
    }

    /// "Xác nhận" on the sign-in code (B5): straight in, or the merge choice.
    private func signedIn(_ code: String) async throws(AccountError) {
        switch try await app.confirmSignIn(code: code) {
        case .done:
            path.append(.done(.signIn))
        case .merge:
            path = []
            root = .merge
        }
    }

    /// The deletion code was right: delete (B2). `reauth_required` → the code screen says a new
    /// code is needed ("Gửi mã mới" at once).
    private func deleteVerified(_ purpose: CodePurpose) async throws(AccountError) {
        switch await app.deleteAccount() {
        case .deleted: onClose()
        case .needsCode: throw .reauthRequired
        case .offline: throw .offline
        case .failed(let error): throw error
        }
    }

    /// "Giữ tài khoản" on the deletion code: back to Góc phụ huynh, nothing deleted.
    private func keepAccount() {
        app.account?.cancelCode()
        path = []
    }

    private func passedGate(_ purpose: GatePurpose) {
        switch purpose {
        case .deleteAccount: replaceTop(with: .deleteAccount)
        case .deleteGuest: replaceTop(with: .deleteGuest)
        case .deleteProfile(let id, let name):
            path.removeLast()
            deleting = app.archivedProfiles.first { $0.id == id }
            dialog = .deleteProfile1(name: name)
        }
    }

    private func finish(after purpose: CodePurpose) {
        if entry == .addProfile, purpose == .linkEmail, app.account?.isParent == true {
            // A6: signed up on the way to a second profile: go on to it.
            path = []
            root = .addProfile
        } else if entry == .parentCorner, purpose == .linkEmail {
            path = []
            root = .parentCorner
        } else {
            onClose()
        }
    }

    // MARK: Dialogs

    private func actions(for shown: AccountDialog) -> AccountDialogActions {
        switch shown {
        case .signOut:
            AccountDialogActions(safe: { dialog = nil }, proceed: { dialog = nil; signOut(force: false) })
        case .unsent:
            AccountDialogActions(safe: { dialog = nil }, proceed: { dialog = nil; signOut(force: true) })
        case .deleteProfile1(let name):
            AccountDialogActions(safe: { dialog = nil; deleting = nil }, proceed: { dialog = .deleteProfile2(name: name) })
        case .deleteProfile2:
            AccountDialogActions(safe: { dialog = nil; deleting = nil }, proceed: { dialog = nil; deleteProfile() })
        case .archive, .restoreBlocked, .discardMerge:
            // Shown by their own screens.
            AccountDialogActions(safe: { dialog = nil }, proceed: { dialog = nil })
        }
    }

    /// "Xoá hẳn" after the two asks (H6).
    private func deleteProfile() {
        guard let profile = deleting else { return }
        deleting = nil
        hiddenNotice = "profile.delete.deleting"
        Task {
            switch await app.deleteProfile(profile.id) {
            case .done:
                hiddenNotice = "profile.delete.done \(profile.displayName)"
                cornerNotice = "profile.delete.done \(profile.displayName)"
            case .offline: hiddenNotice = "profile.delete.offline"
            case .limit, .failed: hiddenNotice = "profile.delete.failed"
            }
        }
    }

    // MARK: Sign-out (B9)

    private func signOut(force: Bool) {
        signingOut = true
        cornerNotice = nil
        Task {
            let outcome = await app.signOut(force: force)
            signingOut = false
            switch outcome {
            case .signedOut: onClose()
            case .pending(let count): dialog = .unsent(count)
            case .failed: cornerNotice = "auth.error.generic"
            }
        }
    }
}
