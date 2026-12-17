import DesignSystem
import Profiles
import SwiftUI
import Sync

/// Code step (canvas `Account-Code`, `Account-Code-iPad`): six boxes drawn over one text field
/// (`oneTimeCode`, so iOS offers the code from Mail), Xác nhận, "Gửi mã mới" after 60 s with a
/// countdown, "Dùng email khác". States: wrong (code kept), expired (cleared, "Gửi mã mới"), too many
/// tries, no internet (code kept, "Thử lại"), getting the profiles after a sign-in.
struct AccountCodeScreen: View {
    let app: AppModel
    let onBack: () -> Void
    /// After the code is right: the sign-in loads the account's profiles here (`finishSignIn`).
    let onVerified: (CodePurpose) async throws(AccountError) -> Void

    @State private var code = ""
    @State private var error: AccountError?
    @State private var busy = false
    @State private var loadingProfiles = false
    /// The code was right but what follows failed (profiles not loaded offline): "Thử lại" does
    /// only what follows.
    @State private var verified: CodePurpose?
    @FocusState private var focused: Bool
    @Environment(\.layoutMetrics) private var metrics

    private var account: AccountService? { app.account }

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                AccountHeader(backLabel: "gate.cancel", onBack: onBack, title: Text("auth.code.title"), titleIdentifier: "auth.code.title")
                    .reveal(order: 0)
                VStack(alignment: .leading, spacing: Tokens.Space.s4) {
                    Text("auth.code.sent \(account?.pending?.email ?? "")")
                        .typography(Tokens.Typography.body)
                        .fixedSize(horizontal: false, vertical: true)
                    Text("auth.code.spam_hint")
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textSecondary)
                }
                .reveal(order: 1)
                boxes.reveal(order: 2)
                if let error {
                    NoticeSlip(text: Text(AccountMessage.key(for: error)), identifier: "auth.error", announcement: String(localized: String.LocalizationValue(AccountMessage.keyName(for: error))))
                }
                if loadingProfiles {
                    HStack(spacing: Tokens.Space.s10) {
                        ProgressView().tint(Tokens.Role.textSecondary)
                        Text("auth.loading_profiles")
                            .typography(Tokens.Typography.bodyStrong)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                    .accessibilityElement(children: .combine)
                    .accessibilityIdentifier("auth.loading_profiles")
                }
                VStack(alignment: .leading, spacing: Tokens.Space.s8) {
                    TwoLayerButton(error == .offline ? LocalizedStringKey("auth.code.retry") : LocalizedStringKey("auth.code.confirm"), action: confirm)
                        .disabled(busy || (verified == nil && code.count != 6) || error == .tooManyRequests)
                        .accessibilityIdentifier("auth.code.confirm")
                    resend
                    AccountLink(title: Text("auth.code.change_email"), identifier: "auth.code.change_email", action: onBack)
                }
                .reveal(order: 3)
            }
        }
        .onAppear { focused = true }
    }

    /// Six boxes, the current one on a vàng hoè layer; the real field lies over them, clear, so a
    /// tap anywhere focuses it and VoiceOver reads one element ("Mã sáu số, đã nhập 2").
    private var boxes: some View {
        let width = min(AccountMetrics.codeBox.width, (metrics.contentWidth - 5 * AccountMetrics.codeGap) / 6)
        return HStack(spacing: AccountMetrics.codeGap) {
            ForEach(0..<6, id: \.self) { index in
                let digits = Array(code)
                let current = focused && index == min(digits.count, 5)
                Text(verbatim: index < digits.count ? String(digits[index]) : "")
                    .typography(Tokens.Typography.titleL, fixedBox: true)
                    .foregroundStyle(Tokens.Role.textPrimary)
                    .frame(width: width, height: AccountMetrics.codeBox.height)
                    .background(alignment: .bottom) {
                        if current {
                            RoundedRectangle(cornerRadius: Tokens.Radius.tag)
                                .fill(Tokens.Palette.vangHoe)
                                .offset(y: 4)
                        }
                    }
                    .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunkenS, cornerRadius: Tokens.Radius.tag)
            }
        }
        .accessibilityHidden(true)
        .overlay {
            TextField("", text: $code)
                .keyboardType(.numberPad)
                .textContentType(.oneTimeCode)
                .foregroundStyle(.clear)
                .tint(.clear)
                .focused($focused)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .onChange(of: code) { _, typed in
                    let digits = String(typed.filter(\.isNumber).prefix(6))
                    if digits != typed { code = digits }
                    if digits.count < 6, error == .wrongCode || error == .expiredCode { error = nil }
                }
                .accessibilityLabel(Text("auth.code.label"))
                .accessibilityValue(Text("auth.code.boxes_a11y \(code.count)"))
                .accessibilityIdentifier("auth.code")
        }
    }

    /// "Gửi mã mới sau 42 giây", then the link; announced every 10 s at most (designer).
    @ViewBuilder private var resend: some View {
        if let account {
            TimelineView(.periodic(from: .now, by: 1)) { context in
                let left = account.resendCountdown(at: context.date)
                if left > 0 {
                    Text("auth.code.resend_wait \(left)")
                        .typography(Tokens.Typography.caption)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .frame(minHeight: AccountMetrics.parentTarget, alignment: .leading)
                        .accessibilityValue(Text(verbatim: "\((left + 9) / 10 * 10)"))
                        .accessibilityIdentifier("auth.code.resend_wait")
                } else {
                    AccountLink(title: Text("auth.code.resend"), identifier: "auth.code.resend", action: resendCode)
                        .disabled(busy)
                }
            }
        }
    }

    private func confirm() {
        guard let account, !busy else { return }
        if let verified {
            runVerified(verified)
            return
        }
        guard let purpose = account.pending?.purpose else {
            error = .noSession
            return
        }
        focused = false
        busy = true
        error = nil
        Task {
            do {
                try await account.confirm(code: code)
            } catch {
                let error = AccountError.from(error)
                self.error = error
                if error == .expiredCode { code = "" }
                busy = false
                return
            }
            verified = purpose
            runVerified(purpose)
        }
    }

    private func runVerified(_ purpose: CodePurpose) {
        busy = true
        error = nil
        loadingProfiles = purpose == .signIn
        Task {
            defer {
                busy = false
                loadingProfiles = false
            }
            do {
                try await onVerified(purpose)
            } catch {
                self.error = AccountError.from(error)
            }
        }
    }

    private func resendCode() {
        guard let account else { return }
        busy = true
        error = nil
        Task {
            defer { busy = false }
            do {
                try await account.resendCode()
                code = ""
                focused = true
            } catch {
                self.error = AccountError.from(error)
            }
        }
    }
}
