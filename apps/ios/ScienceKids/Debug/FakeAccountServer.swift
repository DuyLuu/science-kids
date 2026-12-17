#if DEBUG
import Foundation
import Profiles
import Sync

/// SK-182 (B12): the server of the account UI tests, `-SKFakeAccount YES`. Debug builds only;
/// Release never has it. Kept in `Application Support/debug-fake-account.json` so a relaunch inside
/// a test sees the same accounts (the second launch opens "Ai đang học?").
///
/// - Guests (one profile) and parent accounts by email (two profiles, `parentLimit`).
/// - The right code is always `123456`. `000000` → expired code, `111111` → no internet, any other
///   six digits → wrong code.
/// - Email `offline@example.com` → no internet when sending; `busy@example.com` → too many tries.
/// - Seeded: `family@example.com` (user `parent-family`) with Lan (grade 2) and Bin (grade 1): full
///   at the limit 2. SK-183: `full@example.com` with Hoa and Nam (full, as the ticket names it),
///   `one@example.com` with Mai (room for one more) and
///   `empty@example.com` with no profile (a merge goes straight to `new`).
/// - Attempts are stored once by id, only for the account's own profiles.
/// - SK-185: `submit_usage` (`GREATEST` per child, day and install) and `get_parent_report` from
///   the attempts, usage and a seed (`FakeReportBuilder`: Lan has 7 days of numbers, Bin none);
///   `-SKFakeReportGate premium` closes the gate (`premium_required`); `-SKFakeAccountFail
///   reportOffline` makes the first report call fail offline, `usageOffline` every usage call,
///   `reportGone` deletes the signed-in user when the report is asked for (`account_not_found`, R6).
/// - SK-183: deleting (the account needs a `deleteAccount` code first; `222222` verifies but
///   the deletion then says `reauth_required`), merge tickets and `merge_guest` (three modes,
///   `already` on a repeat), hiding / restoring / deleting a profile, users gone on the server
///   (`account_not_found`). Launch flags in `LaunchOptions.fakeAccount*`.
actor FakeAccountServer: AccountTransport {
    static let fileName = "debug-fake-account.json"
    static let rightCode = "123456"
    static let familyEmail = "family@example.com"
    static let oneEmail = "one@example.com"
    static let emptyEmail = "empty@example.com"
    static let fullEmail = "full@example.com"
    /// Verifies a deletion code but the deletion says `reauth_required` (as a code older than 10 min).
    static let staleCode = "222222"

    struct Ticket: Codable, Hashable {
        var guestId: String
        var expired = false
        var usedBy: String?
        var usedMode: String?
        var usedTarget: UUID?
        var movedIds: [UUID] = []
        var attemptsMoved = 0
    }

    struct Session: Codable, Hashable {
        var userId: String
        var email: String?
        var isGuest: Bool
    }

    struct State: Codable {
        var session: Session?
        var accounts: [String: String] = [:]
        var profiles: [String: [ServerChildProfile]] = [:]
        var rows: [String: AttemptPayload] = [:]
        var guests = 0
        var guestLimit = 1
        var parentLimit = 2
        // SK-183
        var archived: [String: [ServerChildProfile]] = [:]
        var goneUsers: Set<String> = []
        var tickets: [String: Ticket] = [:]
        var ticketCount = 0
        var reauthed = false
        var staleReauth = false
        var refused = false
        // SK-185: `usage_days`, "child|date|install" → [seconds_total, seconds_lesson].
        var usage: [String: [Int]] = [:]

        static func seeded() -> State {
            var state = State()
            state.accounts[FakeAccountServer.familyEmail] = "parent-family"
            state.profiles["parent-family"] = [
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a001", name: "Lan", avatar: "meo", grade: 2, group: "discoverer"),
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a002", name: "Bin", avatar: "ga", grade: 1, group: "explorer"),
            ]
            state.accounts[FakeAccountServer.oneEmail] = "parent-one"
            state.profiles["parent-one"] = [
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a003", name: "Mai", avatar: "meo", grade: 3, group: "discoverer"),
            ]
            state.accounts[FakeAccountServer.fullEmail] = "parent-full"
            state.profiles["parent-full"] = [
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a004", name: "Hoa", avatar: "meo", grade: 4, group: "discoverer"),
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a005", name: "Nam", avatar: "ga", grade: 2, group: "discoverer"),
            ]
            state.accounts[FakeAccountServer.emptyEmail] = "parent-empty"
            state.profiles["parent-empty"] = []
            return state
        }

        static func profile(_ id: String, name: String, avatar: String, grade: Int, group: String) -> ServerChildProfile {
            ServerChildProfile(
                id: UUID(uuidString: id)!, displayName: name, avatar: avatar, grade: grade, ageGroup: group,
                languageMode: "bilingual", voiceMode: "both", timezone: "Asia/Ho_Chi_Minh", createdAt: "2026-12-01T02:00:00Z"
            )
        }
    }

    private let url: URL
    private var state: State
    private var failures: Set<String>
    /// SK-185: `app_config.parent_report_gate` for this launch (`-SKFakeReportGate premium`).
    private let reportGate: String

    init(
        directory: URL, reset: Bool, goneAtLaunch: Bool = false, refusedAtLaunch: Bool = false, failures: Set<String> = [],
        reportGate: String = "open"
    ) {
        url = directory.appendingPathComponent(Self.fileName)
        self.failures = failures
        self.reportGate = reportGate
        if reset { try? FileManager.default.removeItem(at: url) }
        if let data = try? Data(contentsOf: url), let saved = try? JSONDecoder().decode(State.self, from: data) {
            state = saved
        } else {
            state = .seeded()
        }
        if goneAtLaunch, let user = state.session?.userId {
            // Deleted on another device: the data goes, this device's session still names it.
            Self.remove(user, from: &state, dropTickets: true)
        }
        if refusedAtLaunch, state.session?.isGuest == false { state.refused = true }
        if failures.contains("reauth") { state.staleReauth = true }
        try? JSONEncoder().encode(state).write(to: url, options: [.atomic])
    }

    private static func remove(_ userId: String, from state: inout State, dropTickets: Bool) {
        let ids = Set(((state.profiles[userId] ?? []) + (state.archived[userId] ?? [])).map(\.id))
        state.rows = state.rows.filter { !ids.contains($0.value.childId) }
        state.usage = state.usage.filter { entry in !ids.contains { entry.key.hasPrefix($0.uuidString.lowercased()) } }
        state.profiles[userId] = nil
        state.archived[userId] = nil
        state.accounts = state.accounts.filter { $0.value != userId }
        if dropTickets { state.tickets = state.tickets.filter { $0.value.guestId != userId && $0.value.usedBy != userId } }
        state.goneUsers.insert(userId)
    }

    /// The session's user, or `nil` when it was deleted on the server (`account_not_found`).
    private func live() throws -> Session? {
        let session = try owner()
        return state.goneUsers.contains(session.userId) ? nil : session
    }

    private func save() {
        try? JSONEncoder().encode(state).write(to: url, options: [.atomic])
    }

    private func owner() throws -> Session {
        guard let session = state.session else { throw SyncError.auth("no session") }
        if state.refused, !session.isGuest { throw SyncError.sessionEnded }
        return session
    }

    private func limit(_ session: Session) -> Int { session.isGuest ? state.guestLimit : state.parentLimit }

    // MARK: SyncTransport

    func signIn() async throws -> String {
        if let session = state.session, state.refused, !session.isGuest {
            state.session = nil
            state.refused = false
            save()
            throw SyncError.sessionEnded
        }
        if let session = state.session { return session.userId }
        state.guests += 1
        let made = Session(userId: "guest-\(state.guests)", email: nil, isGuest: true)
        state.session = made
        save()
        return made.userId
    }

    func createChildProfile(_ profile: ProfilePayload) async throws -> RPCResponse<ServerProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        var list = state.profiles[session.userId] ?? []
        if list.contains(where: { $0.id == profile.id }) {
            return RPCResponse(success: true, data: ServerProfile(id: profile.id, voiceMode: profile.voiceMode, timezone: profile.timezone, created: false))
        }
        guard list.count < limit(session) else { return .failure("profile_limit", "fake") }
        list.append(ServerChildProfile(
            id: profile.id, displayName: profile.displayName, avatar: profile.avatar, grade: profile.grade,
            ageGroup: (Grade.ageGroup(for: profile.grade) ?? .discoverer).rawValue, languageMode: profile.languageMode,
            voiceMode: profile.voiceMode, timezone: profile.timezone, createdAt: AttemptPayload.timestamp(Date())
        ))
        state.profiles[session.userId] = list
        save()
        return RPCResponse(success: true, data: ServerProfile(id: profile.id, voiceMode: profile.voiceMode, timezone: profile.timezone, created: true))
    }

    func activeProfiles() async throws -> [ServerProfile] {
        (state.profiles[try owner().userId] ?? []).map(\.serverProfile)
    }

    func submitAttempts(_ attempts: [AttemptPayload]) async throws -> RPCResponse<SubmitResult> {
        guard let session = try live() else { return .failure("account_not_found") }
        let own = Set(((state.profiles[session.userId] ?? []) + (state.archived[session.userId] ?? [])).map(\.id))
        var results: [SubmitResult.Item] = []
        for (index, attempt) in attempts.enumerated() {
            let id = attempt.id.uuidString.lowercased()
            guard own.contains(attempt.childId) else {
                results.append(.init(index: index, id: id, status: .rejected, errorCode: "child_not_found"))
                continue
            }
            let duplicate = state.rows[id] != nil
            state.rows[id] = attempt
            results.append(.init(index: index, id: id, status: duplicate ? .duplicate : .inserted, lessonId: attempt.lessonId, xp: attempt.xp, stars: attempt.score * 3 >= attempt.maxScore * 2 ? 2 : 1))
        }
        save()
        return RPCResponse(success: true, data: SubmitResult(results: results))
    }

    func getHome(childId: UUID) async throws -> RPCResponse<HomeData> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard ((state.profiles[session.userId] ?? []) + (state.archived[session.userId] ?? [])).contains(where: { $0.id == childId }) else { return .failure("child_not_found") }
        let own = state.rows.values.filter { $0.childId == childId }
        var best: [UUID: Int] = [:]
        for row in own { best[row.lessonId] = max(best[row.lessonId] ?? 0, row.score * 3 >= row.maxScore * 2 ? 2 : 1) }
        let today = localToday()
        return RPCResponse(success: true, data: HomeData(
            today: today, lessons: best.map { LessonProgress(childId: childId, lessonId: $0.key, stars: $0.value) },
            totalStars: best.values.reduce(0, +), totalXP: own.map(\.xp).reduce(0, +), lastLessonId: own.first?.lessonId,
            streak: nil, minutesToday: 0
        ))
    }

    private func localToday() -> String {
        let formatter = DateFormatter()
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = TimeZone(identifier: "Asia/Ho_Chi_Minh")
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter.string(from: Date())
    }

    // MARK: AccountTransport

    func currentAccount() async -> AccountSnapshot? {
        state.session.map { AccountSnapshot(userId: $0.userId, email: $0.email, isGuest: $0.isGuest) }
    }

    func requestCode(email: String, purpose: CodePurpose) async throws {
        if email == "offline@example.com" { throw AccountError.offline }
        if email == "busy@example.com" { throw AccountError.tooManyRequests }
        switch purpose {
        case .linkEmail:
            guard state.session != nil else { throw AccountError.noSession }
            if state.accounts[email] != nil { throw AccountError.emailTaken }
        case .signIn, .deleteAccount:
            if state.accounts[email] == nil { throw AccountError.noAccount }
        }
    }

    func verifyCode(email: String, code: String, purpose: CodePurpose) async throws -> AccountSnapshot {
        switch code {
        case Self.rightCode: break
        case Self.staleCode where purpose == .deleteAccount: state.staleReauth = true
        case "000000": throw AccountError.expiredCode
        case "111111": throw AccountError.offline
        default: throw AccountError.wrongCode
        }
        switch purpose {
        case .linkEmail:
            guard var current = state.session else { throw AccountError.noSession }
            current.email = email
            current.isGuest = false
            state.session = current
            state.accounts[email] = current.userId
        case .signIn:
            guard let user = state.accounts[email] else { throw AccountError.noAccount }
            state.session = Session(userId: user, email: email, isGuest: false)
        case .deleteAccount:
            guard let user = state.accounts[email] else { throw AccountError.noAccount }
            state.session = Session(userId: user, email: email, isGuest: false)
            state.reauthed = true
        }
        save()
        return AccountSnapshot(userId: state.session!.userId, email: email, isGuest: false)
    }

    func signOutLocal() async throws {
        state.session = nil
        save()
    }

    func listChildProfiles() async throws -> RPCResponse<ProfileList> {
        guard let session = try live() else { return .failure("account_not_found") }
        return RPCResponse(success: true, data: ProfileList(
            isGuest: session.isGuest, limit: limit(session), profiles: state.profiles[session.userId] ?? [],
            archived: state.archived[session.userId] ?? []
        ))
    }

    // MARK: SK-183

    func deleteMyAccount() async throws -> RPCResponse<IgnoredData> {
        if failures.contains("delete") { throw SyncError.offline("fake") }
        guard let session = try live() else { return .failure("account_not_found") }
        if !session.isGuest {
            if state.staleReauth {
                state.staleReauth = false
                state.reauthed = false
                failures.remove("reauth")
                save()
                return .failure("reauth_required")
            }
            guard state.reauthed else { return .failure("reauth_required") }
        }
        Self.remove(session.userId, from: &state, dropTickets: true)
        state.reauthed = false
        save()
        return RPCResponse(success: true, data: IgnoredData())
    }

    func createMergeTicket() async throws -> RPCResponse<MergeTicket> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard session.isGuest else { return .failure("not_guest") }
        state.tickets = state.tickets.filter { $0.value.guestId != session.userId || $0.value.usedBy != nil }
        state.ticketCount += 1
        let token = "fake-ticket-\(state.ticketCount)"
        state.tickets[token] = Ticket(guestId: session.userId, expired: failures.contains("ticketExpired"))
        save()
        return RPCResponse(success: true, data: MergeTicket(ticket: token, expiresAt: AttemptPayload.timestamp(Date().addingTimeInterval(900))))
    }

    func mergeGuest(ticket token: String, mode: MergeMode, target: UUID?) async throws -> RPCResponse<MergeResult> {
        if failures.contains("mergeOffline") { throw SyncError.offline("fake") }
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if mode == .into, target == nil { return .failure("invalid_input") }
        guard var ticket = state.tickets[token] else { return .failure("ticket_invalid") }
        if let usedBy = ticket.usedBy {
            guard usedBy == session.userId, ticket.usedMode == mode.rawValue, ticket.usedTarget == target else { return .failure("ticket_used") }
            return RPCResponse(success: true, data: MergeResult(
                mode: mode, already: true, movedProfileIds: ticket.movedIds, targetChildId: ticket.usedTarget,
                attemptsMoved: ticket.attemptsMoved, profiles: state.profiles[session.userId] ?? []
            ))
        }
        if ticket.expired { return .failure("ticket_expired") }
        let guest = ticket.guestId
        if state.goneUsers.contains(guest) { return .failure("ticket_invalid") }
        if guest == session.userId { return .failure("same_user") }
        let guestProfiles = state.profiles[guest] ?? []
        var moved: [UUID] = []
        var attemptsMoved = 0
        switch mode {
        case .new:
            guard (state.profiles[session.userId] ?? []).count + guestProfiles.count <= state.parentLimit else { return .failure("profile_limit") }
            state.profiles[session.userId, default: []].append(contentsOf: guestProfiles)
            state.profiles[guest] = []
            moved = guestProfiles.map(\.id)
            attemptsMoved = state.rows.values.filter { moved.contains($0.childId) }.count
        case .into:
            guard let target, (state.profiles[session.userId] ?? []).contains(where: { $0.id == target }) else { return .failure("child_not_found") }
            let from = Set(guestProfiles.map(\.id))
            for (id, row) in state.rows where from.contains(row.childId) {
                var changed = row
                changed.childId = target
                state.rows[id] = changed
                attemptsMoved += 1
            }
        case .discard:
            break
        }
        ticket.usedBy = session.userId
        ticket.usedMode = mode.rawValue
        ticket.usedTarget = mode == .into ? target : nil
        ticket.movedIds = moved
        ticket.attemptsMoved = attemptsMoved
        state.tickets[token] = ticket
        Self.remove(guest, from: &state, dropTickets: false)
        save()
        if failures.contains("mergeLost") {
            failures.remove("mergeLost")
            throw SyncError.offline("answer lost")
        }
        return RPCResponse(success: true, data: MergeResult(
            mode: mode, already: false, movedProfileIds: moved, targetChildId: ticket.usedTarget,
            attemptsMoved: attemptsMoved, profiles: state.profiles[session.userId] ?? []
        ))
    }

    func archiveChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if let hidden = state.archived[session.userId]?.first(where: { $0.id == id }) { return RPCResponse(success: true, data: hidden) }
        guard let profile = state.profiles[session.userId]?.first(where: { $0.id == id }) else { return .failure("child_not_found") }
        state.profiles[session.userId]?.removeAll { $0.id == id }
        state.archived[session.userId, default: []].append(profile)
        save()
        return RPCResponse(success: true, data: profile)
    }

    func restoreChildProfile(_ id: UUID) async throws -> RPCResponse<ServerChildProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if let active = state.profiles[session.userId]?.first(where: { $0.id == id }) { return RPCResponse(success: true, data: active) }
        guard let profile = state.archived[session.userId]?.first(where: { $0.id == id }) else { return .failure("child_not_found") }
        guard (state.profiles[session.userId] ?? []).count < state.parentLimit else { return .failure("profile_limit") }
        state.archived[session.userId]?.removeAll { $0.id == id }
        state.profiles[session.userId, default: []].append(profile)
        save()
        return RPCResponse(success: true, data: profile)
    }

    func deleteChildProfile(_ id: UUID) async throws -> RPCResponse<ProfileDeletion> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if state.profiles[session.userId]?.contains(where: { $0.id == id }) == true { return .failure("not_archived") }
        guard state.archived[session.userId]?.contains(where: { $0.id == id }) == true else { return .failure("child_not_found") }
        state.archived[session.userId]?.removeAll { $0.id == id }
        state.rows = state.rows.filter { $0.value.childId != id }
        state.usage = state.usage.filter { !$0.key.hasPrefix(id.uuidString.lowercased()) }
        save()
        return RPCResponse(success: true, data: ProfileDeletion(id: id))
    }

    // MARK: SK-185

    func submitUsage(_ usage: [UsagePayload]) async throws -> RPCResponse<UsageSubmitResult> {
        if failures.contains("usageOffline") { throw SyncError.offline("fake") }
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        guard (1...62).contains(usage.count) else { return .failure("invalid_input") }
        let own = Set(((state.profiles[session.userId] ?? []) + (state.archived[session.userId] ?? [])).map(\.id))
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
            let key = "\(row.childId.uuidString.lowercased())|\(row.localDate)|\(row.installId.uuidString.lowercased())"
            let existing = state.usage[key]
            let old = existing ?? [0, 0]
            let new = [max(old[0], row.secondsTotal), max(old[1], row.secondsLesson)]
            state.usage[key] = new
            results.append(.init(index: index, status: existing == new ? .unchanged : .stored))
        }
        save()
        return RPCResponse(success: true, data: UsageSubmitResult(results: results))
    }

    func getParentReport(childId: UUID, range: ReportRange) async throws -> RPCResponse<ParentReport> {
        if failures.contains("reportOffline") {
            // Offline once: "Thử lại" then gets the report (R6).
            failures.remove("reportOffline")
            throw SyncError.offline("fake")
        }
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        if failures.contains("reportGone") {
            // The account deleted on another device just before (R6: SK-183's Account-Gone path).
            failures.remove("reportGone")
            state.goneUsers.insert(session.userId)
            save()
            return .failure("account_not_found")
        }
        guard reportGate == "open" else { return .failure("premium_required") }
        let all = (state.profiles[session.userId] ?? []) + (state.archived[session.userId] ?? [])
        guard let child = all.first(where: { $0.id == childId }) else { return .failure("child_not_found") }
        let builder = FakeReportBuilder(timezone: child.timezone, now: Date())
        let sent = state.rows.values.filter { $0.childId == childId }.compactMap(builder.attempt(from:))
        var usage = builder.seededSeconds(for: childId)
        let prefix = childId.uuidString.lowercased() + "|"
        for (key, value) in state.usage where key.hasPrefix(prefix) {
            let date = String(key.dropFirst(prefix.count).prefix(10))
            let old = usage[date] ?? (0, 0)
            usage[date] = (old.total + value[0], old.lesson + value[1])
        }
        let report = builder.report(
            child: child, range: range, attempts: builder.seededAttempts(for: childId) + sent, usage: usage, gate: reportGate
        )
        return RPCResponse(success: true, data: report)
    }
}
#endif
