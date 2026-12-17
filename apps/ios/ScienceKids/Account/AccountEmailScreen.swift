import DesignSystem
import Profiles
import SwiftUI
import Sync

/// Email step (canvas `Account-Email`): sign-up from the guest (`linkEmail`: the guest profile
/// card says it is kept) or sign-in. States: sending, malformed email, no internet (the email stays),
/// too many tries, "already has an account" (sign-up → Đăng nhập), "no account" (sign-in → Đăng ký).
struct AccountEmailScreen: View {
    let app: AppModel
    let purpose: CodePurpose
    let onBack: () -> Void
    let onCodeSent: () -> Void
    /// The other purpose (exists → sign in, missing → sign up); `nil` hides that way.
    let onSwitch: ((CodePurpose) -> Void)?
    /// "Để sau" on sign-up.
    var onLater: (() -> Void)?

    @State private var email = ""
    @State private var error: AccountError?
    @State private var sending = false
    @FocusState private var focused: Bool

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                AccountHeader(
                    backLabel: "gate.cancel", onBack: onBack,
                    title: Text(purpose == .linkEmail ? LocalizedStringKey("auth.signup.title") : LocalizedStringKey("auth.signin.title")),
                    titleIdentifier: "auth.email.title"
                )
                .reveal(order: 0)
                Text(purpose == .linkEmail ? LocalizedStringKey("auth.signup.body") : LocalizedStringKey("auth.signin.body"))
                    .typography(Tokens.Typography.body)
                    .fixedSize(horizontal: false, vertical: true)
                    .reveal(order: 1)
                if purpose == .linkEmail, let profile = app.profile {
                    guestCard(profile).reveal(order: 2)
                }
                field.reveal(order: 3)
                if let error { notice(error) }
                VStack(alignment: .leading, spacing: Tokens.Space.s8) {
                    TwoLayerButton(sending ? LocalizedStringKey("auth.email.sending") : LocalizedStringKey("auth.email.send"), action: send)
                        .disabled(sending || email.trimmingCharacters(in: .whitespaces).isEmpty)
                        .accessibilityIdentifier("auth.email.send")
                    switchLink
                    if let onLater {
                        AccountLink(title: Text("auth.signup.later"), identifier: "auth.signup.later", action: onLater)
                    }
                }
                .reveal(order: 4)
            }
        }
        .scrollDismissesKeyboard(.interactively)
        .onAppear {
            if email.isEmpty, let pending = app.account?.pending { email = pending.email }
            focused = email.isEmpty
        }
    }

    private func guestCard(_ profile: ChildProfile) -> some View {
        HStack(spacing: Tokens.Space.s12) {
            AvatarArt(avatar: .of(profile.avatar), size: 48)
            VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                Text("auth.guest.card \(profile.displayName) \(app.finishedLessons(of: profile))")
                    .typography(Tokens.Typography.bodyStrong)
                Text("auth.signup.keeps")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .padding(Tokens.Space.s12)
        .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("auth.guest_card")
    }

    private var field: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s8) {
            Text("auth.email.label")
                .typography(Tokens.Typography.number)
                .accessibilityHidden(true)
            TextField(text: $email, prompt: Text("auth.email.prompt").foregroundStyle(Tokens.Role.textSecondary)) {
                Text("auth.email.label")
            }
            .keyboardType(.emailAddress)
            .textContentType(.emailAddress)
            .textInputAutocapitalization(.never)
            .autocorrectionDisabled()
            .submitLabel(.send)
            .onSubmit(send)
            .focused($focused)
            .accountField()
            .accessibilityIdentifier("auth.email")
            // Email (B12): only to sign in and keep the child's progress. [CẦN DUY DUYỆT pháp lý]
            HStack(alignment: .top, spacing: Tokens.Space.s8) {
                PaperIconView(.shield, size: ScreenMetrics.privacyIcon, color: Tokens.Role.textSecondary)
                Text("auth.email.privacy")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .accessibilityElement(children: .combine)
        }
    }

    @ViewBuilder private func notice(_ error: AccountError) -> some View {
        switch error {
        case .emailTaken:
            VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                NoticeSlip(text: Text("auth.exists.title") + Text(verbatim: " ") + Text("auth.exists.body"), identifier: "auth.exists", announcement: String(localized: "auth.exists.title"))
                if let onSwitch {
                    AccountLink(title: Text("auth.exists.action"), identifier: "auth.exists.action") { onSwitch(.signIn) }
                }
            }
        case .noAccount:
            VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                NoticeSlip(text: Text("auth.missing.title") + Text(verbatim: " ") + Text("auth.missing.body"), identifier: "auth.missing", announcement: String(localized: "auth.missing.title"))
                if let onSwitch {
                    AccountLink(title: Text("auth.missing.action"), identifier: "auth.missing.action") { onSwitch(.linkEmail) }
                }
            }
        default:
            NoticeSlip(text: Text(AccountMessage.key(for: error)), identifier: "auth.error", announcement: String(localized: String.LocalizationValue(AccountMessage.keyName(for: error))))
        }
    }

    /// Sign-up ↔ sign-in under the button (canvas).
    @ViewBuilder private var switchLink: some View {
        if let onSwitch {
            if purpose == .linkEmail {
                AccountLink(title: Text("auth.signup.has_account") + Text(verbatim: " ") + Text("welcome.signin.button"), identifier: "auth.switch.signin") { onSwitch(.signIn) }
            } else if app.profile != nil {
                AccountLink(title: Text("auth.signin.no_account") + Text(verbatim: " ") + Text("account.guest.signup"), identifier: "auth.switch.signup") { onSwitch(.linkEmail) }
            }
        }
    }

    private func send() {
        guard let account = app.account, !sending else { return }
        focused = false
        error = nil
        // Back from the code step with the same email while the 60 s wait runs: that code is
        // still on its way; go on to it rather than ask again.
        if let pending = account.pending, pending.purpose == purpose,
           pending.email == AccountService.normalizedEmail(email), account.resendAvailableAt != nil {
            onCodeSent()
            return
        }
        sending = true
        Task {
            defer { sending = false }
            do {
                try await account.startCode(email: email, purpose: purpose)
                onCodeSent()
            } catch {
                self.error = AccountError.from(error)
            }
        }
    }
}
