import ContentModel
import DesignSystem
import Profiles
import SwiftUI
import Sync

/// Góc phụ huynh, account part only (canvas `Account-Parent`, `Account-Parent-iPad`; D1: the
/// account lives here, behind the gate, not in the child's Cài đặt). Guest: "Chế độ khách", Đăng ký,
/// Đăng nhập, the one profile. Signed in: the email, "Miễn phí", the profiles n/limit, Thêm hồ sơ
/// while there is room (A11, limit from the server), Đăng xuất at the foot.
struct ParentCornerScreen: View {
    let app: AppModel
    let onClose: () -> Void
    let onSignUp: () -> Void
    let onSignIn: () -> Void
    let onAddProfile: () -> Void
    let onSignOut: () -> Void
    var signingOut = false
    var notice: Text?

    @Environment(\.layoutMetrics) private var metrics

    var body: some View {
        PaperFrame(scrolls: true) {
            VStack(alignment: .leading, spacing: Tokens.Space.s20) {
                AccountHeader(backLabel: "gate.cancel", onBack: onClose, title: Text("parent.title"), caption: Text("parent.subtitle"), titleIdentifier: "parent.title")
                    .reveal(order: 0)
                Group {
                    if metrics.ipadZones != nil {
                        HStack(alignment: .top, spacing: Tokens.Space.s18) {
                            accountCard
                            profilesCard
                        }
                    } else {
                        VStack(alignment: .leading, spacing: Tokens.Space.s16) {
                            accountCard
                            profilesCard
                        }
                    }
                }
                .reveal(order: 1)
                if let notice { NoticeSlip(text: notice, identifier: "account.notice") }
                if app.account?.isParent == true {
                    if signingOut {
                        HStack(spacing: Tokens.Space.s10) {
                            ProgressView().tint(Tokens.Role.textSecondary)
                            Text("account.signout.sending")
                                .typography(Tokens.Typography.bodyStrong)
                                .foregroundStyle(Tokens.Role.textSecondary)
                        }
                        .accessibilityElement(children: .combine)
                        .accessibilityIdentifier("account.signout.sending")
                    }
                    TwoLayerButton("account.signout", role: .secondary, action: onSignOut)
                        .disabled(signingOut)
                        .accessibilityIdentifier("account.signout")
                        .reveal(order: 2)
                }
            }
        }
        .task { await app.refreshProfileLimit() }
    }

    @ViewBuilder private var accountCard: some View {
        AccountCard {
            if let account = app.account, account.isParent {
                HStack(spacing: Tokens.Space.s8) {
                    Text("account.email.label")
                        .typography(Tokens.Typography.captionS)
                        .foregroundStyle(Tokens.Role.textSecondary)
                    Spacer(minLength: 0)
                    PaperTag(Text("account.free"), style: .cut(fill: Tokens.Palette.giDong))
                }
                Text(verbatim: account.email ?? "")
                    .typography(Tokens.Typography.itemTitle)
                    .lineLimit(2)
                    .minimumScaleFactor(0.7)
                    .accessibilityIdentifier("account.email")
                Text("account.sync.note")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            } else {
                Text("account.guest.title")
                    .typography(Tokens.Typography.itemTitle)
                    .accessibilityAddTraits(.isHeader)
                    .accessibilityIdentifier("account.guest.title")
                Text("account.guest.line")
                    .typography(Tokens.Typography.body)
                    .fixedSize(horizontal: false, vertical: true)
                TwoLayerButton("account.guest.signup", action: onSignUp)
                    .accessibilityIdentifier("account.guest.signup")
                TwoLayerButton("account.guest.signin", role: .secondary, action: onSignIn)
                    .accessibilityIdentifier("account.guest.signin")
            }
        }
    }

    private var limit: Int? {
        guard let account = app.account else { return nil }
        return account.isParent ? app.profileLimit : 1
    }

    private var profilesCard: some View {
        AccountCard {
            HStack {
                Text("account.profiles.title")
                    .typography(Tokens.Typography.itemTitle)
                    .accessibilityAddTraits(.isHeader)
                Spacer(minLength: 0)
                if let limit {
                    Text(verbatim: "\(app.profiles.count)/\(limit)")
                        .typography(Tokens.Typography.number, fixedBox: true)
                        .padding(.horizontal, Tokens.Space.s10)
                        .padding(.vertical, Tokens.Space.s4)
                        .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunkenS, cornerRadius: Tokens.Radius.tag)
                        .accessibilityLabel(Text("account.profiles.count \(app.profiles.count) \(limit)"))
                        .accessibilityIdentifier("account.profiles.count")
                }
            }
            ForEach(app.profiles.profiles) { profile in
                HStack(spacing: Tokens.Space.s12) {
                    AvatarArt(avatar: .of(profile.avatar), size: AccountMetrics.rowAvatar)
                    VStack(alignment: .leading, spacing: Tokens.Space.s2) {
                        Text(verbatim: profile.displayName)
                            .typography(Tokens.Typography.itemTitle)
                        Text("home.subtitle \(Text(WorldName.key(.init(rawValue: profile.ageGroup.rawValue)))) \(Grade.ukYear(for: profile.grade))")
                            .typography(Tokens.Typography.caption)
                            .foregroundStyle(Tokens.Role.textSecondary)
                    }
                    Spacer(minLength: 0)
                }
                .accessibilityElement(children: .combine)
                .accessibilityIdentifier("account.profile.\(profile.displayName)")
            }
            if app.account?.isParent == true {
                if app.canOfferAnotherProfile {
                    TwoLayerButton("account.profiles.add", role: .secondary, action: onAddProfile)
                        .accessibilityIdentifier("account.profiles.add")
                } else if let limit {
                    Text("account.profiles.full_n \(limit)")
                        .typography(Tokens.Typography.bodyStrong)
                        .foregroundStyle(Tokens.Role.textSecondary)
                        .accessibilityIdentifier("account.profiles.full")
                }
            } else {
                Text("account.add.need_account.body")
                    .typography(Tokens.Typography.caption)
                    .foregroundStyle(Tokens.Role.textSecondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }
}
