import Auth
import Foundation
import Profiles
import Testing
@testable import Sync

// SK-183 B1, B4, B5, B6 with the fake server of `AccountTests.swift`: deleting the account (a
// fresh code for a parent, none for a guest, `reauth_required`, already gone), the account gone
// on another device (sync stops, no loop), merging a guest (three modes, the ticket's rules),
// hiding / restoring / deleting a profile, and the pieces (error codes, payloads, ticket file).

@MainActor
@Suite struct AccountDeletionTests {
    typealias H = AccountServiceTests.Harness

    static func lan() -> ServerChildProfile { server("Lan") }
    static func bin() -> ServerChildProfile { server("Bin") }

    static func server(_ name: String, id: UUID = UUID()) -> ServerChildProfile {
        ServerChildProfile(
            id: id, displayName: name, avatar: "meo", grade: 2, ageGroup: "discoverer", languageMode: "bilingual",
            voiceMode: "both", timezone: "Asia/Ho_Chi_Minh", createdAt: "2026-12-01T02:00:00Z"
        )
    }

    /// A signed-in parent `family@b.vn` (`parent-1`) with Lan and Bin.
    static func family(_ h: H, profiles: [ServerChildProfile] = [lan(), bin()]) async -> AccountService {
        await h.server.addAccount(email: "family@b.vn", userId: "parent-1", profiles: profiles)
        await h.server.setSession(.init(userId: "parent-1", email: "family@b.vn", isGuest: false))
        let account = h.account()
        await account.refresh()
        return account
    }

    /// D1/D6 (app side of the RPC): a parent needs a fresh code; without one no call is made. The
    /// code goes to the account's own email (`deleteAccount`), the status stays the parent's, then
    /// `delete_my_account` deletes and the session ends on this device.
    @Test func aParentDeletesWithAFreshCode() async throws {
        let h = H()
        defer { h.cleanUp() }
        let account = await Self.family(h)
        await #expect(throws: AccountError.reauthRequired) { try await account.deleteAccount() }
        #expect(await h.server.deleteCalls == 0)

        try await account.startDeletionCode()
        #expect(await h.server.codeRequests == [.deleteAccount])
        #expect(account.pending?.email == "family@b.vn")
        try await account.confirm(code: "123456")
        #expect(account.status == .parent(userId: "parent-1", email: "family@b.vn"))
        #expect(account.deletionVerifiedAt == AccountServiceTests.start)

        #expect(try await account.deleteAccount() == .deleted)
        #expect(account.status == .signedOut)
        #expect(account.deletionVerifiedAt == nil)
        #expect(await h.server.signOuts == 1)
        #expect(await h.server.goneUsers.contains("parent-1"))
        #expect(await h.server.profiles["parent-1"] == nil)
        #expect(await h.server.accounts["family@b.vn"] == nil)
    }

    /// D7: the server says `reauth_required` (clock off) → the code can be asked for again at once
    /// (no 60 s wait), a new code then lets the deletion through. Cancelling forgets the code.
    @Test func reauthRequiredAsksForANewCode() async throws {
        let h = H()
        defer { h.cleanUp() }
        let account = await Self.family(h)
        await h.server.setRefuseReauthOnce(true)
        try await account.startDeletionCode()
        try await account.confirm(code: "123456")
        await #expect(throws: AccountError.reauthRequired) { try await account.deleteAccount() }
        #expect(account.deletionVerifiedAt == nil)
        #expect(account.status == .parent(userId: "parent-1", email: "family@b.vn"), "nothing deleted")
        #expect(account.resendAvailableAt == nil, "Gửi lại works now")
        try await account.resendCode()
        try await account.confirm(code: "123456")
        #expect(try await account.deleteAccount() == .deleted)

        // Cancel before the code: nothing is kept for a later deletion.
        let other = H()
        defer { other.cleanUp() }
        let second = await Self.family(other)
        try await second.startDeletionCode()
        second.cancelCode()
        #expect(second.pending == nil)
        await #expect(throws: AccountError.reauthRequired) { try await second.deleteAccount() }
        #expect(await other.server.goneUsers.isEmpty)
    }

    /// D7: offline when deleting → `offline`, the session and the account stay; once online the
    /// same verified code still works (no new code).
    @Test func offlineDeletesNothing() async throws {
        let h = H()
        defer { h.cleanUp() }
        let account = await Self.family(h)
        try await account.startDeletionCode()
        try await account.confirm(code: "123456")
        await h.server.setOffline(true)
        await #expect(throws: AccountError.offline) { try await account.deleteAccount() }
        #expect(account.isParent)
        #expect(await h.server.signOuts == 0)
        #expect(await h.server.goneUsers.isEmpty)
        await h.server.setOffline(false)
        #expect(try await account.deleteAccount() == .deleted)
    }

    /// D3/D8: a guest deletes without a code; the next sync is a new guest (another user id).
    @Test func aGuestDeletesWithoutACode() async throws {
        let h = H()
        defer { h.cleanUp() }
        let engine = h.engine()
        let minh = AccountServiceTests.child("Minh")
        await engine.sync(profile: minh, history: [AccountServiceTests.attempt(child: minh.id)])
        let guest = try #require(engine.userId)
        let account = h.account()
        await account.refresh()
        await #expect(throws: AccountError.noSession) { try await account.startDeletionCode() }
        #expect(try await account.deleteAccount() == .deleted)
        #expect(account.status == .signedOut)
        #expect(await h.server.goneUsers.contains(guest))
        #expect(await h.server.rows.isEmpty, "the server copy is gone too (decision 3)")

        await engine.resetForSignOut()
        await engine.sync(profile: AccountServiceTests.child("Na"))
        #expect(engine.userId != guest)
    }

    /// B2/B4: deleted on another device → `deleteAccount` finds it gone and still ends the session;
    /// asking for a deletion code to an email the server no longer knows says `accountGone`.
    @Test func alreadyDeletedElsewhere() async throws {
        let h = H()
        defer { h.cleanUp() }
        let account = await Self.family(h)
        try await account.startDeletionCode()
        try await account.confirm(code: "123456")
        await h.server.deleteElsewhere("parent-1")
        #expect(try await account.deleteAccount() == .alreadyGone)
        #expect(account.status == .signedOut)

        let other = H()
        defer { other.cleanUp() }
        let second = await Self.family(other)
        await other.server.deleteElsewhere("parent-1")
        await #expect(throws: AccountError.accountGone) { try await second.startDeletionCode() }
        await #expect(throws: AccountError.accountGone) { try await second.listProfiles() }
        await #expect(throws: AccountError.accountGone) { try await second.archiveProfile(UUID()) }
    }
}

@MainActor
@Suite struct AccountGoneSyncTests {
    typealias H = AccountServiceTests.Harness

    /// B4/D9: `account_not_found` from any RPC → `accountLoss` once, the callback once, the queue
    /// kept as it is (the app clears it), no retry loop: later syncs make no call.
    @Test func accountNotFoundStopsTheSync() async throws {
        let h = H()
        defer { h.cleanUp() }
        let lan = AccountDeletionTests.lan()
        _ = await AccountDeletionTests.family(h, profiles: [lan])
        let engine = h.engine()
        engine.adopt([lan.serverProfile], userId: "parent-1")
        var losses: [AccountLoss] = []
        engine.onAccountLoss = { losses.append($0) }
        await h.server.deleteElsewhere("parent-1")

        let lanPayload = ProfilePayload(lan.childProfile)
        await engine.sync(profile: lanPayload, history: [AccountServiceTests.attempt(child: lan.id)])
        #expect(engine.accountLoss == .accountNotFound)
        #expect(losses == [.accountNotFound])
        #expect(engine.queuedCount == 1)
        let calls = await h.server.rpcCalls
        await engine.sync(profile: lanPayload, force: true)
        await engine.attemptFinished(AccountServiceTests.attempt(child: lan.id))
        #expect(await h.server.rpcCalls == calls, "no call while the account is gone")
        #expect(losses.count == 1)
        #expect(await engine.createProfileNow(AccountServiceTests.child("Su")) == .accountGone || engine.accountLoss != nil)

        await engine.resetForSignOut()
        #expect(engine.accountLoss == nil)
        #expect(engine.queuedCount == 0)
    }

    /// Q3/B4: the account's session can no longer be refreshed (`sessionEnded`) → `accountLoss`
    /// `.sessionEnded`, no new guest is made under the account's profiles.
    @Test func refusedAccountSessionIsNotSwappedForAGuest() async throws {
        let h = H()
        defer { h.cleanUp() }
        let lan = AccountDeletionTests.lan()
        _ = await AccountDeletionTests.family(h, profiles: [lan])
        let engine = h.engine()
        engine.adopt([lan.serverProfile], userId: "parent-1")
        await h.server.setSessionRefused(true)
        await engine.sync(profile: ProfilePayload(lan.childProfile))
        #expect(engine.accountLoss == .sessionEnded)
        #expect(engine.userId == "parent-1", "no guest took its place")
        #expect(engine.queuedCount == 0)

        let account = h.account()
        await account.refresh()
        await #expect(throws: AccountError.sessionEnded) { try await account.listProfiles() }
        #expect(AccountError.sessionEnded.meansAccountGone)
    }

    /// `createProfileNow` and `fetchHome` see the loss too.
    @Test func addingAndRestoringSeeTheLoss() async throws {
        let h = H()
        defer { h.cleanUp() }
        let lan = AccountDeletionTests.lan()
        _ = await AccountDeletionTests.family(h, profiles: [lan])
        let engine = h.engine()
        engine.adopt([lan.serverProfile], userId: "parent-1")
        await h.server.deleteElsewhere("parent-1")
        #expect(await !engine.fetchHome(childId: lan.id))
        #expect(engine.accountLoss == .accountNotFound)

        let other = H()
        defer { other.cleanUp() }
        _ = await AccountDeletionTests.family(other, profiles: [])
        let second = other.engine()
        await other.server.deleteElsewhere("parent-1")
        #expect(await second.createProfileNow(AccountServiceTests.child("Su")) == .accountGone)
    }

    /// A guest's loss handled by the app (`clearAccountLoss`): syncing works again.
    @Test func clearingTheLossSyncsAgain() async throws {
        let h = H()
        defer { h.cleanUp() }
        let engine = h.engine()
        let minh = AccountServiceTests.child("Minh")
        await engine.sync(profile: minh)
        engine.noteAccountLoss(.accountNotFound)
        engine.noteAccountLoss(.sessionEnded)
        #expect(engine.accountLoss == .accountNotFound, "the first loss is kept")
        engine.clearAccountLoss()
        await engine.attemptFinished(AccountServiceTests.attempt(child: minh.id))
        #expect(engine.queuedCount == 0)
    }

    /// B5: held, nothing is sent (queued only); released, it goes. `forget` drops a profile's
    /// waiting attempts, link and Home.
    @Test func holdAndForget() async throws {
        let h = H()
        defer { h.cleanUp() }
        let engine = h.engine()
        let minh = AccountServiceTests.child("Minh")
        await engine.sync(profile: minh)
        await engine.hold()
        #expect(engine.isHeld)
        await engine.attemptFinished(AccountServiceTests.attempt(child: minh.id))
        #expect(engine.queuedCount == 1)
        #expect(await engine.sendEverything() == 1)
        engine.release()
        #expect(await engine.sendEverything() == 0)
        #expect(engine.isLinked(minh.id))

        await h.server.setOffline(true)
        await engine.attemptFinished(AccountServiceTests.attempt(child: minh.id))
        let su = UUID()
        await engine.sync(profile: nil, history: [AccountServiceTests.attempt(child: su)])
        #expect(engine.queuedCount == 2)
        await engine.forget(childId: minh.id)
        #expect(engine.queuedCount(childId: minh.id) == 0)
        #expect(engine.queuedCount(childId: su) == 1)
        #expect(!engine.isLinked(minh.id))
        #expect(engine.profileLink == nil)
        #expect(engine.home == nil)
    }
}

@MainActor
@Suite struct MergeGuestTests {
    typealias H = AccountServiceTests.Harness

    /// A guest "Minh" with `lessons` attempts synced, the account `family@b.vn` (`parent-1`) with
    /// `profiles`. Returns the account service (still the guest's), the engine and Minh.
    static func setUp(_ h: H, lessons: Int = 3, profiles: [ServerChildProfile]) async throws -> (AccountService, SyncEngine, ProfilePayload, String) {
        await h.server.addAccount(email: "family@b.vn", userId: "parent-1", profiles: profiles)
        let engine = h.engine()
        let minh = AccountServiceTests.child("Minh")
        await engine.sync(profile: minh, history: (0..<lessons).map { _ in AccountServiceTests.attempt(child: minh.id) })
        let guest = try #require(engine.userId)
        let account = h.account()
        await account.refresh()
        return (account, engine, minh, guest)
    }

    static func signIn(_ account: AccountService) async throws {
        try await account.startCode(email: "family@b.vn", purpose: .signIn)
        try await account.confirm(code: "123456")
    }

    /// M2 + M3 (app side): the account full → `new` says `profileLimit` and the ticket still works;
    /// `into` Lan then moves Minh's attempts; the guest is gone. M5: the same call again →
    /// `already`, nothing moved twice; another mode → `ticketUsed`.
    @Test func fullAccountMergesIntoAProfile() async throws {
        let h = H()
        defer { h.cleanUp() }
        let lan = AccountDeletionTests.lan()
        let (account, _, minh, guest) = try await Self.setUp(h, profiles: [lan, AccountDeletionTests.bin()])
        let ticket = try await account.createMergeTicket()
        #expect(ticket.expiry == Date(timeIntervalSince1970: 1_797_473_700))
        try await Self.signIn(account)

        await #expect(throws: AccountError.profileLimit) { try await account.mergeGuest(ticket: ticket.ticket, mode: .new, target: nil) }
        let result = try await account.mergeGuest(ticket: ticket.ticket, mode: .into, target: lan.id)
        #expect(result.mode == .into)
        #expect(!result.already)
        #expect(result.attemptsMoved == 3)
        #expect(result.targetChildId == lan.id)
        #expect(result.profiles.map(\.displayName) == ["Lan", "Bin"])
        #expect(await h.server.goneUsers.contains(guest))
        #expect(await h.server.rows.values.allSatisfy { $0.childId == lan.id })
        #expect(await h.server.rows.values.filter { $0.childId == minh.id }.isEmpty)

        let again = try await account.mergeGuest(ticket: ticket.ticket, mode: .into, target: lan.id)
        #expect(again.already)
        #expect(await h.server.rows.count == 3, "nothing moved twice")
        await #expect(throws: AccountError.ticketUsed) { try await account.mergeGuest(ticket: ticket.ticket, mode: .discard, target: nil) }
    }

    /// M1/M8: room → `new` keeps Minh's id under the account; M4: `discard` moves nothing.
    @Test func newAndDiscard() async throws {
        let h = H()
        defer { h.cleanUp() }
        let (account, _, minh, guest) = try await Self.setUp(h, profiles: [AccountDeletionTests.lan()])
        let ticket = try await account.createMergeTicket()
        try await Self.signIn(account)
        let result = try await account.mergeGuest(ticket: ticket.ticket, mode: .new, target: UUID())
        #expect(result.movedProfileIds == [minh.id])
        #expect(result.targetChildId == nil, "no target sent for new")
        #expect(result.profiles.map(\.id).contains(minh.id))
        #expect(await h.server.profiles["parent-1"]?.count == 2)
        #expect(await h.server.goneUsers.contains(guest))

        let other = H()
        defer { other.cleanUp() }
        let (second, _, _, guest2) = try await Self.setUp(other, profiles: [AccountDeletionTests.lan()])
        let ticket2 = try await second.createMergeTicket()
        try await Self.signIn(second)
        let discarded = try await second.mergeGuest(ticket: ticket2.ticket, mode: .discard, target: nil)
        #expect(discarded.attemptsMoved == 0)
        #expect(await other.server.profiles["parent-1"]?.count == 1)
        #expect(await other.server.goneUsers.contains(guest2))
        #expect(await other.server.rows.isEmpty)
    }

    /// M5/M6/M10 (app side): an expired ticket, an unknown one, a second ticket replacing the
    /// first; the account cannot make a ticket, a guest cannot merge (no call); `into` without a
    /// target makes no call. A lost answer then the same call → `already`.
    @Test func ticketRules() async throws {
        let h = H()
        defer { h.cleanUp() }
        let (account, _, _, _) = try await Self.setUp(h, profiles: [AccountDeletionTests.lan()])
        let first = try await account.createMergeTicket()
        let second = try await account.createMergeTicket()
        await #expect(throws: AccountError.needsAccount) { try await account.mergeGuest(ticket: second.ticket, mode: .new, target: nil) }
        #expect(await h.server.mergeCalls == 0)
        try await Self.signIn(account)
        await #expect(throws: AccountError.notGuest) { try await account.createMergeTicket() }
        await #expect(throws: AccountError.ticketInvalid) { try await account.mergeGuest(ticket: first.ticket, mode: .new, target: nil) }
        await #expect(throws: AccountError.ticketInvalid) { try await account.mergeGuest(ticket: "nonsense", mode: .new, target: nil) }
        await #expect(throws: AccountError.childNotFound) { try await account.mergeGuest(ticket: second.ticket, mode: .into, target: nil) }
        let calls = await h.server.mergeCalls
        #expect(calls == 2)

        await h.server.setLoseNextMergeAnswer(true)
        await #expect(throws: AccountError.offline) { try await account.mergeGuest(ticket: second.ticket, mode: .new, target: nil) }
        let retried = try await account.mergeGuest(ticket: second.ticket, mode: .new, target: nil)
        #expect(retried.already)
        #expect(await h.server.profiles["parent-1"]?.count == 2, "no second copy")

        let other = H()
        defer { other.cleanUp() }
        let (late, _, _, _) = try await Self.setUp(other, profiles: [])
        let old = try await late.createMergeTicket()
        try await Self.signIn(late)
        await other.server.expireTickets()
        await #expect(throws: AccountError.ticketExpired) { try await late.mergeGuest(ticket: old.ticket, mode: .new, target: nil) }
    }
}

@MainActor
@Suite struct HiddenProfileTests {
    typealias H = AccountServiceTests.Harness

    /// H1–H4 (app side): hide Bin → `list_child_profiles` has Lan active and Bin hidden; hiding
    /// again is fine; restore with the account full → `profileLimit`; hide Lan then restore Bin →
    /// works; delete an active profile → `notArchived`, the hidden Lan → gone with its attempts.
    @Test func hideRestoreDelete() async throws {
        let h = H()
        defer { h.cleanUp() }
        let lan = AccountDeletionTests.lan()
        let bin = AccountDeletionTests.bin()
        let account = await AccountDeletionTests.family(h, profiles: [lan, bin])
        let engine = h.engine()
        engine.adopt([lan.serverProfile, bin.serverProfile], userId: "parent-1")
        await engine.sync(profile: ProfilePayload(lan.childProfile), history: [AccountServiceTests.attempt(child: lan.id)])

        let hidden = try await account.archiveProfile(bin.id)
        #expect(hidden?.id == bin.id)
        var list = try await account.listProfiles()
        #expect(list.profiles.map(\.id) == [lan.id])
        #expect(list.archived.map(\.id) == [bin.id])
        #expect(list.hasRoom)
        try await account.archiveProfile(bin.id)

        let su = AccountServiceTests.child("Su")
        guard case .created = await engine.createProfileNow(su) else { Issue.record("Su not made"); return }
        await #expect(throws: AccountError.profileLimit) { try await account.restoreProfile(bin.id) }
        try await account.archiveProfile(lan.id)
        try await account.restoreProfile(bin.id)
        try await account.restoreProfile(bin.id)
        list = try await account.listProfiles()
        #expect(Set(list.profiles.map(\.id)) == [su.id, bin.id])
        #expect(list.archived.map(\.id) == [lan.id])

        await #expect(throws: AccountError.notArchived) { try await account.deleteProfile(bin.id) }
        try await account.deleteProfile(lan.id)
        #expect(try await account.listProfiles().archived.isEmpty)
        #expect(await h.server.rows.values.filter { $0.childId == lan.id }.isEmpty)
        await #expect(throws: AccountError.childNotFound) { try await account.deleteProfile(lan.id) }
    }

    /// H4: a guest gets `needsAccount` without a call.
    @Test func aGuestCannotHide() async throws {
        let h = H()
        defer { h.cleanUp() }
        _ = try await h.server.signIn()
        let account = h.account()
        await account.refresh()
        let calls = await h.server.rpcCalls
        await #expect(throws: AccountError.needsAccount) { try await account.archiveProfile(UUID()) }
        await #expect(throws: AccountError.needsAccount) { try await account.restoreProfile(UUID()) }
        await #expect(throws: AccountError.needsAccount) { try await account.deleteProfile(UUID()) }
        #expect(await h.server.rpcCalls == calls)
    }
}

// MARK: - Pieces

@Suite struct AccountManagePiecesTests {
    /// Every `error_code` of the ticket's contract → its `AccountError`; unknown → `server`.
    @MainActor @Test func rpcCodesMap() {
        let table: [(String?, AccountError)] = [
            ("reauth_required", .reauthRequired), ("account_not_found", .accountGone), ("ticket_expired", .ticketExpired),
            ("ticket_invalid", .ticketInvalid), ("ticket_used", .ticketUsed), ("not_guest", .notGuest),
            ("needs_account", .needsAccount), ("same_user", .sameUser), ("not_archived", .notArchived),
            ("profile_limit", .profileLimit), ("child_not_found", .childNotFound),
            ("invalid_input", .server("invalid_input")), ("brand_new", .server("brand_new")), (nil, .server("failed")),
        ]
        for (code, expected) in table {
            #expect(AccountError(rpcCode: code) == expected, "\(code ?? "nil")")
        }
        #expect(AccountError.accountGone.meansAccountGone)
        #expect(!AccountError.offline.meansAccountGone)
        #expect(AccountService.mapped(SyncError.sessionEnded) == .sessionEnded)
        #expect(AccountService.mapped(AccountError.noAccount, purpose: .deleteAccount) == .accountGone)
        #expect(AccountService.mapped(AccountError.noAccount, purpose: .signIn) == .noAccount)
    }

    /// `list_child_profiles` with `archived` (SK-183) and without it (a server before SK-183).
    @Test func profileListWithAndWithoutArchived() throws {
        let profile = #"{"id":"8f0c2f7e-3c1b-4a55-9a51-6f2a8c0d1e11","display_name":"Bin","avatar":"ga","grade":1,"age_group":"explorer","language_mode":"bilingual","voice_mode":"both","timezone":"Asia/Ho_Chi_Minh","created_at":"2026-12-17T02:00:00Z","archived_at":"2026-12-17T03:00:00Z"}"#
        let with = #"{"success":true,"data":{"is_guest":false,"limit":2,"profiles":[],"archived":[\#(profile)]}}"#
        let list = try #require(try JSONDecoder().decode(RPCResponse<ProfileList>.self, from: Data(with.utf8)).data)
        #expect(list.archived.map(\.displayName) == ["Bin"])
        #expect(list.profiles.isEmpty)
        let without = #"{"success":true,"data":{"is_guest":true,"limit":1,"profiles":[]}}"#
        let old = try #require(try JSONDecoder().decode(RPCResponse<ProfileList>.self, from: Data(without.utf8)).data)
        #expect(old.archived.isEmpty)
    }

    /// `merge_guest`'s `data` as the ticket writes it; missing optional keys fall back.
    @Test func mergeResultDecodes() throws {
        let json = """
        {"success":true,"error_code":null,"error":null,"data":{"mode":"into","already":true,
         "moved_profile_ids":[],"target_child_id":"1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00","attempts_moved":3,"profiles":[]}}
        """
        let result = try #require(try JSONDecoder().decode(RPCResponse<MergeResult>.self, from: Data(json.utf8)).data)
        #expect(result.mode == .into)
        #expect(result.already)
        #expect(result.attemptsMoved == 3)
        #expect(result.targetChildId == UUID(uuidString: "1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00"))
        let short = try #require(try JSONDecoder().decode(RPCResponse<MergeResult>.self, from: Data(#"{"success":true,"data":{"mode":"discard"}}"#.utf8)).data)
        #expect(!short.already)
        #expect(short.profiles.isEmpty)
        let ignored = try JSONDecoder().decode(RPCResponse<IgnoredData>.self, from: Data(#"{"success":true,"data":null}"#.utf8))
        #expect(ignored.success)
        let ticket = try #require(try JSONDecoder().decode(RPCResponse<MergeTicket>.self, from: Data(#"{"success":true,"data":{"ticket":"abc_-","expires_at":"2026-12-17T02:15:00.123+00:00"}}"#.utf8)).data)
        #expect(ticket.expiry != nil)
        let deletion = try #require(try JSONDecoder().decode(RPCResponse<ProfileDeletion>.self, from: Data(#"{"success":true,"data":{"id":"1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00","deleted":true}}"#.utf8)).data)
        #expect(deletion.deleted)
    }

    /// The parameters of `merge_guest` and the profile RPCs as PostgREST gets them.
    @Test func rpcParameters() throws {
        let id = try #require(UUID(uuidString: "1D9A0B55-7E0E-4D2C-8A77-0C6C3B2A9F00"))
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        let merge = String(decoding: try encoder.encode(SupabaseTransport.MergeParams(ticket: "t", mode: .new, target: nil)), as: UTF8.self)
        #expect(merge == #"{"p_mode":"new","p_target_child_id":null,"p_ticket":"t"}"#)
        let into = String(decoding: try encoder.encode(SupabaseTransport.MergeParams(ticket: "t", mode: .into, target: id)), as: UTF8.self)
        #expect(into == #"{"p_mode":"into","p_target_child_id":"1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00","p_ticket":"t"}"#)
        let child = String(decoding: try encoder.encode(SupabaseTransport.ChildParams(childId: id)), as: UTF8.self)
        #expect(child.lowercased() == #"{"p_child_id":"1d9a0b55-7e0e-4d2c-8a77-0c6c3b2a9f00"}"#)
    }

    /// Q3: a refused refresh (`sessionMissing`, or a 4xx) of an account's session → `sessionEnded`;
    /// of a guest's → `auth` as before (SK-022: a new guest); a 5xx is not a refusal.
    @Test func refusedRefreshOfAnAccount() {
        #expect(SupabaseTransportClassify.classify(AuthError.sessionMissing, account: true) == .sessionEnded)
        #expect(SupabaseTransportClassify.classify(AccountPiecesTests.api("refresh_token_not_found", status: 400), account: true) == .sessionEnded)
        #expect(SupabaseTransportClassify.classify(AuthError.sessionMissing, account: false) == .auth("session missing"))
        #expect(SupabaseTransportClassify.classify(AccountPiecesTests.api("unexpected_failure", status: 502), account: true) == .server("auth HTTP 502"))
        #expect(SupabaseTransport.accountError(SyncError.sessionEnded) == .sessionEnded)
    }

    /// The ticket file: round trip, usable until its time (with a margin), a broken file removed.
    @Test func pendingMergeFile() throws {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent("PendingMerge-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = PendingMergeStore(directory: dir)
        #expect(store.load() == nil)
        let expiry = Date(timeIntervalSince1970: 1_797_473_700)
        let merge = PendingMerge(ticket: "tok", expiresAt: expiry, guestUserId: "guest-1", guestChildIds: [UUID()])
        try store.save(merge)
        #expect(store.load() == merge)
        #expect(merge.isUsable(at: expiry.addingTimeInterval(-61), margin: 60))
        #expect(!merge.isUsable(at: expiry.addingTimeInterval(-59), margin: 60))
        #expect(PendingMerge(ticket: "t", expiresAt: nil, guestUserId: "g", guestChildIds: []).isUsable(at: .distantFuture))
        try Data("{".utf8).write(to: store.fileURL)
        #expect(store.load() == nil)
        #expect(!FileManager.default.fileExists(atPath: store.fileURL.path))
        store.delete()
    }
}

/// `SupabaseTransport.classify(_:accountSession:)` without a client (the rule only).
enum SupabaseTransportClassify {
    static func classify(_ error: any Error, account: Bool) -> SyncError {
        SupabaseTransport.classifyRefresh(error, accountSession: account)
    }
}
