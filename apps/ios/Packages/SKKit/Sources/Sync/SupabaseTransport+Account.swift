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
        guard auth.currentSession != nil else { return nil }
        // `auth.session` refreshes an expired token; offline, fall back to the stored session.
        let user: User
        if let fresh = try? await auth.session.user {
            user = fresh
        } else if let stored = auth.currentSession?.user {
            user = stored
        } else {
            return nil
        }
        return Self.snapshot(user)
    }

    public func requestCode(email: String, purpose: CodePurpose) async throws {
        do {
            switch purpose {
            case .linkEmail:
                guard auth.currentSession != nil else { throw AccountError.noSession }
                // Supabase sends the "Change Email Address" mail; with `{{ .Token }}` in its template
                // it carries the 6-digit code (Duy, cho-duy.md mục 21).
                _ = try await auth.update(user: UserAttributes(email: email))
            case .signIn:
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
            _ = try await auth.verifyOTP(email: email, token: code, type: type)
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
        do {
            return try await rest.rpc("list_child_profiles").execute().value
        } catch {
            throw Self.classify(error)
        }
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
        }
    }
}
