import DesignSystem
import SwiftUI

/// The confirmations of the account flows (canvas `Account-Dialogs`): a paper sheet from the
/// bottom (a centred card on iPad). The default button, on top and đỏ son, never loses data
/// (Huỷ, Chờ); what removes data is the paper button under it.
enum AccountDialog: Identifiable, Hashable {
    /// Sign out? (A13)
    case signOut
    /// n lessons not sent (A14).
    case unsent(Int)
    /// Sign in with a guest profile that has lessons: first ask (A16).
    case guestConflict(GuestData)
    /// … and the second (A16).
    case guestConfirm(GuestData)
    /// Sign in with a guest profile without lessons: one ask (A17).
    case guestEmpty(GuestData)

    var id: String {
        switch self {
        case .signOut: "signOut"
        case .unsent(let n): "unsent\(n)"
        case .guestConflict: "guestConflict"
        case .guestConfirm: "guestConfirm"
        case .guestEmpty: "guestEmpty"
        }
    }
}

/// What the dialog's buttons do; the flow decides.
struct AccountDialogActions {
    /// The default, safe button (Huỷ / Chờ).
    let safe: () -> Void
    /// The button that goes on (Đăng xuất, Vẫn đăng nhập…).
    let proceed: () -> Void
    /// "Đăng ký để giữ hồ sơ này" on the guest dialogs.
    var keepAsAccount: (() -> Void)?
}

struct AccountDialogView: View {
    let dialog: AccountDialog
    let actions: AccountDialogActions

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
            Text(title)
                .typography(Tokens.Typography.titleS)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityAddTraits(.isHeader)
                .accessibilityIdentifier("dialog.title")
            message
                .typography(Tokens.Typography.body)
                .fixedSize(horizontal: false, vertical: true)
                .accessibilityIdentifier("dialog.body")
            if let guest {
                HStack(spacing: Tokens.Space.s10) {
                    PaperIconView(.lock, size: PaperMetrics.iconGlyphSize, color: Tokens.Role.textSecondary)
                    Text(verbatim: guest.name)
                        .typography(Tokens.Typography.bodyStrong)
                    Spacer(minLength: 0)
                }
                .padding(Tokens.Space.s12)
                .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunkenS, cornerRadius: Tokens.Radius.tag)
                .accessibilityHidden(true)
            }
            VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                TwoLayerButton(safeTitle, action: actions.safe)
                    .accessibilityIdentifier("dialog.safe")
                TwoLayerButton(proceedTitle, role: .secondary, action: actions.proceed)
                    .accessibilityIdentifier("dialog.proceed")
                if let keep = actions.keepAsAccount, guest != nil, !isSecondStep {
                    AccountLink(title: Text("auth.guestwarn.keep"), identifier: "dialog.keep", action: keep)
                }
            }
        }
        .padding(Tokens.Space.s24)
        .frame(maxWidth: AccountMetrics.dialogMaxWidth, alignment: .leading)
        .frame(maxWidth: .infinity)
        .foregroundStyle(Tokens.Role.textPrimary)
        .background(Tokens.Role.surfacePaper.ignoresSafeArea())
        .accessibilityAddTraits(.isModal)
        .motion(Tokens.Motion.Preset.rise)
    }

    private var guest: GuestData? {
        switch dialog {
        case .guestConflict(let data), .guestConfirm(let data), .guestEmpty(let data): data
        case .signOut, .unsent: nil
        }
    }

    private var isSecondStep: Bool { if case .guestConfirm = dialog { true } else { false } }

    private var title: LocalizedStringKey {
        switch dialog {
        case .signOut: "account.signout.title"
        case .unsent(let count): "account.signout.unsent.title \(count)"
        case .guestConflict, .guestEmpty: "auth.guestwarn.title"
        case .guestConfirm: "auth.guestwarn.confirm.title"
        }
    }

    private var message: Text {
        switch dialog {
        case .signOut: Text("account.signout.body")
        case .unsent: Text("account.signout.unsent.body")
        case .guestConflict(let data): Text("auth.guestwarn.body_lessons \(data.name) \(data.lessons)")
        case .guestConfirm(let data): Text("auth.guestwarn.confirm.body \(data.name) \(data.lessons)")
        case .guestEmpty(let data): Text("auth.guestwarn.body_empty \(data.name)")
        }
    }

    private var safeTitle: LocalizedStringKey {
        switch dialog {
        case .signOut: "account.signout.cancel"
        case .unsent: "account.signout.unsent.wait"
        case .guestConflict, .guestEmpty: "auth.guestwarn.cancel"
        case .guestConfirm: "auth.guestwarn.confirm.no"
        }
    }

    private var proceedTitle: LocalizedStringKey {
        switch dialog {
        case .signOut: "account.signout.confirm"
        case .unsent: "account.signout.unsent.anyway"
        case .guestConflict, .guestEmpty: "auth.guestwarn.continue"
        case .guestConfirm: "auth.guestwarn.confirm.yes"
        }
    }
}
