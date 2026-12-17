import Auth
import Foundation
import PostgREST

// SK-182 (B1): the parent account on Supabase Auth, email + 6-digit code, no password.
// supabase-swift 2.55.4 has every call needed (checked 17/12, ios-dev):
// `update(user: UserAttributes(email:))`, `signInWithOTP(email:shouldCreateUser:)`,
// `verifyOTP(email:token:type:)` with `.emailChange` / `.email`, `refreshSession()`,
// `signOut(scope: .local)`.
//
// The email is never logged (T2); log lines name the step and the error code only.
extension SupabaseTransport: AccountTransport {
    public func currentAccount() async -> AccountSnapshot? {
        // The stored user, no network: a refresh here would let supabase-swift drop a refused
        // session quietly, and the next sync would then make a new guest under the account's
        // profiles. The refresh happens on the next call instead (`signIn`, an RPC), where a
        // refused account session becomes `sessionEnded` (SK-183 B4). After `verifyCode` the
        // stored user is already the refreshed one.
        guard let session = auth.currentSession else { return nil }
        return Self.snapshot(session.user)
    }

    public func requestCode(email: String, purpose: CodePurpose) async throws {
        do {
            switch purpose {
            case .linkEmail:
                guard auth.currentSession != nil else { throw AccountError.noSession }
                // Supabase sends the "Change Email Address" mail; with `{{ .Token }}` in its template
                // it carries the 6-digit code (Duy, cho-duy.md mục 21).
                _ = try await auth.update(user: UserAttributes(email: email))
            case .signIn, .deleteAccount:
                // "Magic Link" mail; `shouldCreateUser: false`: an unknown email gets `otp_disabled`.
                try await auth.signInWithOTP(email: email, shouldCreateUser: false)
            }
            log.notice("account code sent (\(purpose.rawValue, privacy: .public))")
        } catch {
            let mapped = Self.accountError(error)
            log.error("account code not sent (\(purpose.rawValue, privacy: .public)): \(mapped.description, privacy: .public)")
            throw mapped
        }
    }

    public func verifyCode(email: String, code: String, purpose: CodePurpose) async throws -> AccountSnapshot {
        do {
            let type: EmailOTPType = purpose == .linkEmail ? .emailChange : .email
            let response = try await auth.verifyOTP(email: email, token: code, type: type)
            if purpose == .deleteAccount, let session = response.session {
                // SK-183: the session of this code is the one whose `amr` (`otp`, now) lets
                // `delete_my_account` through; same user, nothing to refresh.
                log.notice("account code verified (\(purpose.rawValue, privacy: .public))")
                return Self.snapshot(session.user)
            }
            // A new token, so the server's view (and the JWT's `is_anonymous`) is the account's.
            let session = try await auth.refreshSession()
            log.notice("account code verified (\(purpose.rawValue, privacy: .public))")
            return Self.snapshot(session.user)
        } catch {
            let mapped = Self.accountError(error)
            log.error("account code refused (\(purpose.rawValue, privacy: .public)): \(mapped.description, privacy: .public)")
            throw mapped
        }
    }

    public func signOutLocal() async throws {
        do {
            // supabase-swift removes the local session first, then tells the server; a network error
            // after that still leaves this device signed out, which is what matters here.
            try await auth.signOut(scope: .local)
        } catch {
            if auth.currentSession == nil {
                log.notice("signed out locally; the server was not told: \(Self.accountError(error).description, privacy: .public)")
                return
            }
            throw Self.accountError(error)
        }
        log.notice("signed out on this device")
    }

    public func listChildProfiles() async throws -> RPCResponse<ProfileList> {
        try await call("list_child_profiles")
    }

    // MARK: SK-183 (contract: ticket "Quyết định đã ghi", A2–A6)

    public func deleteMyAccount() async throws -> RPCResponse<IgnoredData> {
        try await call("delete_my_account")
    }

    public func createMergeTicket() async throws -> RPCResponse<MergeTicket> {
        // The token is never logged (T3).
        try await call("create_merge_ticket")
    }

    public func mergeGuest(ticket: String, mode: MergeMode, target: UUID?) async throws -> RPCResponse<MergeResult> {
        try await call("merge_guest", MergeParams(ticket: ticket, mode: mode, target: target))
    }

    public func archiveChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile> {
        try await call("archive_child_profile", ChildParams(childId: id))
    }

    public func restoreChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile> {
        try await call("restore_child_profile", ChildParams(childId: id))
    }

    public func deleteChildProfile(_ id: UUID) async throws -> RPCResponse<ProfileDeletion> {
        try await call("delete_child_profile", ChildParams(childId: id))
    }

    // MARK: SK-185 (contract: ticket A4, A5)

    public func submitUsage(_ usage: [UsagePayload]) async throws -> RPCResponse<UsageSubmitResult> {
        // Minutes are never logged (T3).
        try await call("submit_usage", UsageParams(usage: usage))
    }

    public func getParentReport(childId: UUID, range: ReportRange) async throws -> RPCResponse<ParentReport> {
        try await call("get_parent_report", ReportParams(childId: childId, range: range))
    }

    struct UsageParams: Encodable, Sendable {
        let usage: [UsagePayload]
        enum CodingKeys: String, CodingKey { case usage = "p_usage" }
    }

    struct ReportParams: Encodable, Sendable {
        let childId: UUID
        let range: ReportRange
        enum CodingKeys: String, CodingKey {
            case childId = "p_child_id"
            case range = "p_range"
        }

        func encode(to encoder: any Encoder) throws {
            var c = encoder.container(keyedBy: CodingKeys.self)
            try c.encode(childId.uuidString.lowercased(), forKey: .childId)
            try c.encode(range.rawValue, forKey: .range)
        }
    }

    struct MergeParams: Encodable, Sendable {
        let ticket: String
        let mode: MergeMode
        let target: UUID?
        enum CodingKeys: String, CodingKey {
            case ticket = "p_ticket"
            case mode = "p_mode"
            case target = "p_target_child_id"
        }

        func encode(to encoder: any Encoder) throws {
            var c = encoder.container(keyedBy: CodingKeys.self)
            try c.encode(ticket, forKey: .ticket)
            try c.encode(mode, forKey: .mode)
            // Sent as `null` when there is none: the call names all three parameters, so PostgREST
            // finds the one function whatever the default.
            try c.encode(target?.uuidString.lowercased(), forKey: .target)
        }
    }

    struct ChildParams: Encodable, Sendable {
        let childId: UUID
        enum CodingKeys: String, CodingKey { case childId = "p_child_id" }
    }

    static func snapshot(_ user: User) -> AccountSnapshot {
        AccountSnapshot(userId: user.id.uuidString.lowercased(), email: user.isAnonymous ? nil : user.email, isGuest: user.isAnonymous)
    }

    /// Supabase Auth error codes → what the screen says.
    /// - `otp_expired` is the answer to a wrong code as well as an old one ("Token has expired or is
    ///   invalid"): mapped to `wrongCode`; `AccountService` tells them apart by the time the code
    ///   was sent.
    static func accountError(_ error: any Error) -> AccountError {
        if let error = error as? AccountError { return error }
        if error is URLError { return .offline }
        if let error = error as? AuthError {
            guard case .api(_, let code, _, let response) = error else {
                if case .sessionMissing = error { return .noSession }
                return .server(describe(error))
            }
            switch code {
            case .otpExpired: return .wrongCode
            case .overEmailSendRateLimit, .overRequestRateLimit, .overSMSSendRateLimit: return .tooManyRequests
            case .emailExists, .identityAlreadyExists, .emailConflictIdentityNotDeletable, .userAlreadyExists: return .emailTaken
            case .otpDisabled, .userNotFound, .signupDisabled: return .noAccount
            case ErrorCode("email_address_invalid"), .validationFailed: return .invalidEmail
            case .sessionNotFound, .noAuthorization: return .noSession
            default: break
            }
            if response.statusCode == 429 { return .tooManyRequests }
            if response.statusCode >= 500 { return .server("auth HTTP \(response.statusCode)") }
            return .server("HTTP \(response.statusCode) \(code.rawValue)")
        }
        switch classify(error) {
        case .offline: return .offline
        case .notConfigured: return .notConfigured
        case .server(let reason), .auth(let reason): return .server(reason)
        case .sessionEnded: return .sessionEnded
        }
    }
}
