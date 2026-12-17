import Foundation
import Profiles

// SK-182 (B1): the parent account, email + 6-digit code, behind a protocol so the flows are tested
// with a fake. `SupabaseTransport` is the real one; nothing here names Supabase.

/// The session the device holds.
public struct AccountSnapshot: Hashable, Sendable {
    public let userId: String
    /// The account's email; `nil` for a guest.
    public let email: String?
    /// `true` for a guest (anonymous user).
    public let isGuest: Bool

    public init(userId: String, email: String?, isGuest: Bool) {
        self.userId = userId
        self.email = email
        self.isGuest = isGuest
    }
}

/// What the code is for.
public enum CodePurpose: String, Hashable, Sendable {
    /// Sign-up from the guest: the email is linked to the anonymous user (`updateUser(email)` →
    /// `verifyOTP(.emailChange)`), the user id stays, profiles and progress go with it.
    case linkEmail
    /// Sign-in on a device (second device, reinstall): `signInWithOTP(shouldCreateUser: false)` →
    /// `verifyOTP(.email)`.
    case signIn
}

/// Why an account step failed; each case has its own message on screen (A4, A5).
public enum AccountError: Error, Hashable, Sendable, CustomStringConvertible {
    /// The email does not look like one (checked on the device before any call, or refused).
    case invalidEmail
    /// The code is not the one sent (the server cannot tell this from `expiredCode`; see
    /// `AccountService`).
    case wrongCode
    /// The code was sent longer ago than it lives.
    case expiredCode
    /// Too many codes asked for or tried: wait before asking again.
    case tooManyRequests
    /// No network, or the server did not answer.
    case offline
    /// Sign-up: the email already has an account (→ sign in instead).
    case emailTaken
    /// Sign-in: the email has no account (→ sign up instead).
    case noAccount
    /// No session to act on (sign-up needs the guest session).
    case noSession
    /// No server in this build (`Config/Local.xcconfig` missing).
    case notConfigured
    /// Anything else (5xx, a code the app does not know); the text is for logs only.
    case server(String)

    public var description: String {
        switch self {
        case .invalidEmail: "invalid email"
        case .wrongCode: "wrong code"
        case .expiredCode: "expired code"
        case .tooManyRequests: "too many requests"
        case .offline: "offline"
        case .emailTaken: "email already has an account"
        case .noAccount: "no account for this email"
        case .noSession: "no session"
        case .notConfigured: "not configured"
        case .server(let reason): "server: \(reason)"
        }
    }
}

/// `data` of `list_child_profiles` (SK-182, dev): the account's active profiles, oldest first.
public struct ProfileList: Decodable, Hashable, Sendable {
    public let isGuest: Bool
    /// Active profiles the account may have (`app_config.profile_limits`); never written in the app.
    public let limit: Int
    public let profiles: [ServerChildProfile]

    public init(isGuest: Bool, limit: Int, profiles: [ServerChildProfile]) {
        self.isGuest = isGuest
        self.limit = limit
        self.profiles = profiles
    }

    enum CodingKeys: String, CodingKey {
        case limit, profiles
        case isGuest = "is_guest"
    }
}

/// `child_profile_json` (`40_internal_functions.sql`): a profile as the server keeps it.
public struct ServerChildProfile: Codable, Hashable, Sendable {
    public let id: UUID
    public let displayName: String
    public let avatar: String
    public let grade: Int
    public let ageGroup: String
    public let languageMode: String
    public let voiceMode: String
    public let timezone: String
    public let createdAt: String?

    public init(
        id: UUID, displayName: String, avatar: String, grade: Int, ageGroup: String, languageMode: String,
        voiceMode: String, timezone: String, createdAt: String?
    ) {
        self.id = id
        self.displayName = displayName
        self.avatar = avatar
        self.grade = grade
        self.ageGroup = ageGroup
        self.languageMode = languageMode
        self.voiceMode = voiceMode
        self.timezone = timezone
        self.createdAt = createdAt
    }

    enum CodingKeys: String, CodingKey {
        case id, avatar, grade, timezone
        case displayName = "display_name"
        case ageGroup = "age_group"
        case languageMode = "language_mode"
        case voiceMode = "voice_mode"
        case createdAt = "created_at"
    }

    /// The profile as the device keeps it (same id). A value the app does not know falls back
    /// (age group from the grade, language `bilingual`, voice suggested for it) rather than
    /// dropping the child.
    public var childProfile: ChildProfile {
        let group = AgeGroup(rawValue: ageGroup) ?? Grade.ageGroup(for: grade) ?? .discoverer
        let language = LanguageMode(rawValue: languageMode) ?? .bilingual
        let voice = VoiceMode(rawValue: voiceMode) ?? .suggested(for: language, ageGroup: group)
        let created = createdAt.flatMap(ChildProfile.parseTimestamp) ?? Date(timeIntervalSince1970: 0)
        return ChildProfile(
            id: id, displayName: displayName, avatar: avatar, grade: grade, ageGroup: group,
            languageMode: language, voiceMode: voice, timezone: timezone, createdAt: created
        )
    }

    /// The same profile as `create_child_profile` answers it (id, voice, time zone).
    public var serverProfile: ServerProfile {
        ServerProfile(id: id, voiceMode: voiceMode, timezone: timezone, created: false)
    }
}

/// The server's account calls (SK-182). A thrown error is an `AccountError`.
public protocol AccountTransport: SyncTransport {
    /// The session in the Keychain, refreshed when needed; `nil` when there is none.
    func currentAccount() async -> AccountSnapshot?
    /// Sends a 6-digit code to `email` (`linkEmail`: to the guest being signed up; `signIn`:
    /// only to an email that has an account).
    func requestCode(email: String, purpose: CodePurpose) async throws
    /// Checks the code; on success the session is the account's, refreshed so the server sees it
    /// is no longer a guest.
    func verifyCode(email: String, code: String, purpose: CodePurpose) async throws -> AccountSnapshot
    /// Ends the session on this device only (`signOut(scope: .local)`): another device stays in.
    /// The local session is gone even when the server could not be told.
    func signOutLocal() async throws
    /// `list_child_profiles`.
    func listChildProfiles() async throws -> RPCResponse<ProfileList>
}
