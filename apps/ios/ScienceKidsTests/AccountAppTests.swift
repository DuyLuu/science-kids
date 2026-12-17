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

    func setOffline(_ value: Bool) { offline = value }
    func setSession(_ value: Session?) { session = value }
    func addAccount(email: String, userId: String, profiles list: [ServerChildProfile]) {
        accounts[email] = userId
        profiles[userId] = list
    }

    private func owner() throws -> Session {
        if offline { throw SyncError.offline("test") }
        guard let session else { throw SyncError.auth("none") }
        return session
    }

    func signIn() async throws -> String {
        if offline { throw SyncError.offline("test") }
        if let session { return session.userId }
        guests += 1
        session = Session(userId: "guest-\(guests)", email: nil, isGuest: true)
        return session!.userId
    }

    func createChildProfile(_ profile: ProfilePayload) async throws -> RPCResponse<ServerProfile> {
        let session = try owner()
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
        let session = try owner()
        let own = Set((profiles[session.userId] ?? []).map(\.id))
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
        _ = try owner()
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
        case .signIn: if accounts[email] == nil { throw AccountError.noAccount }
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
        }
        return AccountSnapshot(userId: session!.userId, email: email, isGuest: false)
    }

    func signOutLocal() async throws {
        signOuts += 1
        session = nil
    }

    func listChildProfiles() async throws -> RPCResponse<ProfileList> {
        let session = try owner()
        return RPCResponse(success: true, data: ProfileList(isGuest: session.isGuest, limit: session.isGuest ? 1 : parentLimit, profiles: profiles[session.userId] ?? []))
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
            return AppModel(store: store, content: .loading, attempts: attempts, sync: sync, words: words, account: account)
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

    /// A16: the guest's name and lessons are what the dialog names; after the sign-in code the
    /// guest's data leaves the device and the account's profiles come down (A7).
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
        #expect(model.guestDataAtRisk == GuestData(name: "Bin", lessons: 1))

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
        #expect(model.guestDataAtRisk == nil)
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
