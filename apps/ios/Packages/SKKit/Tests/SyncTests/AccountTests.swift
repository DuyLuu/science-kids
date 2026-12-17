import Auth
import Foundation
import Profiles
import Testing
@testable import Sync

// SK-182 B1, B7, B9 with a fake server: email + 6-digit code, sign-up keeps the guest's user id,
// sign-in on a second device loads the account's profiles, adding a profile asks the server
// first, sign-out is local and forgets the account's sync state.

/// Supabase as these tests want it: guests, parent accounts by email, a fixed code, profile
/// limits per kind of account, attempts stored once by id.
actor FakeAccountServer: AccountTransport {
    struct Session: Hashable, Sendable {
        var userId: String
        var email: String?
        var isGuest: Bool
    }

    var session: Session?
    /// Email → user id of the parent accounts.
    var accounts: [String: String] = [:]
    var offline = false
    var rateLimited = false
    var code = "123456"
    var guestLimit = 1
    var parentLimit = 2
    private var guests = 0
    private(set) var profiles: [String: [ServerChildProfile]] = [:]
    private(set) var rows: [UUID: AttemptPayload] = [:]
    private(set) var codeRequests: [CodePurpose] = []
    private(set) var signOuts = 0
    private(set) var listCalls = 0

    // SK-183
    struct Ticket: Hashable, Sendable {
        var guestId: String
        var expired = false
        var usedBy: String?
        var usedMode: MergeMode?
        var usedTarget: UUID?
        var result: MergeResult?
    }

    private(set) var archived: [String: [ServerChildProfile]] = [:]
    /// Users deleted on the server; a session may still name one (its JWT has not run out).
    private(set) var goneUsers: Set<String> = []
    private(set) var tickets: [String: Ticket] = [:]
    private(set) var deleteCalls = 0
    private(set) var mergeCalls = 0
    /// A `deleteAccount` code was verified (the `amr` of the session).
    private(set) var reauthed = false
    /// `delete_my_account` says `reauth_required` once even after a code (a clock off).
    var refuseReauthOnce = false
    /// The next `merge_guest` is applied but its answer is lost (offline).
    var loseNextMergeAnswer = false
    /// The stored account session can no longer be refreshed (`SyncError.sessionEnded`).
    var sessionRefused = false
    private var ticketCount = 0
    /// RPCs that reached the server (SK-183 calls and the four SK-182 ones).
    private(set) var rpcCalls = 0

    func setRefuseReauthOnce(_ value: Bool) { refuseReauthOnce = value }
    func setLoseNextMergeAnswer(_ value: Bool) { loseNextMergeAnswer = value }
    func setSessionRefused(_ value: Bool) { sessionRefused = value }
    func expireTickets() { for key in tickets.keys { tickets[key]?.expired = true } }
    /// Another device deleted `userId` (B4): its data goes, a session naming it stays here.
    func deleteElsewhere(_ userId: String) { removeUser(userId) }
    /// Another device hid a profile (H7).
    func archiveElsewhere(_ id: UUID, of userId: String) {
        guard let profile = profiles[userId]?.first(where: { $0.id == id }) else { return }
        profiles[userId]?.removeAll { $0.id == id }
        archived[userId, default: []].append(profile)
    }

    func setOffline(_ value: Bool) { offline = value }
    func setRateLimited(_ value: Bool) { rateLimited = value }
    func setParentLimit(_ value: Int) { parentLimit = value }
    func setSession(_ value: Session?) { session = value }
    func addAccount(email: String, userId: String, profiles list: [ServerChildProfile] = []) {
        accounts[email] = userId
        profiles[userId] = list
    }

    private func owner() throws -> Session {
        if offline { throw SyncError.offline("test") }
        guard let session else { throw SyncError.auth("no session") }
        if sessionRefused, !session.isGuest { throw SyncError.sessionEnded }
        return session
    }

    /// The session's user, or `account_not_found` when it was deleted.
    private func live() throws -> Session? {
        rpcCalls += 1
        let session = try owner()
        return goneUsers.contains(session.userId) ? nil : session
    }

    /// Deletes a user and its children's data. `delete_my_account` also drops its tickets; a merge
    /// deletes the guest but keeps the used ticket (no foreign key: a repeat call says `already`).
    private func removeUser(_ userId: String, dropTickets: Bool = true) {
        let ids = Set(((profiles[userId] ?? []) + (archived[userId] ?? [])).map(\.id))
        rows = rows.filter { !ids.contains($0.value.childId) }
        profiles[userId] = nil
        archived[userId] = nil
        accounts = accounts.filter { $0.value != userId }
        if dropTickets { tickets = tickets.filter { $0.value.guestId != userId && $0.value.usedBy != userId } }
        goneUsers.insert(userId)
    }

    private func limit(_ session: Session) -> Int { session.isGuest ? guestLimit : parentLimit }

    // MARK: SyncTransport

    func signIn() async throws -> String {
        if let slowSignIn { try await Task.sleep(for: slowSignIn) }
        if offline { throw SyncError.offline("test") }
        if let session, sessionRefused, !session.isGuest { throw SyncError.sessionEnded }
        if let session { return session.userId }
        guests += 1
        let made = Session(userId: "guest-\(guests)", email: nil, isGuest: true)
        session = made
        return made.userId
    }

    func createChildProfile(_ profile: ProfilePayload) async throws -> RPCResponse<ServerProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        var list = profiles[session.userId] ?? []
        if list.contains(where: { $0.id == profile.id }) {
            return RPCResponse(success: true, data: ServerProfile(id: profile.id, created: false))
        }
        guard list.count < limit(session) else { return .failure("profile_limit") }
        list.append(ServerChildProfile(
            id: profile.id, displayName: profile.displayName, avatar: profile.avatar, grade: profile.grade,
            ageGroup: "discoverer", languageMode: profile.languageMode, voiceMode: profile.voiceMode,
            timezone: profile.timezone, createdAt: "2026-12-17T02:00:00Z"
        ))
        profiles[session.userId] = list
        return RPCResponse(success: true, data: ServerProfile(id: profile.id, voiceMode: profile.voiceMode, timezone: profile.timezone, created: true))
    }

    func activeProfiles() async throws -> [ServerProfile] {
        let session = try owner()
        return (profiles[session.userId] ?? []).map(\.serverProfile)
    }

    func submitAttempts(_ attempts: [AttemptPayload]) async throws -> RPCResponse<SubmitResult> {
        guard let session = try live() else { return .failure("account_not_found") }
        // Decision 12: a hidden profile still takes attempts.
        let own = Set(((profiles[session.userId] ?? []) + (archived[session.userId] ?? [])).map(\.id))
        var results: [SubmitResult.Item] = []
        for (index, attempt) in attempts.enumerated() {
            let id = attempt.id.uuidString.lowercased()
            guard own.contains(attempt.childId) else {
                results.append(.init(index: index, id: id, status: .rejected, errorCode: "child_not_found"))
                continue
            }
            let duplicate = rows[attempt.id] != nil
            if !duplicate { rows[attempt.id] = attempt }
            results.append(.init(index: index, id: id, status: duplicate ? .duplicate : .inserted, lessonId: attempt.lessonId, xp: attempt.xp, stars: 2))
        }
        return RPCResponse(success: true, data: SubmitResult(results: results))
    }

    func getHome(childId: UUID) async throws -> RPCResponse<HomeData> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard ((profiles[session.userId] ?? []) + (archived[session.userId] ?? [])).contains(where: { $0.id == childId }) else { return .failure("child_not_found") }
        let own = rows.values.filter { $0.childId == childId }
        return RPCResponse(success: true, data: HomeData(
            today: "2026-12-17", lessons: own.map { LessonProgress(childId: childId, lessonId: $0.lessonId, stars: 2) },
            totalStars: own.count * 2, totalXP: own.map(\.xp).reduce(0, +), lastLessonId: own.first?.lessonId,
            streak: .init(studiedDays: own.isEmpty ? 0 : 1, chainStart: nil, restDays: [], studiedToday: !own.isEmpty), minutesToday: 0
        ))
    }

    // MARK: AccountTransport

    func currentAccount() async -> AccountSnapshot? {
        session.map { AccountSnapshot(userId: $0.userId, email: $0.email, isGuest: $0.isGuest) }
    }

    func requestCode(email: String, purpose: CodePurpose) async throws {
        if offline { throw AccountError.offline }
        if rateLimited { throw AccountError.tooManyRequests }
        codeRequests.append(purpose)
        switch purpose {
        case .linkEmail:
            guard session != nil else { throw AccountError.noSession }
            if accounts[email] != nil { throw AccountError.emailTaken }
        case .signIn, .deleteAccount:
            if accounts[email] == nil { throw AccountError.noAccount }
        }
    }

    func verifyCode(email: String, code: String, purpose: CodePurpose) async throws -> AccountSnapshot {
        if offline { throw AccountError.offline }
        guard code == self.code else { throw AccountError.wrongCode }
        switch purpose {
        case .linkEmail:
            guard var current = session else { throw AccountError.noSession }
            current.email = email
            current.isGuest = false
            session = current
            accounts[email] = current.userId
        case .signIn:
            guard let user = accounts[email] else { throw AccountError.noAccount }
            session = Session(userId: user, email: email, isGuest: false)
        case .deleteAccount:
            guard let user = accounts[email] else { throw AccountError.noAccount }
            session = Session(userId: user, email: email, isGuest: false)
            reauthed = true
        }
        return AccountSnapshot(userId: session!.userId, email: email, isGuest: false)
    }

    func signOutLocal() async throws {
        signOuts += 1
        session = nil
    }

    func listChildProfiles() async throws -> RPCResponse<ProfileList> {
        guard let session = try live() else { return .failure("account_not_found") }
        listCalls += 1
        return RPCResponse(success: true, data: ProfileList(
            isGuest: session.isGuest, limit: limit(session), profiles: profiles[session.userId] ?? [], archived: archived[session.userId] ?? []
        ))
    }

    // MARK: SK-183 (contract of the ticket, A2–A6)

    func deleteMyAccount() async throws -> RPCResponse<IgnoredData> {
        deleteCalls += 1
        guard let session = try live() else { return .failure("account_not_found") }
        if !session.isGuest {
            if refuseReauthOnce {
                refuseReauthOnce = false
                reauthed = false
                return .failure("reauth_required")
            }
            guard reauthed else { return .failure("reauth_required") }
        }
        removeUser(session.userId)
        reauthed = false
        return RPCResponse(success: true, data: IgnoredData())
    }

    func createMergeTicket() async throws -> RPCResponse<MergeTicket> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard session.isGuest else { return .failure("not_guest") }
        tickets = tickets.filter { $0.value.guestId != session.userId || $0.value.usedBy != nil }
        ticketCount += 1
        let token = "ticket-\(ticketCount)"
        tickets[token] = Ticket(guestId: session.userId)
        return RPCResponse(success: true, data: MergeTicket(ticket: token, expiresAt: "2026-12-17T02:15:00Z"))
    }

    func mergeGuest(ticket token: String, mode: MergeMode, target: UUID?) async throws -> RPCResponse<MergeResult> {
        mergeCalls += 1
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if mode == .into, target == nil { return .failure("invalid_input") }
        guard var ticket = tickets[token] else { return .failure("ticket_invalid") }
        if let usedBy = ticket.usedBy {
            guard usedBy == session.userId, ticket.usedMode == mode, ticket.usedTarget == target, let old = ticket.result else {
                return .failure("ticket_used")
            }
            return RPCResponse(success: true, data: MergeResult(
                mode: old.mode, already: true, movedProfileIds: old.movedProfileIds, targetChildId: old.targetChildId,
                attemptsMoved: old.attemptsMoved, profiles: profiles[session.userId] ?? []
            ))
        }
        if ticket.expired { return .failure("ticket_expired") }
        let guest = ticket.guestId
        if goneUsers.contains(guest) { return .failure("ticket_invalid") }
        if guest == session.userId { return .failure("same_user") }
        if accounts.values.contains(guest) { return .failure("not_guest") }
        let guestProfiles = profiles[guest] ?? []
        var moved: [UUID] = []
        var attemptsMoved = 0
        switch mode {
        case .new:
            guard (profiles[session.userId] ?? []).count + guestProfiles.count <= parentLimit else { return .failure("profile_limit") }
            profiles[session.userId, default: []].append(contentsOf: guestProfiles)
            profiles[guest] = []
            moved = guestProfiles.map(\.id)
            attemptsMoved = rows.values.filter { moved.contains($0.childId) }.count
        case .into:
            guard let target, (profiles[session.userId] ?? []).contains(where: { $0.id == target }) else { return .failure("child_not_found") }
            let from = Set(guestProfiles.map(\.id))
            for (id, row) in rows where from.contains(row.childId) {
                var changed = row
                changed.childId = target
                rows[id] = changed
                attemptsMoved += 1
            }
        case .discard:
            break
        }
        let result = MergeResult(
            mode: mode, already: false, movedProfileIds: moved, targetChildId: mode == .into ? target : nil,
            attemptsMoved: attemptsMoved, profiles: profiles[session.userId] ?? []
        )
        ticket.usedBy = session.userId
        ticket.usedMode = mode
        ticket.usedTarget = target
        ticket.result = result
        tickets[token] = ticket
        removeUser(guest, dropTickets: false)
        if loseNextMergeAnswer {
            loseNextMergeAnswer = false
            throw SyncError.offline("answer lost")
        }
        return RPCResponse(success: true, data: result)
    }

    func archiveChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if let hidden = archived[session.userId]?.first(where: { $0.id == id }) { return RPCResponse(success: true, data: hidden) }
        guard let profile = profiles[session.userId]?.first(where: { $0.id == id }) else { return .failure("child_not_found") }
        archiveElsewhere(id, of: session.userId)
        return RPCResponse(success: true, data: profile)
    }

    func restoreChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if let active = profiles[session.userId]?.first(where: { $0.id == id }) { return RPCResponse(success: true, data: active) }
        guard let profile = archived[session.userId]?.first(where: { $0.id == id }) else { return .failure("child_not_found") }
        guard (profiles[session.userId] ?? []).count < parentLimit else { return .failure("profile_limit") }
        archived[session.userId]?.removeAll { $0.id == id }
        profiles[session.userId, default: []].append(profile)
        return RPCResponse(success: true, data: profile)
    }

    func deleteChildProfile(_ id: UUID) async throws -> RPCResponse<ProfileDeletion> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if profiles[session.userId]?.contains(where: { $0.id == id }) == true { return .failure("not_archived") }
        guard archived[session.userId]?.contains(where: { $0.id == id }) == true else { return .failure("child_not_found") }
        archived[session.userId]?.removeAll { $0.id == id }
        rows = rows.filter { $0.value.childId != id }
        return RPCResponse(success: true, data: ProfileDeletion(id: id))
    }
    // MARK: SK-185

    /// `usage_days`: (child, local date, install) → (seconds_total, seconds_lesson), `GREATEST` per column.
    struct UsageKey: Hashable, Sendable {
        let childId: UUID
        let date: String
        let installId: UUID
    }

    private(set) var usageRows: [UsageKey: (total: Int, lesson: Int)] = [:]
    /// Each `submit_usage` call that reached the server, with its rows.
    private(set) var usageCalls: [[UsagePayload]] = []
    private(set) var reportCalls: [(UUID, ReportRange)] = []
    /// The next `submit_usage` is applied but its answer is lost (offline).
    var loseNextUsageAnswer = false
    /// `app_config.parent_report_gate`.
    var reportGate = "open"
    /// The answer of `get_parent_report` for an own profile (a minimal one when `nil`).
    var report: ParentReport?

    func setLoseNextUsageAnswer(_ value: Bool) { loseNextUsageAnswer = value }
    /// SK-185: every sign-in takes this long (a slow server before the report).
    var slowSignIn: Duration?
    func setSlowSignIn(_ value: Duration?) { slowSignIn = value }
    func setReportGate(_ value: String) { reportGate = value }
    func setReport(_ value: ParentReport?) { report = value }
    func usageTotal(childId: UUID, date: String) -> Int {
        usageRows.filter { $0.key.childId == childId && $0.key.date == date }.map(\.value.total).reduce(0, +)
    }

    func submitUsage(_ usage: [UsagePayload]) async throws -> RPCResponse<UsageSubmitResult> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        guard (1...62).contains(usage.count) else { return .failure("invalid_input") }
        usageCalls.append(usage)
        let own = Set(((profiles[session.userId] ?? []) + (archived[session.userId] ?? [])).map(\.id))
        var results: [UsageSubmitResult.Item] = []
        for (index, row) in usage.enumerated() {
            guard own.contains(row.childId) else {
                results.append(.init(index: index, status: .rejected, errorCode: "child_not_found"))
                continue
            }
            guard (0...86_400).contains(row.secondsTotal), (0...row.secondsTotal).contains(row.secondsLesson) else {
                results.append(.init(index: index, status: .rejected, errorCode: "invalid_item"))
                continue
            }
            let key = UsageKey(childId: row.childId, date: row.localDate, installId: row.installId)
            let old = usageRows[key]
            let new = (total: max(old?.total ?? 0, row.secondsTotal), lesson: max(old?.lesson ?? 0, row.secondsLesson))
            usageRows[key] = new
            results.append(.init(index: index, status: old.map { $0 == new } == true ? .unchanged : .stored))
        }
        if loseNextUsageAnswer {
            loseNextUsageAnswer = false
            throw SyncError.offline("answer lost")
        }
        return RPCResponse(success: true, data: UsageSubmitResult(results: results))
    }

    func getParentReport(childId: UUID, range: ReportRange) async throws -> RPCResponse<ParentReport> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        guard reportGate == "open" else { return .failure("premium_required") }
        guard ((profiles[session.userId] ?? []) + (archived[session.userId] ?? [])).contains(where: { $0.id == childId }) else {
            return .failure("child_not_found")
        }
        reportCalls.append((childId, range))
        return RPCResponse(success: true, data: report ?? ParentReport(
            range: range, today: "2026-12-17", from: "2026-12-11", to: "2026-12-17", days: [],
            totals: .init(), previous: .init()
        ))
    }
}

@MainActor
@Suite struct AccountServiceTests {
    nonisolated static let start = Date(timeIntervalSince1970: 1_797_472_800) // 2026-12-17 02:00 UTC

    struct Harness {
        let server = FakeAccountServer()
        let clock = TestClock(AccountServiceTests.start)
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("AccountTests-\(UUID().uuidString)")

        @MainActor func account() -> AccountService {
            let clock = clock
            return AccountService(transport: server, now: { clock.now })
        }

        @MainActor func engine(_ folder: String = "a") -> SyncEngine {
            let clock = clock
            return SyncEngine(
                transport: server, store: SyncStore(directory: directory.appendingPathComponent(folder)),
                backoff: Backoff(base: 15, cap: 120), schedulesRetries: false, now: { clock.now }
            )
        }

        func cleanUp() { try? FileManager.default.removeItem(at: directory) }
    }

    static func child(_ name: String, id: UUID = UUID()) -> ProfilePayload {
        ProfilePayload(id: id, displayName: name, avatar: "ech", grade: 3, languageMode: "bilingual", voiceMode: "both", timezone: "Asia/Ho_Chi_Minh")
    }

    static func attempt(child: UUID) -> AttemptPayload {
        AttemptPayload(
            id: UUID(), childId: child, lessonId: UUID(), contentVersion: "v1",
            startedAt: "2026-12-17T01:50:00Z", completedAt: "2026-12-17T02:00:00Z", durationS: 600, score: 6, maxScore: 6, xp: 90,
            clientCreatedAt: "2026-12-17T02:00:00Z", answers: []
        )
    }

    // MARK: Sign-up from the guest (A3, A4, A5)

    /// A3: guest with "Minh" and 3 lessons → email → right code: the status is the parent's, the
    /// user id is the guest's, Minh and the 3 lessons are still the account's on the server.
    @Test func signUpKeepsTheGuestsUserAndProgress() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        let engine = h.engine()
        let minh = Self.child("Minh")
        await engine.sync(profile: minh, history: (0..<3).map { _ in Self.attempt(child: minh.id) })
        #expect(engine.queuedCount == 0)
        let guest = try #require(engine.userId)

        let account = h.account()
        #expect(await account.refresh() == .guest(userId: guest))
        try await account.startCode(email: "  Bo.Me@Example.com ", purpose: .linkEmail)
        #expect(account.pending?.email == "bo.me@example.com")
        let snapshot = try await account.confirm(code: "123 456")
        #expect(snapshot.userId == guest)
        #expect(account.status == .parent(userId: guest, email: "bo.me@example.com"))
        #expect(account.pending == nil)

        // The next sync is the same user: nothing is linked again, nothing re-sent.
        await engine.sync(profile: minh)
        #expect(engine.userId == guest)
        #expect(engine.profileLink?.status == .linked)
        let list = try await account.listProfiles()
        #expect(list.isGuest == false)
        #expect(list.limit == 2)
        #expect(list.profiles.map(\.id) == [minh.id])
        #expect(await h.server.rows.count == 3)
    }

    /// A4: a wrong code → `wrongCode`, the email stays, the right code then works. A code refused
    /// after it has lived its hour → `expiredCode`.
    @Test func wrongAndExpiredCodes() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        _ = try await h.server.signIn()
        let account = h.account()
        try await account.startCode(email: "a@b.vn", purpose: .linkEmail)
        await #expect(throws: AccountError.wrongCode) { try await account.confirm(code: "000000") }
        await #expect(throws: AccountError.wrongCode) { try await account.confirm(code: "12") }
        #expect(account.pending?.email == "a@b.vn", "the email is kept for another try")

        h.clock.advance(AccountService.defaultCodeLifetime + 1)
        await #expect(throws: AccountError.expiredCode) { try await account.confirm(code: "999999") }
        #expect(account.pending != nil, "Gửi lại stays possible")
    }

    /// A4: "Gửi lại" is locked for 60 s with a countdown; asking again sooner makes no call.
    @Test func resendWaitsSixtySeconds() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        _ = try await h.server.signIn()
        let account = h.account()
        try await account.startCode(email: "a@b.vn", purpose: .linkEmail)
        #expect(account.resendCountdown() == 60)
        h.clock.advance(20.5)
        #expect(account.resendCountdown() == 40)
        #expect(account.resendAvailableAt != nil)
        await #expect(throws: AccountError.tooManyRequests) { try await account.resendCode() }
        await #expect(throws: AccountError.tooManyRequests) { try await account.startCode(email: "A@B.vn", purpose: .linkEmail) }
        #expect(await h.server.codeRequests.count == 1)

        h.clock.advance(40)
        #expect(account.resendCountdown() == 0)
        try await account.resendCode()
        #expect(await h.server.codeRequests.count == 2)
        #expect(account.resendCountdown() == 60, "the wait starts again")
    }

    /// A4: offline → `offline`, the pending email is kept (confirm) or none is made (start).
    /// The server's rate limit → `tooManyRequests`.
    @Test func offlineAndRateLimit() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        _ = try await h.server.signIn()
        let account = h.account()
        await h.server.setOffline(true)
        await #expect(throws: AccountError.offline) { try await account.startCode(email: "a@b.vn", purpose: .linkEmail) }
        #expect(account.pending == nil)
        await h.server.setOffline(false)
        try await account.startCode(email: "a@b.vn", purpose: .linkEmail)
        await h.server.setOffline(true)
        await #expect(throws: AccountError.offline) { try await account.confirm(code: "123456") }
        #expect(account.pending?.email == "a@b.vn")

        await h.server.setOffline(false)
        await h.server.setRateLimited(true)
        await #expect(throws: AccountError.tooManyRequests) { try await account.startCode(email: "c@d.vn", purpose: .linkEmail) }
    }

    /// A5: sign-up with an email that has an account → `emailTaken`; sign-in with an unknown one →
    /// `noAccount`. A malformed email makes no call.
    @Test func takenUnknownAndMalformedEmails() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        _ = try await h.server.signIn()
        await h.server.addAccount(email: "taken@b.vn", userId: "parent-1")
        let account = h.account()
        await #expect(throws: AccountError.emailTaken) { try await account.startCode(email: "taken@b.vn", purpose: .linkEmail) }
        await #expect(throws: AccountError.noAccount) { try await account.startCode(email: "new@b.vn", purpose: .signIn) }
        for bad in ["", "abc", "a@b", "@b.vn", "a b@c.vn", "a@.vn", "a@b."] {
            await #expect(throws: AccountError.invalidEmail) { try await account.startCode(email: bad, purpose: .signIn) }
        }
        #expect(await h.server.codeRequests.count == 2)
        #expect(AccountService.normalizedEmail(" Me@Mail.COM ") == "me@mail.com")
    }

    @Test func noServerInTheBuild() async {
        let account = AccountService(transport: nil)
        #expect(!account.isAvailable)
        await #expect(throws: AccountError.notConfigured) { try await account.startCode(email: "a@b.vn", purpose: .signIn) }
        #expect(await account.refresh() == .unknown)
    }

    // MARK: Second device (A7, A8, A9)

    /// A7: a new device signs in → the account's two profiles come down in order, each is linked
    /// and its `get_home` kept; an attempt played there goes to the right child.
    @Test func secondDeviceLoadsTheProfilesAndTheirHomes() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        // Device 1: guest Minh, signs up, adds Su (server first).
        let one = h.engine("one")
        let minh = Self.child("Minh")
        let su = Self.child("Su")
        await one.sync(profile: minh, history: [Self.attempt(child: minh.id)])
        let account1 = h.account()
        await account1.refresh()
        try await account1.startCode(email: "p@b.vn", purpose: .linkEmail)
        try await account1.confirm(code: "123456")
        #expect(await one.createProfileNow(su) == .created(ServerProfile(id: su.id, voiceMode: "both", timezone: "Asia/Ho_Chi_Minh", created: true)))

        // Device 2 (another sync folder, the same server; a new device has no session).
        await h.server.setSession(nil)
        let two = h.engine("two")
        let account2 = h.account()
        #expect(await account2.refresh() == .signedOut)
        try await account2.startCode(email: "P@B.vn", purpose: .signIn)
        let snapshot = try await account2.confirm(code: "123456")
        let list = try await account2.listProfiles()
        #expect(list.profiles.map(\.displayName) == ["Minh", "Su"])
        #expect(list.profiles.first?.childProfile.id == minh.id)
        two.adopt(list.profiles.map(\.serverProfile), userId: snapshot.userId)
        for profile in list.profiles { #expect(await two.fetchHome(childId: profile.id)) }
        #expect(two.cachedHome(childId: minh.id)?.totalStars == 2)
        #expect(two.cachedHome(childId: su.id)?.totalStars == 0)

        // A8: device 2 plays Su; the attempt goes under Su, nothing under Minh changes.
        let played = Self.attempt(child: su.id)
        await two.sync(profile: su, history: [played])
        #expect(two.queuedCount == 0)
        #expect(await h.server.rows[played.id]?.childId == su.id)
        #expect(await h.server.rows.values.filter { $0.childId == minh.id }.count == 1)
        #expect(two.home?.totalStars == 2, "Su's own Home")
    }

    /// A9: the profile file is gone but the Keychain keeps the account's session: the profiles
    /// come back from the server; syncing them makes no new profile and no `profile_limit`.
    @Test func reinstallWithTheAccountSessionRestores() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        let minh = Self.child("Minh")
        let su = Self.child("Su")
        let list = [minh, su].map {
            ServerChildProfile(id: $0.id, displayName: $0.displayName, avatar: $0.avatar, grade: 3, ageGroup: "discoverer", languageMode: "bilingual", voiceMode: "both", timezone: "Asia/Ho_Chi_Minh", createdAt: "2026-12-17T02:00:00Z")
        }
        await h.server.addAccount(email: "p@b.vn", userId: "parent-1", profiles: list)
        await h.server.setSession(.init(userId: "parent-1", email: "p@b.vn", isGuest: false))

        let account = h.account()
        #expect(await account.refresh() == .parent(userId: "parent-1", email: "p@b.vn"))
        let engine = h.engine()
        let restored = try await account.listProfiles()
        engine.adopt(restored.profiles.map(\.serverProfile), userId: "parent-1")
        await engine.sync(profile: minh)
        #expect(engine.profileLink?.status == .linked)
        #expect(engine.phase == .synced)
        #expect(await h.server.profiles["parent-1"]?.count == 2)
    }

    // MARK: Adding a profile (A11, A12)

    /// A12: offline → `offline`, nothing linked; the account full → `limitReached`. A11: the
    /// server's limit is read, not written in the app (limit 3 → a third profile is taken).
    @Test func addingAProfileAsksTheServerFirst() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        await h.server.addAccount(email: "p@b.vn", userId: "parent-1")
        await h.server.setSession(.init(userId: "parent-1", email: "p@b.vn", isGuest: false))
        let engine = h.engine()
        let minh = Self.child("Minh")
        let su = Self.child("Su")
        let ba = Self.child("Ba")
        #expect(await engine.createProfileNow(minh) != .offline)

        await h.server.setOffline(true)
        #expect(await engine.createProfileNow(su) == .offline)
        await h.server.setOffline(false)
        guard case .created = await engine.createProfileNow(su) else { Issue.record("Su not made"); return }
        #expect(await engine.createProfileNow(ba) == .limitReached)
        #expect(await h.server.profiles["parent-1"]?.count == 2, "no ghost profile")
        guard case .created(let again) = await engine.createProfileNow(su) else { Issue.record("Su again"); return }
        #expect(again.created == false, "same id again: idempotent, not profile_limit")

        await h.server.setParentLimit(3)
        let account = h.account()
        #expect(try await account.listProfiles().limit == 3)
        guard case .created = await engine.createProfileNow(ba) else { Issue.record("Ba not made with limit 3"); return }
    }

    /// A2 on the server's side: a guest cannot get a second profile.
    @Test func aGuestHasOneProfile() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        let engine = h.engine()
        await engine.sync(profile: Self.child("Minh"))
        #expect(await engine.createProfileNow(Self.child("Su")) == .limitReached)
        #expect(await SyncEngine(transport: nil, store: SyncStore(directory: h.directory.appendingPathComponent("off"))).createProfileNow(Self.child("X")) == .notConfigured)
    }

    // MARK: Sign-out (A13, A14, A15)

    /// A14: offline with 2 attempts waiting → `sendEverything` says 2 (the app asks). A13: online,
    /// nothing waits → sign-out is local, the sync files go. A15: the next sync is a new guest
    /// and links the next profile again.
    @Test func signOutSendsFirstThenForgets() async throws {
        let h = Harness()
        defer { h.cleanUp() }
        let engine = h.engine()
        let minh = Self.child("Minh")
        await engine.sync(profile: minh)
        let account = h.account()
        await account.refresh()
        try await account.startCode(email: "p@b.vn", purpose: .linkEmail)
        try await account.confirm(code: "123456")
        let parent = try #require(account.userId)

        await h.server.setOffline(true)
        await engine.attemptFinished(Self.attempt(child: minh.id))
        await engine.attemptFinished(Self.attempt(child: minh.id))
        #expect(await engine.sendEverything() == 2)
        #expect(engine.queuedCount(childId: minh.id) == 2)
        #expect(engine.queuedCount(childId: UUID()) == 0)

        await h.server.setOffline(false)
        #expect(await engine.sendEverything() == 0)
        let installBefore = engine.installId
        try await account.signOut()
        await engine.resetForSignOut()
        #expect(await h.server.signOuts == 1)
        #expect(account.status == .signedOut)
        #expect(!FileManager.default.fileExists(atPath: h.directory.appendingPathComponent("a").path))
        #expect(engine.queuedCount == 0)
        #expect(engine.userId == nil)
        #expect(engine.installId != installBefore)
        #expect(engine.cachedHome(childId: minh.id) == nil)

        let next = Self.child("Na")
        await engine.sync(profile: next)
        let newGuest = try #require(engine.userId)
        #expect(newGuest != parent)
        #expect(newGuest.hasPrefix("guest-"))
        #expect(engine.profileLink?.status == .linked)
    }

    /// A user change seen by `adopt` (sign-in to another account) drops the old links.
    @Test func adoptingForAnotherUserDropsOldLinks() async {
        let h = Harness()
        defer { h.cleanUp() }
        let engine = h.engine()
        let minh = Self.child("Minh")
        let played = Self.attempt(child: minh.id)
        await engine.sync(profile: minh, history: [played])
        #expect(engine.isAcknowledged(played.id))
        let other = UUID()
        engine.adopt([ServerProfile(id: other)], userId: "parent-9")
        #expect(engine.userId == "parent-9")
        #expect(!engine.isAcknowledged(played.id))
        #expect(engine.cachedHome(childId: minh.id) == nil)
    }
}

// MARK: - Pieces

@Suite struct AccountPiecesTests {
    /// `list_child_profiles` as dev wrote it (`50_rpc.sql`), decoded; unknown values fall back.
    @Test func profileListDecodes() throws {
        let json = """
        {"success": true, "error_code": null, "error": null, "data": {"is_guest": false, "limit": 2, "profiles": [
          {"id": "8f0c2f7e-3c1b-4a55-9a51-6f2a8c0d1e11", "display_name": "Minh", "avatar": "ech", "grade": 3,
           "age_group": "discoverer", "language_mode": "en_first", "voice_mode": "en", "timezone": "Asia/Ho_Chi_Minh",
           "locked_reason": null, "created_at": "2026-12-17T02:00:00Z", "archived_at": null},
          {"id": "1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00", "display_name": "Su", "avatar": "meo", "grade": 1,
           "age_group": "galaxy", "language_mode": "klingon", "voice_mode": "x", "timezone": "Asia/Ho_Chi_Minh",
           "locked_reason": null, "created_at": "2026-12-17T03:00:00.123Z", "archived_at": null}
        ]}}
        """
        let response = try JSONDecoder().decode(RPCResponse<ProfileList>.self, from: Data(json.utf8))
        let list = try #require(response.data)
        #expect(!list.isGuest)
        #expect(list.limit == 2)
        let minh = list.profiles[0].childProfile
        #expect(minh.displayName == "Minh")
        #expect(minh.languageMode == .enFirst)
        #expect(minh.voiceMode == .en)
        #expect(minh.createdAt == Date(timeIntervalSince1970: 1_797_472_800)) // 2026-12-17T02:00:00Z
        let su = list.profiles[1].childProfile
        #expect(su.ageGroup == .explorer, "unknown group → from the grade")
        #expect(su.languageMode == .bilingual)
        #expect(su.voiceMode == .both)
        #expect(su.id == UUID(uuidString: "1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00"))
    }

    static func api(_ code: String, status: Int) -> AuthError {
        .api(
            message: "test", errorCode: ErrorCode(code), underlyingData: Data(),
            underlyingResponse: HTTPURLResponse(url: URL(string: "https://example.invalid")!, statusCode: status, httpVersion: nil, headerFields: nil)!
        )
    }

    /// Supabase Auth's error codes → what the screens say (A4, A5).
    @Test func authErrorsMapToScreens() {
        let table: [(String, Int, AccountError)] = [
            ("otp_expired", 403, .wrongCode),
            ("over_email_send_rate_limit", 429, .tooManyRequests),
            ("over_request_rate_limit", 429, .tooManyRequests),
            ("something_new", 429, .tooManyRequests),
            ("email_exists", 422, .emailTaken),
            ("user_already_exists", 422, .emailTaken),
            ("otp_disabled", 422, .noAccount),
            ("user_not_found", 404, .noAccount),
            ("email_address_invalid", 400, .invalidEmail),
            ("validation_failed", 400, .invalidEmail),
            ("session_not_found", 403, .noSession),
        ]
        for (code, status, expected) in table {
            #expect(SupabaseTransport.accountError(Self.api(code, status: status)) == expected, "\(code)")
        }
        #expect(SupabaseTransport.accountError(Self.api("unexpected_failure", status: 500)) == .server("auth HTTP 500"))
        #expect(SupabaseTransport.accountError(URLError(.notConnectedToInternet)) == .offline)
        #expect(SupabaseTransport.accountError(AuthError.sessionMissing) == .noSession)
        #expect(SupabaseTransport.accountError(AccountError.emailTaken) == .emailTaken)
    }
}
