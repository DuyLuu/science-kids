import Foundation
import Observation
import os

/// The parent account on the device (SK-182, B1): guest or signed in, and the two code flows.
///
/// - Sign-up from the guest: `startCode(email:purpose: .linkEmail)` → `confirm(code:)`. The guest's
///   user id stays, so the profile and its progress go with it; nothing is copied.
/// - Sign-in: `startCode(email:purpose: .signIn)` → `confirm(code:)`. The app then loads the
///   account's profiles (`listProfiles()`).
/// - A code can be asked for again `resendInterval` (60 s) after the last one (`resendAvailableAt`).
/// - The server says `otp_expired` for a wrong code and for an old one; a code refused after
///   `codeLifetime` since it was sent is reported `expiredCode`, before that `wrongCode`.
/// - `signOut()` ends the session on this device only. Sending the queue and removing the
///   account's files is the app's part (`AppModel.signOut`), before and after this call.
@MainActor
@Observable
public final class AccountService {
    public enum Status: Hashable, Sendable {
        /// Not read yet, or no server in this build.
        case unknown
        /// No session on the device (before the first profile, after sign-out).
        case signedOut
        case guest(userId: String)
        case parent(userId: String, email: String)
    }

    /// A code on its way: which email, what for, when it was sent.
    public struct PendingCode: Hashable, Sendable {
        public let email: String
        public let purpose: CodePurpose
        public let sentAt: Date
    }

    public private(set) var status: Status = .unknown
    public private(set) var pending: PendingCode?
    /// Set while a call is under way (screens disable their button).
    public private(set) var isBusy = false

    /// Wait between two codes (B1: "Gửi lại mã sau 60 giây").
    public static let defaultResendInterval: TimeInterval = 60
    /// How long a code lives: Supabase Auth "Email OTP Expiration", 3600 s by default. Only used
    /// to tell an old code from a wrong one.
    public static let defaultCodeLifetime: TimeInterval = 3600

    @ObservationIgnored private let transport: (any AccountTransport)?
    @ObservationIgnored private let now: @Sendable () -> Date
    @ObservationIgnored public let resendInterval: TimeInterval
    @ObservationIgnored public let codeLifetime: TimeInterval
    @ObservationIgnored private let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "account")

    public init(
        transport: (any AccountTransport)?,
        resendInterval: TimeInterval = AccountService.defaultResendInterval,
        codeLifetime: TimeInterval = AccountService.defaultCodeLifetime,
        now: @escaping @Sendable () -> Date = { Date() }
    ) {
        self.transport = transport
        self.resendInterval = resendInterval
        self.codeLifetime = codeLifetime
        self.now = now
    }

    public var isAvailable: Bool { transport != nil }
    public var isParent: Bool { if case .parent = status { true } else { false } }
    public var isGuest: Bool { if case .guest = status { true } else { false } }
    public var email: String? { if case .parent(_, let email) = status { email } else { nil } }
    public var userId: String? {
        switch status {
        case .guest(let id), .parent(let id, _): id
        case .unknown, .signedOut: nil
        }
    }

    /// Reads the session in the Keychain.
    @discardableResult
    public func refresh() async -> Status {
        guard let transport else { return status }
        status = Self.status(await transport.currentAccount())
        return status
    }

    // MARK: Codes

    /// When the next code may be asked for; `nil`: now.
    public var resendAvailableAt: Date? {
        guard let pending else { return nil }
        let next = pending.sentAt.addingTimeInterval(resendInterval)
        return next > now() ? next : nil
    }

    /// Whole seconds left before "Gửi lại" works (0: it works now).
    public func resendCountdown(at date: Date? = nil) -> Int {
        guard let pending else { return 0 }
        let left = pending.sentAt.addingTimeInterval(resendInterval).timeIntervalSince(date ?? now())
        return left > 0 ? Int(left.rounded(.up)) : 0
    }

    /// Sends a code to `email`. The email is trimmed and lower-cased; a malformed one is refused
    /// here without a call. Asking again for the same email and purpose before `resendInterval`
    /// throws `tooManyRequests` without a call.
    public func startCode(email raw: String, purpose: CodePurpose) async throws(AccountError) {
        guard let transport else { throw .notConfigured }
        guard let email = Self.normalizedEmail(raw) else { throw .invalidEmail }
        if let pending, pending.email == email, pending.purpose == purpose, resendAvailableAt != nil {
            throw .tooManyRequests
        }
        isBusy = true
        defer { isBusy = false }
        do {
            try await transport.requestCode(email: email, purpose: purpose)
        } catch {
            throw Self.mapped(error)
        }
        pending = PendingCode(email: email, purpose: purpose, sentAt: now())
    }

    /// "Gửi lại mã": the same email and purpose again, once the wait is over.
    public func resendCode() async throws(AccountError) {
        guard let pending else { throw .noSession }
        if resendAvailableAt != nil { throw .tooManyRequests }
        try await startCode(email: pending.email, purpose: pending.purpose)
    }

    /// Checks the code of the pending email. On success the status is the parent's and the pending
    /// code is cleared; on failure the email stays, so the parent can type the code again (A4).
    @discardableResult
    public func confirm(code raw: String) async throws(AccountError) -> AccountSnapshot {
        guard let transport else { throw .notConfigured }
        guard let pending else { throw .noSession }
        let code = raw.filter(\.isNumber)
        guard code.count == 6 else { throw .wrongCode }
        isBusy = true
        defer { isBusy = false }
        let snapshot: AccountSnapshot
        do {
            snapshot = try await transport.verifyCode(email: pending.email, code: code, purpose: pending.purpose)
        } catch {
            var mapped = Self.mapped(error)
            if mapped == .wrongCode, now().timeIntervalSince(pending.sentAt) >= codeLifetime { mapped = .expiredCode }
            throw mapped
        }
        self.pending = nil
        status = Self.status(snapshot)
        log.notice("account verified (\(pending.purpose.rawValue, privacy: .public))")
        return snapshot
    }

    /// Drops the pending code (the parent went back to the email step).
    public func cancelCode() {
        pending = nil
    }

    // MARK: Profiles, sign-out

    /// `list_child_profiles`. A call that does not get through → `offline`; `success: false` →
    /// `server(code)`.
    public func listProfiles() async throws(AccountError) -> ProfileList {
        guard let transport else { throw .notConfigured }
        let response: RPCResponse<ProfileList>
        do {
            response = try await transport.listChildProfiles()
        } catch {
            throw Self.mapped(error)
        }
        guard response.success, let list = response.data else {
            throw .server(response.errorCode ?? "failed")
        }
        return list
    }

    /// Ends the session on this device (`scope: .local`). The status becomes `signedOut`; the next
    /// sync starts a new guest (A15).
    public func signOut() async throws(AccountError) {
        guard let transport else { throw .notConfigured }
        isBusy = true
        defer { isBusy = false }
        do {
            try await transport.signOutLocal()
        } catch {
            throw Self.mapped(error)
        }
        pending = nil
        status = .signedOut
    }

    // MARK: Helpers

    static func status(_ snapshot: AccountSnapshot?) -> Status {
        guard let snapshot else { return .signedOut }
        if snapshot.isGuest { return .guest(userId: snapshot.userId) }
        return .parent(userId: snapshot.userId, email: snapshot.email ?? "")
    }

    static func mapped(_ error: any Error) -> AccountError {
        if let error = error as? AccountError { return error }
        if let error = error as? SyncError {
            switch error {
            case .offline: return .offline
            case .notConfigured: return .notConfigured
            case .server(let reason), .auth(let reason): return .server(reason)
            }
        }
        return .server(String(describing: type(of: error)))
    }

    /// Trimmed, lower case, one `@` with something on both sides and a dot in the domain; `nil`
    /// otherwise. The server checks for real.
    public static func normalizedEmail(_ raw: String) -> String? {
        let email = raw.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        let parts = email.split(separator: "@", omittingEmptySubsequences: false)
        guard parts.count == 2, !parts[0].isEmpty, email.count <= 254,
              !email.contains(where: \.isWhitespace) else { return nil }
        let domain = parts[1]
        guard let dot = domain.lastIndex(of: "."), dot != domain.startIndex,
              domain.index(after: dot) != domain.endIndex else { return nil }
        return email
    }
}
