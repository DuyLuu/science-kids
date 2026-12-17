import Foundation
import LessonEngine
import LessonPlayer
import Profiles
import Sync
import Testing
@testable import ScienceKids

// SK-182, app side, with a fake server: the upgrade from one profile (A18), switching profiles
// (A10), adding a profile server-first (A2, A6, A11, A12), sign-out (A13, A14, A15), restoring
// the account's profiles (A7, A9), the guest's data before a sign-in (A16), the flag off (A19).

/// The server for these tests: guests, parent accounts by email, code 123456, limits per kind.
actor AppFakeServer: AccountTransport {
    struct Session: Hashable, Sendable {
        var userId: String
        var email: String?
        var isGuest: Bool
    }

    var session: Session?
    var accounts: [String: String] = [:]
    var offline = false
    var parentLimit = 2
    private var guests = 0
    private(set) var profiles: [String: [ServerChildProfile]] = [:]
    private(set) var rows: [UUID: AttemptPayload] = [:]
    private(set) var createCalls = 0
    private(set) var signOuts = 0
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
    private(set) var goneUsers: Set<String> = []
    private(set) var tickets: [String: Ticket] = [:]
    private(set) var reauthed = false
    private(set) var deleteCalls = 0
    private(set) var mergeCalls = 0
    private(set) var ticketCalls = 0
    var loseNextMergeAnswer = false
    var sessionRefused = false
    private var ticketCount = 0

    func expireTickets() { for key in tickets.keys { tickets[key]?.expired = true } }
    func setLoseNextMergeAnswer(_ value: Bool) { loseNextMergeAnswer = value }
    func setSessionRefused(_ value: Bool) { sessionRefused = value }
    func setParentLimit(_ value: Int) { parentLimit = value }
    /// Another device deleted the user (B4).
    func deleteElsewhere(_ userId: String) { removeUser(userId) }
    /// Another device hid a profile (H7).
    func archiveElsewhere(_ id: UUID, of userId: String) {
        guard let profile = profiles[userId]?.first(where: { $0.id == id }) else { return }
        profiles[userId]?.removeAll { $0.id == id }
        archived[userId, default: []].append(profile)
    }
    func hidden(of userId: String) -> [ServerChildProfile] { archived[userId] ?? [] }

    private func live() throws -> Session? {
        let session = try owner()
        return goneUsers.contains(session.userId) ? nil : session
    }

    private func removeUser(_ userId: String, dropTickets: Bool = true) {
        let ids = Set(((profiles[userId] ?? []) + (archived[userId] ?? [])).map(\.id))
        rows = rows.filter { !ids.contains($0.value.childId) }
        profiles[userId] = nil
        archived[userId] = nil
        accounts = accounts.filter { $0.value != userId }
        if dropTickets { tickets = tickets.filter { $0.value.guestId != userId && $0.value.usedBy != userId } }
        goneUsers.insert(userId)
    }

    func setOffline(_ value: Bool) { offline = value }
    func setSession(_ value: Session?) { session = value }
    func addAccount(email: String, userId: String, profiles list: [ServerChildProfile]) {
        accounts[email] = userId
        profiles[userId] = list
    }

    private func owner() throws -> Session {
        if offline { throw SyncError.offline("test") }
        guard let session else { throw SyncError.auth("none") }
        if sessionRefused, !session.isGuest { throw SyncError.sessionEnded }
        return session
    }

    func signIn() async throws -> String {
        if offline { throw SyncError.offline("test") }
        if let session, sessionRefused, !session.isGuest { throw SyncError.sessionEnded }
        if let session { return session.userId }
        guests += 1
        session = Session(userId: "guest-\(guests)", email: nil, isGuest: true)
        return session!.userId
    }

    func createChildProfile(_ profile: ProfilePayload) async throws -> RPCResponse<ServerProfile> {
        guard let session = try live() else { return .failure("account_not_found") }
        createCalls += 1
        var list = profiles[session.userId] ?? []
        if list.contains(where: { $0.id == profile.id }) { return RPCResponse(success: true, data: ServerProfile(id: profile.id, created: false)) }
        guard list.count < (session.isGuest ? 1 : parentLimit) else { return .failure("profile_limit") }
        list.append(Self.server(profile))
        profiles[session.userId] = list
        return RPCResponse(success: true, data: ServerProfile(id: profile.id, created: true))
    }

    static func server(_ profile: ProfilePayload) -> ServerChildProfile {
        ServerChildProfile(
            id: profile.id, displayName: profile.displayName, avatar: profile.avatar, grade: profile.grade, ageGroup: "discoverer",
            languageMode: profile.languageMode, voiceMode: profile.voiceMode, timezone: profile.timezone, createdAt: "2026-12-17T02:00:00Z"
        )
    }

    func activeProfiles() async throws -> [ServerProfile] {
        (profiles[try owner().userId] ?? []).map(\.serverProfile)
    }

    func submitAttempts(_ attempts: [AttemptPayload]) async throws -> RPCResponse<SubmitResult> {
        guard let session = try live() else { return .failure("account_not_found") }
        calls.append("submit_attempts")
        let own = Set(((profiles[session.userId] ?? []) + (archived[session.userId] ?? [])).map(\.id))
        let results = attempts.enumerated().map { index, attempt -> SubmitResult.Item in
            guard own.contains(attempt.childId) else {
                return .init(index: index, id: attempt.id.uuidString.lowercased(), status: .rejected, errorCode: "child_not_found")
            }
            rows[attempt.id] = attempt
            return .init(index: index, id: attempt.id.uuidString.lowercased(), status: .inserted, lessonId: attempt.lessonId, stars: 2)
        }
        return RPCResponse(success: true, data: SubmitResult(results: results))
    }

    func getHome(childId: UUID) async throws -> RPCResponse<HomeData> {
        guard try live() != nil else { return .failure("account_not_found") }
        let own = rows.values.filter { $0.childId == childId }
        return RPCResponse(success: true, data: HomeData(
            today: "2026-12-17", lessons: own.map { LessonProgress(childId: childId, lessonId: $0.lessonId, stars: 2) },
            totalStars: own.count * 2, totalXP: 0, lastLessonId: nil, streak: nil, minutesToday: 0
        ))
    }

    func currentAccount() async -> AccountSnapshot? {
        session.map { AccountSnapshot(userId: $0.userId, email: $0.email, isGuest: $0.isGuest) }
    }

    func requestCode(email: String, purpose: CodePurpose) async throws {
        if offline { throw AccountError.offline }
        switch purpose {
        case .linkEmail: if accounts[email] != nil { throw AccountError.emailTaken }
        case .signIn, .deleteAccount: if accounts[email] == nil { throw AccountError.noAccount }
        }
    }

    func verifyCode(email: String, code: String, purpose: CodePurpose) async throws -> AccountSnapshot {
        guard code == "123456" else { throw AccountError.wrongCode }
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
        return RPCResponse(success: true, data: ProfileList(
            isGuest: session.isGuest, limit: session.isGuest ? 1 : parentLimit, profiles: profiles[session.userId] ?? [],
            archived: archived[session.userId] ?? []
        ))
    }

    // MARK: SK-183

    func deleteMyAccount() async throws -> RPCResponse<IgnoredData> {
        deleteCalls += 1
        guard let session = try live() else { return .failure("account_not_found") }
        if !session.isGuest, !reauthed { return .failure("reauth_required") }
        removeUser(session.userId)
        reauthed = false
        return RPCResponse(success: true, data: IgnoredData())
    }

    func createMergeTicket() async throws -> RPCResponse<MergeTicket> {
        ticketCalls += 1
        guard let session = try live() else { return .failure("account_not_found") }
        guard session.isGuest else { return .failure("not_guest") }
        tickets = tickets.filter { $0.value.guestId != session.userId || $0.value.usedBy != nil }
        ticketCount += 1
        let token = "ticket-\(ticketCount)"
        tickets[token] = Ticket(guestId: session.userId)
        return RPCResponse(success: true, data: MergeTicket(ticket: token, expiresAt: AttemptPayload.timestamp(Date().addingTimeInterval(900))))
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

    // SK-185

    /// `usage_days` totals (GREATEST per child, day, install), the calls in the order they came.
    private(set) var usageRows: [String: Int] = [:]
    private(set) var calls: [String] = []
    var reportGate = "open"
    func setReportGate(_ value: String) { reportGate = value }

    func submitUsage(_ usage: [UsagePayload]) async throws -> RPCResponse<UsageSubmitResult> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        calls.append("submit_usage")
        let results = usage.enumerated().map { index, row -> UsageSubmitResult.Item in
            let key = "\(row.childId)|\(row.localDate)|\(row.installId)"
            let old = usageRows[key]
            usageRows[key] = max(old ?? 0, row.secondsTotal)
            return .init(index: index, status: old == usageRows[key] ? .unchanged : .stored)
        }
        return RPCResponse(success: true, data: UsageSubmitResult(results: results))
    }

    func getParentReport(childId: UUID, range: ReportRange) async throws -> RPCResponse<ParentReport> {
        guard let session = try live() else { return .failure("account_not_found") }
        guard !session.isGuest else { return .failure("needs_account") }
        calls.append("get_parent_report")
        guard reportGate == "open" else { return .failure("premium_required") }
        guard (profiles[session.userId] ?? []).contains(where: { $0.id == childId }) else { return .failure("child_not_found") }
        return RPCResponse(success: true, data: ParentReport(
            range: range, today: "2026-12-17", from: range == .week ? "2026-12-11" : "2026-11-18", to: "2026-12-17",
            days: [], totals: .init(screenMinutes: usageRows.values.reduce(0, +) / 60), previous: .init()
        ))
    }
}

@MainActor
@Suite struct AccountAppTests {
    /// One device's Application Support: profiles, lessons, words, sync, and a downloaded topic.
    struct Device {
        let root = FileManager.default.temporaryDirectory.appendingPathComponent("AccountAppTests-\(UUID().uuidString)")
        var store: ProfileLibraryStore { ProfileLibraryStore(directory: root) }
        var attempts: AttemptStore { AttemptStore(directory: root.appendingPathComponent("lessons")) }
        var words: WordMemoryStore { WordMemoryStore(directory: root.appendingPathComponent("words")) }
        var syncStore: SyncStore { SyncStore(directory: root.appendingPathComponent("sync")) }
        var content: URL { root.appendingPathComponent("content") }

        @MainActor func model(server: AppFakeServer?, accounts: Bool = true) -> AppModel {
            let sync = SyncEngine(transport: server, store: syncStore, schedulesRetries: false)
            let account = accounts ? server.map { AccountService(transport: $0) } : nil
            return AppModel(
                store: store, content: .loading, attempts: attempts, sync: sync, words: words, account: account,
                pendingMerges: PendingMergeStore(directory: root)
            )
        }

        func exists(_ path: String) -> Bool {
            FileManager.default.fileExists(atPath: root.appendingPathComponent(path).path)
        }

        func cleanUp() { try? FileManager.default.removeItem(at: root) }
    }

    static func profile(_ name: String, avatar: String = "ech") throws -> ChildProfile {
        try ChildProfile.create(displayName: name, avatar: avatar, grade: 3, languageMode: .bilingual, voiceMode: .both)
    }

    /// Signs the device's guest up (email linked to the same user).
    static func signUp(_ model: AppModel, email: String = "p@b.vn") async throws {
        let account = try #require(model.account)
        await account.refresh()
        try await account.startCode(email: email, purpose: .linkEmail)
        try await account.confirm(code: "123456")
    }

    // MARK: A18

    /// A18: the data folder of a build before SK-182 (`child_profile.json`, history, sync state,
    /// one attempt queued) → the old profile is the only one and in use, the history and its stars
    /// are there, the waiting attempt goes with the right `child_id`.
    @Test func upgradeFromOneProfileKeepsEverything() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        try device.store.legacy.save(minh)
        let played = SyncAppTests.record(day: "2026-12-16", stars: 2, child: minh.id)
        let queued = SyncAppTests.record(day: "2026-12-17", stars: 1, child: minh.id)
        try device.attempts.append(played)
        try device.attempts.append(queued)
        // The old build had linked the profile and sent `played`; `queued` waits in sync/queue.json.
        _ = try await server.signIn()
        _ = try await server.createChildProfile(ProfilePayload(minh))
        _ = try await server.submitAttempts([AttemptPayload(played)])
        var state = SyncState()
        state.userId = await server.session?.userId
        state.profiles[minh.id.uuidString.lowercased()] = ProfileLink(status: .linked, serverId: minh.id, error: nil, updatedAt: Date())
        state.acknowledged[played.id.uuidString.lowercased()] = 2
        device.syncStore.save(state)
        var queue = AttemptQueue()
        queue.enqueue(AttemptPayload(queued), now: Date())
        device.syncStore.save(queue)

        let model = device.model(server: server)
        #expect(model.profiles.profiles == [minh])
        #expect(model.profile == minh)
        #expect(!model.needsProfilePick)
        #expect(device.exists("profiles.json"))
        #expect(!device.exists("child_profile.json"))
        #expect(device.attempts.history().map(\.id) == [played.id, queued.id])
        #expect(model.sync?.queuedCount == 1)

        await model.syncNow()
        #expect(model.sync?.queuedCount == 0)
        #expect(await server.rows[queued.id]?.childId == minh.id)
        #expect(await server.createCalls == 1, "the link survived: the profile is not sent again")
    }

    // MARK: A10

    /// A10: switching to Su shows Su's lessons only; Minh's come back when switching back. The
    /// choice survives a relaunch; two profiles at launch → "Ai đang học?" first.
    @Test func switchingProfilesKeepsEachChildsData() throws {
        let device = Device()
        defer { device.cleanUp() }
        let minh = try Self.profile("Minh")
        let su = try Self.profile("Su", avatar: "meo")
        try device.store.save(ProfileLibrary(profiles: [minh, su], activeId: minh.id))
        let lesson = SyncAppTests.lesson
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 3, child: minh.id, lesson: lesson))

        let model = device.model(server: nil)
        #expect(model.needsProfilePick)
        #expect(model.profile == minh)
        #expect(model.lessonProgress(for: minh).stars(of: lesson) == 3)
        model.path = [.settings]
        #expect(model.switchProfile(to: su.id))
        #expect(!model.needsProfilePick)
        #expect(model.profile == su)
        #expect(model.path.isEmpty)
        #expect(model.lessonProgress(for: su).stars(of: lesson) == 0)
        #expect(!model.switchProfile(to: UUID()))

        let relaunched = device.model(server: nil)
        #expect(relaunched.profile == su)
        #expect(relaunched.switchProfile(to: minh.id))
        #expect(relaunched.lessonProgress(for: minh).stars(of: lesson) == 3)
    }

    // MARK: Adding (A2, A6, A11, A12)

    /// A2: a guest cannot add a profile (no call); `createProfile` refuses a second profile.
    @Test func aGuestCannotAddAProfile() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        try model.createProfile(try Self.profile("Minh"))
        await model.syncNow()
        await model.account?.refresh()
        #expect(model.canOfferAnotherProfile, "the tile leads a guest to sign-up")
        await #expect(throws: AddProfileError.needsAccount) { try await model.addProfile(try Self.profile("Su")) }
        #expect(throws: AddProfileError.needsServer) { try model.createProfile(try Self.profile("Su")) }
        #expect(await server.createCalls == 1)
        #expect(model.profiles.count == 1)
    }

    /// A3 + A6: sign-up keeps Minh and his lessons; Su is added (server first) and is in use; the
    /// next launch asks "Ai đang học?". A11: two of two → no tile. A12: offline or full → nothing
    /// saved.
    @Test func parentAddsASecondProfile() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let minh = try Self.profile("Minh")
        try model.createProfile(minh)
        let played = SyncAppTests.record(day: "2026-12-16", stars: 2, child: minh.id)
        try device.attempts.append(played)
        await model.syncNow()
        let guest = try #require(model.sync?.userId)
        try await Self.signUp(model)
        #expect(model.account?.userId == guest)
        #expect(model.account?.email == "p@b.vn")
        #expect(model.profile == minh)

        let su = try Self.profile("Su", avatar: "meo")
        await server.setOffline(true)
        await #expect(throws: AddProfileError.offline) { try await model.addProfile(su) }
        #expect(model.profiles.count == 1)
        await server.setOffline(false)
        try await model.addProfile(su)
        #expect(model.profiles.profiles.map(\.displayName) == ["Minh", "Su"])
        #expect(model.profile == su)
        await model.refreshProfileLimit()
        #expect(model.profileLimit == 2)
        #expect(!model.canOfferAnotherProfile)
        await #expect(throws: AddProfileError.limitReached) { try await model.addProfile(try Self.profile("Ba")) }
        #expect(model.profiles.count == 2, "no ghost profile")

        let relaunched = device.model(server: server)
        #expect(relaunched.needsProfilePick)
        #expect(relaunched.profiles.count == 2)
        #expect(await server.rows[played.id]?.childId == minh.id)
    }

    // MARK: Sign-out (A13, A14, A15)

    /// A14: two attempts waiting offline → `.pending(2)`, nothing removed. A13: online → sent,
    /// signed out locally, the account's files gone, downloaded content kept, Welcome. A15: the
    /// next profile is a new guest's.
    @Test func signOutSendsAsksThenRemoves() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let minh = try Self.profile("Minh")
        try model.createProfile(minh)
        await model.syncNow()
        try await Self.signUp(model)
        let parent = try #require(model.account?.userId)
        try device.words.save([UUID()], childId: minh.id)
        try FileManager.default.createDirectory(at: device.content, withIntermediateDirectories: true)

        await server.setOffline(true)
        for day in ["2026-12-16", "2026-12-17"] {
            let record = SyncAppTests.record(day: day, stars: 2, child: minh.id)
            try device.attempts.append(record)
            await model.sync?.attemptFinished(AttemptPayload(record))
        }
        #expect(await model.signOut() == .pending(2))
        #expect(model.profile == minh)
        #expect(device.exists("profiles.json"))
        #expect(await server.signOuts == 0)

        await server.setOffline(false)
        #expect(await model.signOut() == .signedOut)
        #expect(await server.signOuts == 1)
        #expect(await server.rows.count == 2, "sent before signing out")
        #expect(model.profile == nil)
        #expect(model.account?.status == .signedOut)
        for gone in ["profiles.json", "child_profile.json", "lessons", "words", "sync"] {
            #expect(!device.exists(gone), "\(gone) removed")
        }
        #expect(device.exists("content"), "downloaded content stays")

        let na = try Self.profile("Na")
        try model.createProfile(na)
        await model.syncNow()
        let newGuest = try #require(model.sync?.userId)
        #expect(newGuest != parent)
        #expect(model.lessonProgress(for: na).bestStars.isEmpty)
    }

    /// A14, "Vẫn đăng xuất": offline with an attempt waiting, `force` signs out anyway.
    @Test func signOutAnyway() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let minh = try Self.profile("Minh")
        try model.createProfile(minh)
        await model.syncNow()
        try await Self.signUp(model)
        await server.setOffline(true)
        let record = SyncAppTests.record(day: "2026-12-17", stars: 2, child: minh.id)
        try device.attempts.append(record)
        #expect(await model.signOut() == .pending(1))
        #expect(await model.signOut(force: true) == .signedOut)
        #expect(model.profile == nil)
        #expect(!device.exists("lessons"))
    }

    // MARK: Restore (A7, A9), guest data (A16)

    /// A9: no profile file, the Keychain keeps the parent's session → the two profiles come back
    /// with their Homes; "Ai đang học?" first; no new profile made, no `profile_limit`.
    @Test func reinstallRestoresTheAccountsProfiles() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let su = try Self.profile("Su", avatar: "meo")
        await server.addAccount(email: "p@b.vn", userId: "parent-1", profiles: [minh, su].map { AppFakeServer.server(ProfilePayload($0)) })
        await server.setSession(.init(userId: "parent-1", email: "p@b.vn", isGuest: false))

        let model = device.model(server: server)
        #expect(model.profile == nil)
        await model.restoreAccountIfNeeded()
        #expect(model.profiles.profiles.map(\.id) == [minh.id, su.id])
        #expect(model.needsProfilePick)
        #expect(model.profileLimit == 2)
        #expect(model.sync?.cachedHome(childId: su.id) != nil)
        await model.syncNow()
        #expect(await server.createCalls == 0)
        #expect(model.sync?.profileLink?.status == .linked)
    }

    /// SK-182 A7 without a merge ticket store (SK-183 replaced the guest dialog with the merge
    /// step, `AccountManageAppTests`): after the sign-in code the guest's data leaves the device
    /// and the account's profiles come down.
    @Test func signInToAnotherAccountReplacesTheGuest() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let guestKid = try Self.profile("Bin")
        try model.createProfile(guestKid)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 2, child: guestKid.id))
        await model.syncNow()
        await model.account?.refresh()

        let minh = try Self.profile("Minh")
        await server.addAccount(email: "p@b.vn", userId: "parent-1", profiles: [AppFakeServer.server(ProfilePayload(minh))])
        let account = try #require(model.account)
        try await account.startCode(email: "p@b.vn", purpose: .signIn)
        try await account.confirm(code: "123456")
        #expect(try await model.finishSignIn() == 1)
        #expect(model.profiles.profiles.map(\.id) == [minh.id])
        #expect(model.profile?.id == minh.id && model.profile?.displayName == "Minh")
        #expect(!model.needsProfilePick)
        #expect(device.attempts.history().isEmpty, "the guest's lessons left the device")
    }

    // MARK: A19

    /// A19: accounts off → no tile, no adding, no sign-out, no restore; the guest app as before.
    @Test func flagOffIsTheAppBeforeSK182() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server, accounts: false)
        #expect(model.account == nil)
        try model.createProfile(try Self.profile("Minh"))
        #expect(!model.canOfferAnotherProfile)
        await #expect(throws: AddProfileError.unavailable) { try await model.addProfile(try Self.profile("Su")) }
        #expect(await model.signOut() == .failed(.notConfigured))
        await model.restoreAccountIfNeeded()
        #expect(model.profiles.count == 1)
        #expect(AppFeatures.parentAccountsEnabled, "on in Debug and Release (ticket B11)")
    }
}
