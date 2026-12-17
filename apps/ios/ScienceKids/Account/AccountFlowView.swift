import DesignSystem
import Profiles
import SwiftUI
import Sync

/// A grown-up flow (SK-182), full screen over the root: the parent gate first, then the steps.
///
/// - `signUp`: email (`linkEmail`) → code → "Đã đăng nhập xong".
/// - `signIn`: the guest dialog when the device has a guest profile (decision 6; its data leaves
///   the device only once the code is right, `AppModel.finishSignIn`) → email (`signIn`) → code →
///   the account's profiles come down → done. Two profiles → "Ai đang học?" behind.
/// - `addProfile`: a parent → "Thêm hồ sơ"; a guest → "cần tài khoản" → sign-up → then Thêm hồ sơ (A2, A6).
/// - `parentCorner`: Góc phụ huynh (account, profiles, sign-out with its dialogs).
struct AccountFlowView: View {
    let app: AppModel
    let entry: AccountEntry
    let onClose: () -> Void

    enum Step: Hashable {
        case email(CodePurpose)
        case code
        case done(CodePurpose)
        case needAccount
        case addProfile
        case parentCorner
    }

    @State private var passed = false
    @State private var root: Step = .parentCorner
    @State private var path: [Step] = []
    @State private var dialog: AccountDialog?
    @State private var signingOut = false
    @State private var cornerNotice: LocalizedStringKey?
    /// Where the guest dialog leads once accepted.
    @State private var afterGuestDialog: (() -> Void)?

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
                ParentGateScreen(entry: entry, voice: voice, speech: app.speech, onPass: start, onCancel: onClose)
            }
        }
        .sheet(item: $dialog) { shown in
            AccountDialogView(dialog: shown, actions: actions(for: shown))
                .presentationDetents([.medium, .large])
                .presentationBackground(Tokens.Role.surfacePaper)
        }
    }

    // MARK: Steps

    private func start() {
        switch entry {
        case .signUp: root = .email(.linkEmail)
        case .signIn:
            root = .email(.signIn)
            askAboutGuest(then: {}, cancel: onClose)
        case .addProfile: root = app.account?.isParent == true ? .addProfile : .needAccount
        case .parentCorner: root = .parentCorner
        }
        passed = true
    }

    @ViewBuilder private func screen(_ step: Step) -> some View {
        switch step {
        case .email(let purpose):
            AccountEmailScreen(
                app: app, purpose: purpose, onBack: back, onCodeSent: { path.append(.code) },
                onSwitch: { switchTo($0) },
                onLater: purpose == .linkEmail ? onClose : nil
            )
        case .code:
            AccountCodeScreen(app: app, onBack: back, onVerified: verified)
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
                onSignIn: { askAboutGuest(then: { path.append(.email(.signIn)) }, cancel: {}) },
                onAddProfile: { path.append(.addProfile) },
                onSignOut: { dialog = .signOut },
                signingOut: signingOut,
                notice: cornerNotice.map { Text($0) }
            )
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
            askAboutGuest(then: { replaceTop(with: .email(.signIn)) }, cancel: {})
        case .linkEmail:
            if app.profile == nil { onClose() } else { replaceTop(with: .email(.linkEmail)) }
        }
    }

    private func replaceTop(with step: Step) {
        if path.isEmpty { root = step } else { path[path.count - 1] = step }
    }

    /// The code was right.
    private func verified(_ purpose: CodePurpose) async throws(AccountError) {
        switch purpose {
        case .linkEmail:
            await app.refreshProfileLimit()
        case .signIn:
            try await app.finishSignIn()
        }
        path.append(.done(purpose))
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

    // MARK: Guest dialog (decision 6)

    /// Before signing in on a device with a guest profile: ask (twice when it has lessons). No
    /// guest data → `then` at once.
    private func askAboutGuest(then proceed: @escaping () -> Void, cancel: @escaping () -> Void) {
        guard let guest = app.guestDataAtRisk else {
            proceed()
            return
        }
        afterGuestDialog = proceed
        guestCancel = cancel
        dialog = guest.lessons > 0 ? .guestConflict(guest) : .guestEmpty(guest)
    }

    @State private var guestCancel: (() -> Void)?

    private func actions(for shown: AccountDialog) -> AccountDialogActions {
        switch shown {
        case .signOut:
            AccountDialogActions(safe: { dialog = nil }, proceed: { dialog = nil; signOut(force: false) })
        case .unsent:
            AccountDialogActions(safe: { dialog = nil }, proceed: { dialog = nil; signOut(force: true) })
        case .guestConflict(let guest):
            AccountDialogActions(
                safe: cancelGuestDialog,
                proceed: { dialog = .guestConfirm(guest) },
                keepAsAccount: keepGuestAsAccount
            )
        case .guestConfirm, .guestEmpty:
            AccountDialogActions(
                safe: cancelGuestDialog,
                proceed: {
                    dialog = nil
                    afterGuestDialog?()
                    afterGuestDialog = nil
                },
                keepAsAccount: keepGuestAsAccount
            )
        }
    }

    private func cancelGuestDialog() {
        dialog = nil
        afterGuestDialog = nil
        guestCancel?()
        guestCancel = nil
    }

    /// "Đăng ký để giữ hồ sơ này": the sign-up of the guest instead (A3 way).
    private func keepGuestAsAccount() {
        dialog = nil
        afterGuestDialog = nil
        guestCancel = nil
        path = []
        root = .email(.linkEmail)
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
