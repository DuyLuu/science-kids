import AudioKit
import DesignSystem
import Profiles
import SwiftUI
import Sync
import UIKit

// SK-182: pieces shared by the grown-up screens (canvas `Account-*`, designer spec in the ticket).
// Colours, type, radii and shadows come from the tokens; no outline on paper shapes.

/// The flows a grown-up opens; each starts at the parent gate (decision 9: switching profile
/// does not, the rest does).
enum AccountEntry: String, Identifiable, Hashable {
    case signUp
    case signIn
    case addProfile
    case parentCorner
    /// SK-183: the merge step after signing in with a guest profile on the device (B5); reopened
    /// at launch while a verified merge waits (no gate: the parent just passed it).
    case merge

    var id: String { rawValue }

    /// The gate's purpose line.
    var purpose: LocalizedStringKey {
        switch self {
        case .signUp: "gate.purpose.signup"
        case .signIn: "gate.purpose.signin"
        case .addProfile: "gate.purpose.add"
        case .parentCorner, .merge: "gate.purpose.parent"
        }
    }
}

/// "Dành cho bố mẹ": lock and words on a sunken slip, top right of every grown-up screen.
struct ParentChip: View {
    var body: some View {
        HStack(spacing: Tokens.Space.s4) {
            PaperIconView(.lock, size: PaperMetrics.iconGlyphSize * 0.8, color: Tokens.Role.textSecondary)
            Text("parent.chip")
                .typography(Tokens.Typography.captionS, fixedBox: true)
                .foregroundStyle(Tokens.Role.textSecondary)
                .lineLimit(1)
        }
        .padding(.horizontal, Tokens.Space.s10)
        .padding(.vertical, Tokens.Space.s6)
        .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunkenS, cornerRadius: Tokens.Radius.tag)
        .fixedSize()
        .accessibilityElement(children: .combine)
    }
}

/// Back button, title, caption and the parent chip.
struct AccountHeader: View {
    let backLabel: LocalizedStringKey
    let onBack: () -> Void
    let title: Text
    var caption: Text? = nil
    var titleIdentifier = "account.header.title"

    var body: some View {
        ScreenHeader(
            back: .init(label: Text(backLabel), action: onBack),
            title: title, caption: caption, titleIdentifier: titleIdentifier
        ) {
            ParentChip()
        }
    }
}

/// A paper slip that says what went wrong (or what to do), folded at its top right corner, rising
/// in; never a red cross, never a shake. VoiceOver hears it when it appears.
struct NoticeSlip: View {
    let text: Text
    var identifier = "account.notice"
    var announcement: String?

    var body: some View {
        text
            .typography(Tokens.Typography.bodyStrong)
            .foregroundStyle(Tokens.Role.textAccent)
            .fixedSize(horizontal: false, vertical: true)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(EdgeInsets(top: Tokens.Space.s12, leading: Tokens.Space.s14, bottom: Tokens.Space.s12, trailing: Tokens.Space.s24))
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, in: FoldedCornerShape(fold: Tokens.Space.s20))
            .accessibilityElement(children: .combine)
            .accessibilityIdentifier(identifier)
            .motion(Tokens.Motion.Preset.rise)
            .onAppear {
                if let announcement { UIAccessibility.post(notification: .announcement, argument: announcement) }
            }
    }
}

/// A rectangle with its top right corner folded down (the canvas's error slip).
struct FoldedCornerShape: Shape {
    let fold: CGFloat

    func path(in rect: CGRect) -> Path {
        var path = Path()
        path.move(to: CGPoint(x: rect.minX, y: rect.minY))
        path.addLine(to: CGPoint(x: rect.maxX - fold, y: rect.minY))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.minY + fold))
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY))
        path.addLine(to: CGPoint(x: rect.minX, y: rect.maxY))
        path.closeSubpath()
        return path
    }
}

/// A text link of the grown-up screens: đỏ son, underlined, at least 48 tall.
struct AccountLink: View {
    let title: Text
    var identifier: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            title
                .typography(Tokens.Typography.bodyStrong)
                .underline()
                .foregroundStyle(Tokens.Role.textAccent)
                .multilineTextAlignment(.leading)
                .frame(minHeight: AccountMetrics.parentTarget, alignment: .leading)
                .contentShape(Rectangle())
        }
        .buttonStyle(.paperPress)
        .accessibilityIdentifier(identifier)
    }
}

/// A paper card of the grown-up screens.
struct AccountCard<Content: View>: View {
    @ViewBuilder let content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: Tokens.Space.s10) { content }
            .padding(Tokens.Space.s16)
            .frame(maxWidth: .infinity, alignment: .leading)
            .paperSurface(Tokens.Role.surfacePaper, shadow: Tokens.Shadow.paper2, cornerRadius: Tokens.Radius.tag)
    }
}

extension View {
    /// A sunken input of the grown-up screens (60 tall, giấy lõm, no outline).
    func accountField() -> some View {
        self
            .typography(Tokens.Typography.sentence)
            .foregroundStyle(Tokens.Role.textPrimary)
            .padding(.horizontal, ScreenMetrics.fieldPaddingX)
            .frame(minHeight: AccountMetrics.field)
            .paperSurface(Tokens.Role.surfaceSunken, shadow: Tokens.Shadow.sunken, cornerRadius: Tokens.Radius.tag)
    }
}

/// Sizes of the grown-up screens (designer spec 17/12). Touch targets ≥ 48 for parents; the
/// child's "Ai đang học?" keeps the age group's target (`AccountMetrics.who`).
enum AccountMetrics {
    static let parentTarget: CGFloat = 48
    static let field: CGFloat = 60
    static let lock: CGFloat = 72
    static let codeBox = CGSize(width: 52, height: 64)
    static let codeGap: CGFloat = 8
    static let rowAvatar: CGFloat = 52
    static let dialogMaxWidth: CGFloat = 520

    /// "Ai đang học?" cards by layout.
    struct Who: Equatable {
        let avatar: CGFloat
        let minHeight: CGFloat
        let radius: CGFloat
        let showsDetail: Bool

        static let explorer = Who(avatar: 128, minHeight: 198, radius: Tokens.AgeGroup.explorer.radius, showsDetail: false)
        static let discoverer = Who(avatar: 100, minHeight: 150, radius: Tokens.Radius.tag, showsDetail: true)
        /// iPad cards are 210 wide whatever the layout (designer).
        static let ipadCardWidth: CGFloat = 210
    }
}

extension AccountError {
    /// An error out of a `Task` closure (typed throws is not inferred there).
    static func from(_ error: any Error) -> AccountError {
        (error as? AccountError) ?? .server(String(describing: type(of: error)))
    }
}

/// What each account error says on screen (A4, A5). One place, so the email and code screens
/// and the tests agree.
enum AccountMessage {
    static func key(for error: AccountError) -> LocalizedStringKey {
        LocalizedStringKey(keyName(for: error))
    }

    static func keyName(for error: AccountError) -> String {
        switch error {
        case .invalidEmail: "auth.email.invalid"
        case .wrongCode: "auth.code.wrong"
        case .expiredCode: "auth.code.expired"
        case .tooManyRequests: "auth.error.too_many"
        case .offline: "auth.error.offline"
        case .emailTaken: "auth.exists.title"
        case .noAccount: "auth.missing.title"
        case .noSession, .notConfigured, .server: "auth.error.generic"
        case .reauthRequired: "account.error.reauth_required"
        case .accountGone: "account.error.account_not_found"
        case .sessionEnded: "account.ended.body"
        case .ticketExpired: "account.error.ticket_expired"
        case .ticketInvalid: "account.error.ticket_invalid"
        case .ticketUsed: "account.error.ticket_used"
        case .notGuest: "account.error.not_guest"
        case .needsAccount: "account.error.needs_account"
        case .sameUser: "account.error.same_user"
        case .notArchived: "account.error.not_archived"
        case .profileLimit: "account.error.profile_limit_restore"
        case .childNotFound: "account.error.child_not_found"
        // SK-185: the report shows its own locked screen; a generic line anywhere else.
        case .premiumRequired: "auth.error.generic"
        }
    }

    static func keyName(for error: AddProfileError) -> String {
        switch error {
        case .offline: "account.add.offline"
        case .limitReached: "account.add.limit"
        case .needsAccount: "account.add.need_account.title"
        case .needsServer, .refused, .saveFailed, .unavailable: "account.add.failed"
        }
    }
}

/// SK-182: the app's read-aloud lines of these screens (`ui-voice`, dev makes the clips from the
/// string catalog). A line plays only when its clip says the words on screen; without clips the
/// utterance is empty and nothing plays (the words still show).
enum AccountVoice {
    static func utterance(keys: [String], voice: VoiceMode, catalog: UIVoiceCatalog? = .main, bundle: Bundle = .main) -> Utterance {
        let languages: [String] = switch voice {
        case .en: ["en"]
        case .vi: ["vi"]
        case .both: ["en", "vi"]
        }
        var clips: [Utterance.Clip] = []
        for language in languages {
            for key in keys {
                let text = Self.text(key, language: language, bundle: bundle)
                if let hash = catalog?.hash(for: key, language: language, saying: text) {
                    clips.append(Utterance.Clip(hash: hash, language: language, text: text))
                }
            }
        }
        return Utterance(id: "ui." + keys.joined(separator: "+"), clips: clips)
    }

    static func text(_ key: String, language: String, bundle: Bundle = .main) -> String {
        guard let path = bundle.path(forResource: language, ofType: "lproj"), let localized = Bundle(path: path) else {
            return bundle.localizedString(forKey: key, value: nil, table: nil)
        }
        return localized.localizedString(forKey: key, value: nil, table: nil)
    }
}

/// While the account's profiles come down (sign-in, reinstall): a plain điệp screen with one line,
/// so Welcome never flashes before the profiles are back (A9).
struct RestoringScreen: View {
    var body: some View {
        VStack(spacing: Tokens.Space.s16) {
            ProgressView()
                .controlSize(.large)
                .tint(Tokens.Role.textSecondary)
            Text("auth.loading_profiles")
                .typography(Tokens.Typography.bodyStrong)
                .foregroundStyle(Tokens.Role.textSecondary)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity)
        .background(Tokens.Role.bgScreen.ignoresSafeArea())
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("account.restoring")
    }
}
