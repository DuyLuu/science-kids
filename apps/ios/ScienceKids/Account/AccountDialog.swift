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
    /// SK-183: hide a profile? `last` adds the warning of the last active profile.
    case archive(name: String, last: Bool)
    /// SK-183: restore when the account is full (one button).
    case restoreBlocked
    /// SK-183: delete a hidden profile for good, first ask …
    case deleteProfile1(name: String)
    /// … and the last check.
    case deleteProfile2(name: String)
    /// SK-183: drop the guest's progress instead of merging it (asks once more).
    case discardMerge(name: String, lessons: Int)

    var id: String {
        switch self {
        case .signOut: "signOut"
        case .unsent(let n): "unsent\(n)"
        case .archive: "archive"
        case .restoreBlocked: "restoreBlocked"
        case .deleteProfile1: "deleteProfile1"
        case .deleteProfile2: "deleteProfile2"
        case .discardMerge: "discardMerge"
        }
    }
}

/// What the dialog's buttons do; the flow decides.
struct AccountDialogActions {
    /// The default, safe button (Huỷ / Chờ).
    let safe: () -> Void
    /// The button that goes on (Đăng xuất, Vẫn đăng nhập…).
    let proceed: () -> Void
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
            if case .archive(_, true) = dialog {
                NoticeSlip(text: Text("profile.archive.last_warn"), identifier: "dialog.last_warn")
            }
            VStack(alignment: .leading, spacing: Tokens.Space.s10) {
                TwoLayerButton(safeTitle, action: actions.safe)
                    .accessibilityIdentifier("dialog.safe")
                if let proceedTitle {
                    if removesData {
                        DestructiveButton(title: proceedTitle, glyph: proceedGlyph, identifier: "dialog.proceed", action: actions.proceed)
                    } else {
                        TwoLayerButton(proceedTitle, role: .secondary, action: actions.proceed)
                            .accessibilityIdentifier("dialog.proceed")
                    }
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

    /// The last step of something that removes data: the paper button with the strip (decision 15).
    private var removesData: Bool {
        switch dialog {
        case .archive, .deleteProfile2, .discardMerge: true
        case .signOut, .unsent, .restoreBlocked, .deleteProfile1: false
        }
    }

    private var proceedGlyph: DestructiveGlyph {
        if case .archive = dialog { .archive } else { .trash }
    }

    private var title: LocalizedStringKey {
        switch dialog {
        case .signOut: "account.signout.title"
        case .unsent(let count): "account.signout.unsent.title \(count)"
        case .archive(let name, _): "profile.archive.title \(name)"
        case .restoreBlocked: "profile.restore.blocked.title"
        case .deleteProfile1(let name): "profile.delete.step1.title \(name)"
        case .deleteProfile2: "profile.delete.step2.title"
        case .discardMerge: "merge.discard.confirm.title"
        }
    }

    private var message: Text {
        switch dialog {
        case .signOut: Text("account.signout.body")
        case .unsent: Text("account.signout.unsent.body")
        case .archive: Text("profile.archive.body")
        case .restoreBlocked: Text("profile.restore.blocked")
        case .deleteProfile1: Text("profile.delete.step1.body")
        case .deleteProfile2(let name): Text("profile.delete.step2.body \(name)")
        case .discardMerge(let name, let lessons):
            lessons > 0 ? Text("merge.discard.confirm.body \(name) \(lessons)") : Text("merge.discard.confirm.body_empty \(name)")
        }
    }

    private var safeTitle: LocalizedStringKey {
        switch dialog {
        case .signOut: "account.signout.cancel"
        case .unsent: "account.signout.unsent.wait"
        case .archive: "profile.archive.cancel"
        case .restoreBlocked: "profile.restore.blocked.ok"
        case .deleteProfile1: "profile.delete.step1.cancel"
        case .deleteProfile2: "profile.delete.step2.cancel"
        case .discardMerge: "merge.discard.confirm.cancel"
        }
    }

    private var proceedTitle: LocalizedStringKey? {
        switch dialog {
        case .signOut: "account.signout.confirm"
        case .unsent: "account.signout.unsent.anyway"
        case .archive: "profile.archive.confirm"
        case .restoreBlocked: nil
        case .deleteProfile1: "profile.delete.step1.continue"
        case .deleteProfile2: "profile.delete.step2.confirm"
        case .discardMerge: "merge.discard.confirm.yes"
        }
    }
}
