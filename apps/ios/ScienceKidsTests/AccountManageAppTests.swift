import Foundation
import LessonPlayer
import Profiles
import Sync
import Testing
@testable import ScienceKids

// SK-183, app side, with `AppFakeServer`: deleting the account (B2, D*) and the guest's data (B3),
// the account gone on another device (B4, K*), merging the guest's profile at sign-in (B5, M*),
// hiding / restoring / deleting a profile and the reconcile at launch (B6, H*).

@MainActor
@Suite struct AccountManageAppTests {
    typealias Device = AccountAppTests.Device

    static func profile(_ name: String) throws -> ChildProfile { try AccountAppTests.profile(name) }

    /// A parent signed in on this device with `names` (all on the server, all on the device).
    static func parentDevice(_ names: [String], server: AppFakeServer, device: Device) async throws -> (AppModel, [ChildProfile]) {
        let kids = try names.map { try Self.profile($0) }
        await server.addAccount(email: "p@b.vn", userId: "parent-1", profiles: kids.map { AppFakeServer.server(ProfilePayload($0)) })
        await server.setSession(.init(userId: "parent-1", email: "p@b.vn", isGuest: false))
        let model = device.model(server: server)
        await model.account?.refresh()
        try await model.restoreAccountProfiles()
        return (model, kids)
    }

    /// A guest with "Bin" and one finished lesson, sent; then a sign-in code for `p@b.vn`.
    static func guestSigningIn(server: AppFakeServer, device: Device, accountKids: [ChildProfile]) async throws -> (AppModel, ChildProfile) {
        let model = device.model(server: server)
        let bin = try Self.profile("Bin")
        try model.createProfile(bin)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 2, child: bin.id))
        await model.syncNow()
        await model.account?.refresh()
        #expect(model.guestForMerge?.id == bin.id)
        await server.addAccount(email: "p@b.vn", userId: "parent-1", profiles: accountKids.map { AppFakeServer.server(ProfilePayload($0)) })
        try await #require(model.account).startCode(email: "p@b.vn", purpose: .signIn)
        return (model, bin)
    }

    /// Waits for work the model starts in a `Task` (the account loss).
    static func settle(_ done: @MainActor () -> Bool) async {
        for _ in 0..<200 where !done() {
            try? await Task.sleep(for: .milliseconds(10))
        }
    }

    // MARK: B2 · delete the account

    /// D1, D6: with the deletion code, `delete_my_account` runs; the device keeps nothing of the
    /// account (profiles, lessons, words, sync, ticket) and Welcome says "Đã xoá tài khoản".
    @Test func deletingTheAccountClearsTheDevice() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan", "Bin"], server: server, device: device)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 2, child: kids[0].id))
        await model.syncNow()
        #expect(model.deletionSummary().names == ["Lan", "Bin"])

        #expect(await model.deleteAccount() == .needsCode, "a parent needs the deletion code first")
        #expect(await server.deleteCalls == 0)

        let account = try #require(model.account)
        try await account.startDeletionCode()
        try await account.confirm(code: "123456")
        #expect(await model.deleteAccount() == .deleted)
        #expect(await server.goneUsers.contains("parent-1"))
        #expect(model.profiles.profiles.isEmpty && model.profile == nil)
        #expect(model.welcomeNotice == .accountDeleted)
        #expect(!FileManager.default.fileExists(atPath: device.root.appendingPathComponent("profiles.json").path))
        #expect(device.attempts.history().isEmpty)
        #expect(account.isGuest == false && account.isParent == false)
    }

    /// D2: offline → nothing deleted on the server or on the device.
    @Test func deletingOfflineChangesNothing() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, _) = try await Self.parentDevice(["Lan"], server: server, device: device)
        let account = try #require(model.account)
        try await account.startDeletionCode()
        try await account.confirm(code: "123456")
        await server.setOffline(true)
        #expect(await model.deleteAccount() == .offline)
        #expect(model.profiles.count == 1)
        #expect(model.welcomeNotice == nil)
    }

    /// D8: a guest deletes without a code; the device is new, Welcome says "Đã xoá dữ liệu của bé".
    @Test func guestDeletesItsDataWithoutACode() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        try model.createProfile(try Self.profile("Minh"))
        await model.syncNow()
        await model.account?.refresh()
        #expect(model.deletionSummary().names == ["Minh"])
        #expect(await model.deleteAccount() == .deleted)
        #expect(await server.goneUsers.contains("guest-1"))
        #expect(model.profile == nil)
        #expect(model.welcomeNotice == .guestDeleted)
    }

    // MARK: B4 · gone on another device

    /// K1, K2: the account deleted elsewhere → the next call says `account_not_found` → signed out,
    /// the account's files gone, Welcome with the slip of kind `gone`; no call loops.
    @Test func accountDeletedElsewhereSignsOut() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan"], server: server, device: device)
        await server.deleteElsewhere("parent-1")
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id))
        await model.syncNow()
        await Self.settle { model.welcomeNotice != nil }
        #expect(model.welcomeNotice == .accountGone)
        #expect(model.profile == nil)
        #expect(device.attempts.history().isEmpty, "the account's waiting lesson is dropped")
        #expect(await server.signOuts >= 1)
    }

    /// K3 (decision 32): the account's session refused (refresh token gone or run out): signed
    /// out, slip `sessionEnded`, but the account's files stay on the device, marked, and nothing is
    /// sent; a relaunch shows Welcome.
    @Test func refusedSessionSignsOutAndKeepsTheFiles() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan"], server: server, device: device)
        await server.setSessionRefused(true)
        let waiting = SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id)
        try device.attempts.append(waiting)
        await model.syncNow()
        await Self.settle { model.welcomeNotice != nil }
        #expect(model.welcomeNotice == .sessionEnded)
        #expect(model.profile == nil)
        #expect(model.account?.isParent == false)
        #expect(device.exists("profiles.json"), "the profiles stay on the device")
        #expect(device.exists(SignedOutAccountStore.fileName))
        #expect(SignedOutAccountStore(directory: device.root).load()?.userId == "parent-1")
        #expect(device.attempts.history().map(\.id) == [waiting.id], "the waiting lesson stays")
        #expect(model.sync?.accountLoss == nil && model.sync?.isHeld == true, "held, not stuck")
        #expect(await server.rows[waiting.id] == nil)

        let relaunched = device.model(server: server)
        #expect(relaunched.profile == nil, "Welcome after a relaunch")
        #expect(relaunched.sync?.isHeld == true)
    }

    /// Decision 32: the same account signs in again → its profiles and the waiting lesson come
    /// back and the lesson is sent; the mark goes.
    @Test func sameAccountAgainTakesBackItsFiles() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan"], server: server, device: device)
        await server.setSessionRefused(true)
        let waiting = SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id)
        try device.attempts.append(waiting)
        await model.syncNow()
        await Self.settle { model.welcomeNotice != nil }

        await server.setSessionRefused(false)
        let relaunched = device.model(server: server)
        let account = try #require(relaunched.account)
        await account.refresh()
        try await account.startCode(email: "p@b.vn", purpose: .signIn)
        try await account.confirm(code: "123456")
        #expect(try await relaunched.finishSignIn() == 1)
        #expect(relaunched.profile?.id == kids[0].id)
        #expect(device.attempts.history().map(\.id) == [waiting.id])
        #expect(await server.rows[waiting.id]?.childId == kids[0].id, "the waiting lesson is sent")
        #expect(!device.exists(SignedOutAccountStore.fileName))
        #expect(relaunched.sync?.isHeld == false)
    }

    /// Decision 32: another account signs in → the kept files go (as SK-182's sign-in); "Bắt đầu
    /// lại" (a new first profile) → the kept files go too.
    @Test func anotherAccountOrStartingAgainDropsTheKeptFiles() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan"], server: server, device: device)
        await server.setSessionRefused(true)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id))
        await model.syncNow()
        await Self.settle { model.welcomeNotice != nil }
        await server.setSessionRefused(false)

        let mai = try Self.profile("Mai")
        await server.addAccount(email: "q@b.vn", userId: "parent-2", profiles: [AppFakeServer.server(ProfilePayload(mai))])
        let account = try #require(model.account)
        try await account.startCode(email: "q@b.vn", purpose: .signIn)
        try await account.confirm(code: "123456")
        #expect(try await model.finishSignIn() == 1)
        #expect(model.profiles.profiles.map(\.id) == [mai.id])
        #expect(device.attempts.history().isEmpty, "Lan's lesson left the device")
        #expect(!device.exists(SignedOutAccountStore.fileName))

        // Start again on a second device whose account's session was refused.
        let other = Device()
        defer { other.cleanUp() }
        let server2 = AppFakeServer()
        let (model2, kids2) = try await Self.parentDevice(["Lan"], server: server2, device: other)
        await server2.setSessionRefused(true)
        try other.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids2[0].id))
        await model2.syncNow()
        await Self.settle { model2.welcomeNotice != nil }
        let minh = try Self.profile("Minh")
        try model2.createProfile(minh)
        #expect(model2.profiles.profiles.map(\.id) == [minh.id])
        #expect(other.attempts.history().isEmpty)
        await Self.settle { model2.sync?.isHeld == false && !other.exists(SignedOutAccountStore.fileName) }
        #expect(!other.exists(SignedOutAccountStore.fileName), "the mark goes once the sync state is reset")
        #expect(model2.sync?.isHeld == false)
        #expect(model2.sync?.queuedCount(childId: kids2[0].id) == 0)
    }

    /// Decision 35 (tester vòng sửa 1, lỗi 6): the same account's code was right but the last step
    /// failed offline → mark and hold kept; a relaunch online with that session takes the files
    /// back, sends the waiting lesson, drops the mark, releases the engine.
    @Test func failedReturnIsTakenBackAtLaunch() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan"], server: server, device: device)
        await server.setSessionRefused(true)
        let waiting = SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id)
        try device.attempts.append(waiting)
        await model.syncNow()
        await Self.settle { model.welcomeNotice != nil }
        await server.setSessionRefused(false)

        let second = device.model(server: server)
        let account = try #require(second.account)
        await account.refresh()
        try await account.startCode(email: "p@b.vn", purpose: .signIn)
        try await account.confirm(code: "123456")
        await server.setOffline(true)
        await #expect(throws: AccountError.self) { try await second.finishSignIn() }
        #expect(device.exists(SignedOutAccountStore.fileName), "kept for the next try")
        #expect(second.sync?.isHeld == true && second.profile == nil)

        await server.setOffline(false)
        let third = device.model(server: server)
        #expect(third.sync?.isHeld == true)
        await third.restoreAccountIfNeeded()
        #expect(third.profile?.id == kids[0].id)
        #expect(await server.rows[waiting.id]?.childId == kids[0].id, "the waiting lesson is sent")
        #expect(!device.exists(SignedOutAccountStore.fileName))
        #expect(third.sync?.isHeld == false)
    }

    /// Decision 35: a mark of one account and a session of another at launch → the kept files go
    /// (as a sign-in to another account), the session's profiles come down.
    @Test func markOfAnotherAccountAtLaunchDropsTheFiles() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan"], server: server, device: device)
        await server.setSessionRefused(true)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: kids[0].id))
        await model.syncNow()
        await Self.settle { model.welcomeNotice != nil }
        await server.setSessionRefused(false)

        let mai = try Self.profile("Mai")
        await server.addAccount(email: "q@b.vn", userId: "parent-2", profiles: [AppFakeServer.server(ProfilePayload(mai))])
        await server.setSession(.init(userId: "parent-2", email: "q@b.vn", isGuest: false))
        let relaunched = device.model(server: server)
        await relaunched.restoreAccountIfNeeded()
        #expect(relaunched.profiles.profiles.map(\.id) == [mai.id])
        #expect(device.attempts.history().isEmpty, "Lan's lesson left the device")
        #expect(!device.exists(SignedOutAccountStore.fileName))
        #expect(relaunched.sync?.isHeld == false)
    }

    /// Accounts off: a loss is ignored and the engine works again (it stayed stopped before).
    @Test func lossWithAccountsOffDoesNotStopSync() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server, accounts: false)
        try model.createProfile(try Self.profile("Minh"))
        model.sync?.noteAccountLoss(.accountNotFound)
        await Self.settle { model.sync?.accountLoss == nil }
        #expect(model.sync?.accountLoss == nil)
        #expect(model.profile != nil)
    }

    /// K4: a guest's user removed on the server → a new guest; the child's data stays on the device.
    @Test func guestUserGoneKeepsTheDevice() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let minh = try Self.profile("Minh")
        try model.createProfile(minh)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-16", stars: 2, child: minh.id))
        await model.syncNow()
        await model.account?.refresh()
        await server.deleteElsewhere("guest-1")
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: minh.id))
        await model.syncNow()
        await Self.settle { model.sync?.userId == "guest-2" }
        #expect(model.sync?.userId == "guest-2", "a new guest")
        #expect(model.profile?.id == minh.id)
        #expect(model.welcomeNotice == nil)
        #expect(device.attempts.history().count == 2)
        await model.account?.refresh()
        #expect(model.account?.isGuest == true)
    }

    // MARK: B5 · merge at sign-in

    /// M1, M2: room in the account → "Thêm thành hồ sơ mới" → the guest's profile (same id, its
    /// lessons on the device) is the account's; two profiles → "Ai đang học?"; no ticket left.
    @Test func mergeNewKeepsTheGuestsProfile() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])

        guard case .merge(let choice) = try await model.confirmSignIn(code: "123456") else {
            Issue.record("no merge choice")
            return
        }
        #expect(choice.guest.id == bin.id && choice.lessons == 1 && choice.canAddNew)
        #expect(choice.accountProfiles.map(\.id) == [minh.id])
        #expect(await server.ticketCalls == 1)
        #expect(model.pendingMerges?.load()?.verified == true)

        #expect(await model.merge(.new, into: nil) == .merged(.new, name: "Bin"))
        #expect(Set(model.profiles.profiles.map(\.id)) == [minh.id, bin.id])
        #expect(model.needsProfilePick)
        #expect(device.attempts.history().count == 1, "the guest's lesson stays on the device")
        #expect(await server.profiles["parent-1"]?.map(\.id).contains(bin.id) == true)
        #expect(model.pendingMerges?.load() == nil)
        #expect(model.mergeChoice == nil)
    }

    /// M3: "Gộp vào hồ sơ Minh" → the guest's profile and its files leave the device; its
    /// lessons are Minh's on the server.
    @Test func mergeIntoMovesTheLessons() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])
        _ = try await model.confirmSignIn(code: "123456")
        #expect(await model.merge(.into, into: minh.id) == .merged(.into, name: "Minh"))
        #expect(model.profiles.profiles.map(\.id) == [minh.id])
        #expect(model.profiles.profile(id: bin.id) == nil)
        #expect(device.attempts.history().allSatisfy { $0.childId != bin.id })
        #expect(await server.rows.values.allSatisfy { $0.childId == minh.id })
    }

    /// M4: "Không giữ tiến độ" → the guest's profile leaves; the account's comes down.
    @Test func mergeDiscardDropsTheGuest() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])
        _ = try await model.confirmSignIn(code: "123456")
        #expect(await model.merge(.discard, into: nil) == .merged(.discard, name: "Bin"))
        #expect(model.profiles.profiles.map(\.id) == [minh.id])
        #expect(model.profiles.profile(id: bin.id) == nil)
    }

    /// M5: the account full → no "Thêm mới"; a `new` anyway says `.full`.
    @Test func fullAccountHidesNew() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        await server.setParentLimit(1)
        let minh = try Self.profile("Minh")
        let (model, _) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])
        guard case .merge(let choice) = try await model.confirmSignIn(code: "123456") else {
            Issue.record("no merge choice")
            return
        }
        #expect(!choice.canAddNew)
        #expect(await model.merge(.new, into: nil) == .full)
        #expect(model.pendingMerges?.load() != nil, "the ticket stays for another choice")
    }

    /// M6: the ticket ran out → the guest's profile leaves, the account is in.
    @Test func expiredTicketDropsTheGuest() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])
        _ = try await model.confirmSignIn(code: "123456")
        await server.expireTickets()
        #expect(await model.merge(.new, into: nil) == .expired)
        #expect(model.profiles.profiles.map(\.id) == [minh.id])
        #expect(model.profiles.profile(id: bin.id) == nil)
        #expect(model.pendingMerges?.load() == nil)
    }

    /// M7: the answer lost → offline; the same call again gets `already` and finishes.
    @Test func lostMergeAnswerIsRetried() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])
        _ = try await model.confirmSignIn(code: "123456")
        await server.setLoseNextMergeAnswer(true)
        #expect(await model.merge(.new, into: nil) == .offline)
        #expect(await model.merge(.new, into: nil) == .merged(.new, name: "Bin"))
        #expect(Set(model.profiles.profiles.map(\.id)) == [minh.id, bin.id])
        #expect(await server.mergeCalls == 2)
    }

    /// M8: an account without profiles → `new` at once, no choice screen.
    @Test func emptyAccountTakesTheGuestAtOnce() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [])
        #expect(try await model.confirmSignIn(code: "123456") == .done(1))
        #expect(model.profiles.profiles.map(\.id) == [bin.id])
        #expect(model.account?.isParent == true)
    }

    /// M9: offline before the code → `offline`, not signed in, no ticket.
    @Test func offlineBeforeTheCodeChangesNothing() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, _) = try await Self.guestSigningIn(server: server, device: device, accountKids: [])
        let bin = try #require(model.profile)
        try device.attempts.append(SyncAppTests.record(day: "2026-12-17", stars: 2, child: bin.id))
        await server.setOffline(true)
        await #expect(throws: AccountError.offline) { try await model.confirmSignIn(code: "123456") }
        #expect(model.account?.isGuest == true)
        #expect(await server.ticketCalls == 0)
        #expect(model.pendingMerges?.load() == nil)
    }

    /// M10: closed after the code, before choosing → the choice again at launch.
    @Test func mergeResumesAtLaunch() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let minh = try Self.profile("Minh")
        let (model, bin) = try await Self.guestSigningIn(server: server, device: device, accountKids: [minh])
        _ = try await model.confirmSignIn(code: "123456")
        _ = model

        let relaunched = device.model(server: server)
        #expect(await relaunched.resumePendingMerge())
        #expect(relaunched.accountFlow == .merge)
        #expect(relaunched.mergeChoice?.guest.id == bin.id)
        #expect(await relaunched.merge(.new, into: nil) == .merged(.new, name: "Bin"))
    }

    // MARK: B6 · hidden profiles

    /// H1–H5: hide Bin → off the device, listed hidden; restore → back; hide again, delete for
    /// good → gone on the server and the device.
    @Test func hideRestoreAndDeleteAProfile() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan", "Bin"], server: server, device: device)
        let bin = kids[1]
        // A lesson of Bin waits in the queue (finished offline).
        let record = SyncAppTests.record(day: "2026-12-16", stars: 2, child: bin.id)
        try device.attempts.append(record)
        await server.setOffline(true)
        await model.sync?.attemptFinished(AttemptPayload(record))
        await server.setOffline(false)

        #expect(await model.archiveProfile(bin.id) == .done)
        #expect(model.profiles.profiles.map(\.id) == [kids[0].id])
        #expect(model.archivedProfiles.map(\.id) == [bin.id])
        #expect(device.attempts.history().allSatisfy { $0.childId != bin.id })
        #expect(await server.rows.values.contains { $0.childId == bin.id }, "its lesson was sent before it left")

        #expect(await model.restoreProfile(bin.id) == .done)
        #expect(Set(model.profiles.profiles.map(\.id)) == Set(kids.map(\.id)))
        #expect(model.archivedProfiles.isEmpty)

        #expect(await model.archiveProfile(bin.id) == .done)
        #expect(await model.deleteProfile(bin.id) == .done)
        #expect(model.archivedProfiles.isEmpty)
        #expect(await server.hidden(of: "parent-1").isEmpty)
        #expect(await !server.rows.values.contains { $0.childId == bin.id })
    }

    /// H4: restoring with the account full says `limit`.
    @Test func restoringIntoAFullAccount() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan", "Bin"], server: server, device: device)
        #expect(await model.archiveProfile(kids[1].id) == .done)
        await server.setParentLimit(1)
        #expect(await model.restoreProfile(kids[1].id) == .limit)
    }

    /// H7: a profile hidden on another device leaves this one at the next refresh.
    @Test func profileHiddenElsewhereLeaves() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let (model, kids) = try await Self.parentDevice(["Lan", "Bin"], server: server, device: device)
        await server.archiveElsewhere(kids[1].id, of: "parent-1")
        await model.refreshAccountProfiles()
        #expect(model.profiles.profiles.map(\.id) == [kids[0].id])
        #expect(model.archivedProfiles.map(\.id) == [kids[1].id])
    }

    // MARK: Messages

    /// Every new error has its own line on screen (strings file of content-editor).
    @Test func newErrorsHaveMessages() {
        let errors: [AccountError] = [.reauthRequired, .accountGone, .ticketExpired, .ticketInvalid, .ticketUsed, .notGuest, .needsAccount, .sameUser, .notArchived, .profileLimit, .childNotFound]
        for error in errors {
            let key = AccountMessage.keyName(for: error)
            #expect(key.hasPrefix("account.error."), "\(error)")
            #expect(Bundle.main.localizedString(forKey: key, value: "MISSING", table: nil) != "MISSING", "\(key)")
        }
    }
}
