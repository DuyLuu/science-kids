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
    /// SK-183 (B2): the parent types a fresh code before the account is deleted. Sent like a
    /// sign-in code to the account's own email (`signInWithOTP(shouldCreateUser: false)` →
    /// `verifyOTP(.email)`): the new session carries `amr` `otp` with its time, which
    /// `delete_my_account` checks (≤ 10 minutes). Same user, so the status does not change.
    case deleteAccount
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

    // SK-183: `error_code` of the new RPCs (ticket "Quyết định đã ghi", A1–A6).

    /// `reauth_required`: `delete_my_account` wants a code typed in the last 10 minutes.
    case reauthRequired
    /// `account_not_found`: the user of the session no longer exists (deleted on another device).
    case accountGone
    /// The server refused to refresh the account's session (deleted, or signed out everywhere);
    /// the device's session is gone (Q3: supabase-swift says `sessionMissing`).
    case sessionEnded
    /// `ticket_expired`: the merge ticket is older than its 15 minutes.
    case ticketExpired
    /// `ticket_invalid`: no such ticket, a newer ticket replaced it, or its guest is gone.
    case ticketInvalid
    /// `ticket_used`: the ticket was used another way (other mode, target or account).
    case ticketUsed
    /// `not_guest`: `create_merge_ticket` from an account, or the ticket's guest became one.
    case notGuest
    /// `needs_account`: a guest called what only an account may (merge, hide, restore, delete).
    case needsAccount
    /// `same_user`: the ticket is the account's own.
    case sameUser
    /// `not_archived`: only a hidden profile can be deleted.
    case notArchived
    /// `profile_limit`: the account has all the active profiles it may have.
    case profileLimit
    /// `child_not_found`: not one of the account's (active, for a merge target) profiles.
    case childNotFound

    // SK-185

    /// `premium_required`: the parent report is behind the paid plan (`app_config.parent_report_gate`
    /// is `premium` and the account has no Premium).
    case premiumRequired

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
        case .reauthRequired: "reauth required"
        case .accountGone: "account not found"
        case .sessionEnded: "session ended"
        case .ticketExpired: "ticket expired"
        case .ticketInvalid: "ticket invalid"
        case .ticketUsed: "ticket used"
        case .notGuest: "not a guest"
        case .needsAccount: "needs an account"
        case .sameUser: "same user"
        case .notArchived: "profile not hidden"
        case .profileLimit: "profile limit"
        case .childNotFound: "child not found"
        case .premiumRequired: "premium required"
        }
    }

    /// The `error_code` of an RPC that said `success: false`; a code the app does not know →
    /// `server(code)` (as SK-182's RPCs).
    public init(rpcCode code: String?) {
        switch code {
        case "reauth_required": self = .reauthRequired
        case "account_not_found": self = .accountGone
        case "ticket_expired": self = .ticketExpired
        case "ticket_invalid": self = .ticketInvalid
        case "ticket_used": self = .ticketUsed
        case "not_guest": self = .notGuest
        case "needs_account": self = .needsAccount
        case "same_user": self = .sameUser
        case "not_archived": self = .notArchived
        case "profile_limit": self = .profileLimit
        case "child_not_found": self = .childNotFound
        case "premium_required": self = .premiumRequired
        default: self = .server(code ?? "failed")
        }
    }

    /// The account is gone from this device's point of view: sign out and clear it (B4).
    public var meansAccountGone: Bool { self == .accountGone || self == .sessionEnded }
}

/// `data` of `list_child_profiles` (SK-182, dev): the account's active profiles, oldest first.
public struct ProfileList: Decodable, Hashable, Sendable {
    public let isGuest: Bool
    /// Active profiles the account may have (`app_config.profile_limits`); never written in the app.
    public let limit: Int
    public let profiles: [ServerChildProfile]
    /// SK-183 (A6): the account's hidden profiles. A server before SK-183 sends no key → `[]`.
    public let archived: [ServerChildProfile]

    public init(isGuest: Bool, limit: Int, profiles: [ServerChildProfile], archived: [ServerChildProfile] = []) {
        self.isGuest = isGuest
        self.limit = limit
        self.profiles = profiles
        self.archived = archived
    }

    enum CodingKeys: String, CodingKey {
        case limit, profiles, archived
        case isGuest = "is_guest"
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        isGuest = try c.decode(Bool.self, forKey: .isGuest)
        limit = try c.decode(Int.self, forKey: .limit)
        profiles = try c.decode([ServerChildProfile].self, forKey: .profiles)
        archived = try c.decodeIfPresent([ServerChildProfile].self, forKey: .archived) ?? []
    }

    /// Whether one more active profile fits (`limit` from the server).
    public var hasRoom: Bool { profiles.count < limit }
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

    // SK-183

    /// `delete_my_account()`: the session's user and everything of its children. A guest needs
    /// nothing more; an account needs a `deleteAccount` code verified in the last 10 minutes.
    func deleteMyAccount() async throws -> RPCResponse<IgnoredData>
    /// `create_merge_ticket()` with the guest's session, before the sign-in code is verified.
    func createMergeTicket() async throws -> RPCResponse<MergeTicket>
    /// `merge_guest(p_ticket, p_mode, p_target_child_id)` with the account's session.
    func mergeGuest(ticket: String, mode: MergeMode, target: UUID?) async throws -> RPCResponse<MergeResult>
    /// `archive_child_profile(p_child_id)`.
    func archiveChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile>
    /// `restore_child_profile(p_child_id)`.
    func restoreChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile>
    /// `delete_child_profile(p_child_id)` (hidden profiles only).
    func deleteChildProfile(_ id: UUID) async throws -> RPCResponse<ProfileDeletion>

    // SK-185 (contract: ticket A4, A5)

    /// `submit_usage(p_usage)`: running totals of this install per child and day (1…62 rows).
    /// Accounts only: a guest gets `needs_account` (the engine never calls it for a guest).
    func submitUsage(_ usage: [UsagePayload]) async throws -> RPCResponse<UsageSubmitResult>
    /// `get_parent_report(p_child_id, p_range)`. Reads only.
    func getParentReport(childId: UUID, range: ReportRange) async throws -> RPCResponse<ParentReport>
}

// MARK: - SK-183 payloads (contract in the ticket, A2–A6)

/// A `data` the app does not read (`delete_my_account`): decodes from anything, `null` included.
public struct IgnoredData: Decodable, Hashable, Sendable {
    public init() {}
    public init(from decoder: any Decoder) throws {}
}

/// `data` of `create_merge_ticket`: the token, given once (the server keeps its sha256), and when
/// it stops working (15 minutes).
public struct MergeTicket: Codable, Hashable, Sendable {
    public let ticket: String
    public let expiresAt: String

    public init(ticket: String, expiresAt: String) {
        self.ticket = ticket
        self.expiresAt = expiresAt
    }

    enum CodingKeys: String, CodingKey {
        case ticket
        case expiresAt = "expires_at"
    }

    /// `expires_at` as a date; `nil` when it does not parse (then the ticket is used at once and
    /// the server says whether it still works).
    public var expiry: Date? { ChildProfile.parseTimestamp(expiresAt) }
}

/// `p_mode` of `merge_guest` (ticket decision 5).
public enum MergeMode: String, Codable, Hashable, Sendable {
    /// The guest's profiles become the account's (same ids, progress with them).
    case new
    /// The guest's progress goes into one of the account's active profiles (`p_target_child_id`).
    case into
    /// Nothing moves; the guest is deleted.
    case discard
}

/// `data` of `merge_guest`.
public struct MergeResult: Decodable, Hashable, Sendable {
    public let mode: MergeMode
    /// The same ticket was already used this way (a call sent again after a lost answer).
    public let already: Bool
    public let movedProfileIds: [UUID]
    public let targetChildId: UUID?
    public let attemptsMoved: Int
    /// The account's active profiles after the merge, as `list_child_profiles` lists them.
    public let profiles: [ServerChildProfile]

    public init(mode: MergeMode, already: Bool, movedProfileIds: [UUID], targetChildId: UUID?, attemptsMoved: Int, profiles: [ServerChildProfile]) {
        self.mode = mode
        self.already = already
        self.movedProfileIds = movedProfileIds
        self.targetChildId = targetChildId
        self.attemptsMoved = attemptsMoved
        self.profiles = profiles
    }

    enum CodingKeys: String, CodingKey {
        case mode, already, profiles
        case movedProfileIds = "moved_profile_ids"
        case targetChildId = "target_child_id"
        case attemptsMoved = "attempts_moved"
    }

    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        mode = try c.decode(MergeMode.self, forKey: .mode)
        already = try c.decodeIfPresent(Bool.self, forKey: .already) ?? false
        movedProfileIds = try c.decodeIfPresent([UUID].self, forKey: .movedProfileIds) ?? []
        targetChildId = try c.decodeIfPresent(UUID.self, forKey: .targetChildId)
        attemptsMoved = try c.decodeIfPresent(Int.self, forKey: .attemptsMoved) ?? 0
        profiles = try c.decodeIfPresent([ServerChildProfile].self, forKey: .profiles) ?? []
    }
}

/// `data` of `delete_child_profile`: `{id, deleted: true}`.
public struct ProfileDeletion: Codable, Hashable, Sendable {
    public let id: UUID
    public let deleted: Bool

    public init(id: UUID, deleted: Bool = true) {
        self.id = id
        self.deleted = deleted
    }
}
