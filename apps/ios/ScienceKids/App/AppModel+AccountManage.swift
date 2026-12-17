import Foundation
import Profiles
import Sync

// SK-183, app side: deleting the account or the guest's data (B2, B3), the account gone on
// another device (B4), merging the guest's profile into the account at sign-in (B5), hiding,
// restoring and deleting a profile (B6). The server calls are `AccountService`'s; this part keeps
// the device in step (profiles, lesson history, known words, sync state, the ticket file).

/// The slip on Welcome after the account left the device (canvas Account-Gone).
enum WelcomeNotice: Hashable {
    /// `account_not_found`: deleted on another device (kind `gone`, `account.gone.*`).
    case accountGone
    /// The account's session was refused when refreshed (deleted, or ended): not told apart by the
    /// server (Q3), so the slip says only that this device was signed out (`account.ended.*`).
    case sessionEnded
    /// The parent deleted the account here (kind `deleted`, `account.delete.done`).
    case accountDeleted
    /// The guest's data was deleted here (kind `guestDeleted`, `guest.delete.done`).
    case guestDeleted
}

/// What the deletion screens show before the parent decides (Account-Delete › explain).
struct DeletionSummary: Hashable {
    /// Names of the account's profiles, active (on this device) and hidden; the guest's one.
    let names: [String]
    /// Finished lessons on this device the server has not stored (they are lost too).
    let unsent: Int
    /// Finished lessons of the guest's profile on this device (guest body).
    let lessons: Int
}

/// The answer to "Xoá tài khoản" / "Xoá dữ liệu" (B2, B3).
enum AccountDeletionOutcome: Hashable {
    /// Deleted (or already gone): the device is clear, Welcome shows its slip.
    case deleted
    /// `reauth_required`: back to the code screen, a new code can be sent now.
    case needsCode
    /// No network: nothing deleted, on the server or on the device.
    case offline
    case failed(AccountError)
}

/// The choice screen (Account-Merge): the guest's profile on this device and the account's.
struct MergeChoice: Hashable {
    let guest: ChildProfile
    /// Finished lessons of the guest's profile on this device.
    let lessons: Int
    /// The account's active profiles (`list_child_profiles`), oldest first.
    let accountProfiles: [ServerChildProfile]
    /// "Thêm thành hồ sơ mới" shows: the account has room for the guest's profile.
    var canAddNew: Bool
}

/// What the sign-in code led to (B5).
enum SignInResult: Hashable {
    /// Signed in, the account's profiles are on the device (count).
    case done(Int)
    /// A guest profile is on the device: the choice screen comes next (`mergeChoice`).
    case merge(MergeChoice)
}

/// The answer to a choice on Account-Merge.
enum MergeOutcome: Hashable {
    case merged(MergeMode, name: String)
    /// `profile_limit`: back to the choice, without "Thêm mới" (`mergeChoice.canAddNew` false).
    case full
    /// The ticket is no use any more (expired, used, invalid): the guest's profile left the
    /// device, the account is in (Account-Merge › expired).
    case expired
    case offline
    case failed(AccountError)
}

/// The answer to hiding, restoring or deleting a profile (B6).
enum ProfileActionOutcome: Hashable {
    case done
    case offline
    /// Restoring with the account full (`profile_limit`).
    case limit
    case failed(AccountError)
}

extension AppModel {
    /// A lesson is on screen (the account's loss waits for it to close, D9).
    var isLessonOpen: Bool {
        path.contains { if case .lesson = $0 { true } else { false } }
    }

    // MARK: B4 · the account gone

    /// `SyncEngine.onAccountLoss`.
    func accountLost(_ loss: AccountLoss) {
        if isLessonOpen {
            pendingAccountLoss = loss
            log.notice("account gone during a lesson: handled when it closes")
            return
        }
        Task { await handleAccountLoss(loss) }
    }

    /// A guest's user gone (removed on the server): a new guest, the device's data kept and sent
    /// again (SK-022). An account removed (`accountNotFound`): signed out, every file of the account
    /// removed (waiting attempts dropped), Welcome with the slip Account-Gone. An account's session
    /// refused (`sessionEnded`: deleted, or only run out, decision 32): signed out, Welcome with its
    /// slip, but the account's files stay on the device, marked with its user id, and nothing is
    /// sent until a sign-in: the same account again takes them back (`finishSignIn`), another
    /// account or "Bắt đầu lại" removes them. No call loops: the engine sends nothing while
    /// `accountLoss` is set or it is held.
    func handleAccountLoss(_ loss: AccountLoss) async {
        guard let sync else { return }
        guard let account else {
            // Accounts off (tests, a build without the account screens): nothing to sign out of
            // here. The engine works again (it retries nothing by itself; the next sync finds out).
            sync.clearAccountLoss()
            log.error("account loss with accounts off (\(String(describing: loss), privacy: .public)): ignored")
            return
        }
        await account.refresh()
        if account.isGuest, loss == .accountNotFound {
            await account.accountWasRemoved()
            sync.clearAccountLoss()
            log.notice("guest user gone on the server: starting again as a new guest, the device's data kept")
            await syncNow()
            return
        }
        let userId = sync.userId ?? account.userId
        await account.accountWasRemoved()
        accountFlow = nil
        switch loss {
        case .accountNotFound:
            await sync.resetForSignOut()
            removeAccountData()
            welcomeNotice = .accountGone
            log.notice("the account is gone: signed out, the account's data left the device")
        case .sessionEnded:
            await keepSignedOutAccount(userId: userId, sync: sync)
            welcomeNotice = .sessionEnded
        }
    }

    /// `sessionEnded`: the files stay, marked (`signed-out-account.json`); the screens forget the
    /// account; the engine holds what waits. The mark not written → as `accountNotFound` (the
    /// files without a mark would come back at launch with no session).
    private func keepSignedOutAccount(userId: String?, sync: SyncEngine) async {
        sync.holdNow()
        sync.clearAccountLoss()
        pendingMerges?.delete()
        do {
            guard let store = signedOutAccounts else { throw CocoaError(.fileNoSuchFile) }
            try store.save(SignedOutAccount(userId: userId, signedOutAt: Date()))
        } catch {
            log.error("signed-out account not marked, its files go: \(String(describing: error), privacy: .public)")
            await sync.resetForSignOut()
            removeAccountData()
            return
        }
        clearAccountFromScreen()
        log.notice("the account's session was refused: signed out, the account's files kept on the device until a sign-in")
    }

    /// SK-183 (decisions 32, 35): a parent session with a signed-out account kept on the device.
    /// The same user → the kept profiles come back (`restoreAccountProfiles`), what waits is sent,
    /// the mark goes and the engine works again; returns the device's profile count. A failure
    /// (offline) keeps the mark and the hold for the next try. Another user (or a mark without a
    /// user) → the kept files and the sync state go, as at a sign-in to another account; returns
    /// `nil`, like when there is no mark or no parent session: the caller goes on as usual.
    /// Called by `finishSignIn` (after the code), `restoreAccountIfNeeded` (launch) and
    /// `refreshAccountProfiles` (foreground), so a sign-in whose last step failed does not hold the
    /// engine for good.
    @discardableResult
    func reclaimSignedOutAccount() async throws(AccountError) -> Int? {
        guard let held = signedOutAccounts?.load(), let account, account.isParent else { return nil }
        guard let heldUser = held.userId, heldUser == account.userId else {
            await sync?.resetForSignOut()
            removeAccountData()
            log.notice("another account signed in: the files kept for the signed-out account left the device")
            return nil
        }
        profiles = (try? store?.load()) ?? ProfileLibrary()
        sync?.release()
        do throws(AccountError) {
            let count = try await restoreAccountProfiles()
            signedOutAccounts?.delete()
            await syncNow()
            log.notice("signed in again to the account kept on this device: its files are back")
            return count
        } catch {
            // Still kept (offline, or the session refused again: marked again) → held for the next
            // try. The account gone (`account_not_found`) already removed everything: no hold.
            if signedOutAccounts?.load() != nil {
                sync?.holdNow()
                profiles = ProfileLibrary()
            }
            throw error
        }
    }

    /// Where the mark of a signed-out account lives: next to the merge ticket (Application
    /// Support; the test folder in tests).
    var signedOutAccounts: SignedOutAccountStore? {
        pendingMerges.map { SignedOutAccountStore(directory: $0.directory) }
    }

    /// "Đã hiểu" on the Welcome slip.
    func dismissWelcomeNotice() {
        welcomeNotice = nil
    }

    // MARK: B2, B3 · deleting

    /// What the explain screen lists.
    func deletionSummary() -> DeletionSummary {
        var names = profiles.profiles.map(\.displayName)
        if account?.isParent == true {
            for hidden in archivedProfiles where !names.contains(hidden.displayName) { names.append(hidden.displayName) }
        }
        let lessons = profile.map { finishedLessons(of: $0) } ?? 0
        return DeletionSummary(names: names, unsent: unsentLessons(), lessons: lessons)
    }

    /// Finished lessons of this device's profiles the server has not stored yet.
    func unsentLessons() -> Int {
        guard let sync else { return 0 }
        let ids = Set(profiles.profiles.map(\.id))
        var waiting = sync.queuedIds
        for record in attempts?.history() ?? [] where ids.contains(record.childId) {
            let key = record.id.uuidString.lowercased()
            if !sync.isAcknowledged(record.id), sync.rejected[key] == nil { waiting.insert(record.id) }
        }
        return waiting.count
    }

    /// `delete_my_account`, then the device as after a sign-out (B2: nothing waiting is sent) and
    /// Welcome with "Đã xoá tài khoản" / "Đã xoá dữ liệu của bé". A parent needs the deletion code
    /// first (`account.startDeletionCode` → `account.confirm`). Offline → nothing changes.
    func deleteAccount() async -> AccountDeletionOutcome {
        guard let account else { return .failed(.notConfigured) }
        // The status may not be read yet on this launch (a guest who never opened the account
        // screens): read it from the stored session (no network).
        await account.refresh()
        let wasGuest = account.isGuest
        do throws(AccountError) {
            try await account.deleteAccount()
        } catch {
            switch error {
            case .reauthRequired: return .needsCode
            case .offline: return .offline
            default:
                log.error("delete_my_account failed: \(error.description, privacy: .public)")
                return .failed(error)
            }
        }
        await sync?.resetForSignOut()
        removeAccountData()
        welcomeNotice = wasGuest ? .guestDeleted : .accountDeleted
        log.notice("account deleted; the account's data left the device")
        return .deleted
    }

    // MARK: B5 · merging the guest at sign-in

    /// The device's guest profile a sign-in would merge (a guest session with a profile here).
    var guestForMerge: ChildProfile? {
        guard let account, account.isGuest, let profile else { return nil }
        return profile
    }

    /// The sign-in code was typed ("Xác nhận"). With a guest profile on the device (B5):
    /// (a) everything waiting is sent (no network → `offline`, nothing changed, not signed in);
    /// (b) a merge ticket with the guest's session, kept in `merge-ticket.json`; (c) the code;
    /// (d) the account's profiles → the choice (`.merge`), or straight `new` when the account has
    /// none. Without a guest profile: SK-182's sign-in (`finishSignIn`).
    func confirmSignIn(code: String) async throws(AccountError) -> SignInResult {
        guard let account, let sync else { throw .notConfigured }
        // Again after a failure that came once the code was right ("Thử lại"): go on from there.
        if account.isParent, account.pending == nil { return try await continueAfterSignIn() }
        // The guest's status may not be read yet on this launch: never take a guest for "no guest".
        if !account.isParent { await account.refresh() }
        guard guestForMerge != nil, let merges = pendingMerges else {
            try await account.confirm(code: code)
            return try await continueAfterSignIn()
        }
        guard account.pending?.purpose == .signIn else { throw .noSession }
        guard code.filter(\.isNumber).count == 6 else { throw .wrongCode }
        // (a)
        await syncNow()
        if await sync.sendEverything() > 0 { throw .offline }
        // (b)
        let guestUser = account.userId ?? ""
        let guestIds = profiles.profiles.map(\.id)
        var merge = merges.load()
        if let kept = merge, kept.verified || kept.guestUserId != guestUser || !kept.isUsable(at: Date(), margin: 120) {
            merges.delete()
            merge = nil
        }
        if merge == nil {
            let ticket = try await account.createMergeTicket()
            let made = PendingMerge(ticket: ticket.ticket, expiresAt: ticket.expiry, guestUserId: guestUser, guestChildIds: guestIds)
            do {
                try merges.save(made)
            } catch {
                log.error("merge ticket not saved: \(String(describing: error), privacy: .public)")
            }
            merge = made
        }
        // (c) From here the session is the account's while the device still has the guest's
        // profile: nothing is sent until the merge says what it becomes.
        await sync.hold()
        do throws(AccountError) {
            try await account.confirm(code: code)
        } catch {
            sync.release()
            throw error
        }
        if var verified = merge {
            verified.verified = true
            try? merges.save(verified)
        }
        return try await continueAfterSignIn()
    }

    /// (d) After the sign-in code: a verified merge waiting → the account's profiles for the
    /// choice (straight `new` when the account has none); otherwise SK-182's sign-in.
    private func continueAfterSignIn() async throws(AccountError) -> SignInResult {
        guard let merge = pendingMerges?.load(), merge.verified else {
            return .done(try await finishSignIn())
        }
        _ = merge
        let choice = try await loadMergeChoice()
        if choice.accountProfiles.isEmpty {
            switch await self.merge(.new, into: nil) {
            case .merged, .expired: return .done(profiles.count)
            case .offline: throw .offline
            case .full: return .merge(mergeChoice ?? choice)
            case .failed(let error): throw error
            }
        }
        return .merge(choice)
    }

    /// Reads the account's profiles for the choice screen (`mergeChoice`).
    @discardableResult
    func loadMergeChoice() async throws(AccountError) -> MergeChoice {
        guard let account else { throw .notConfigured }
        guard let merge = pendingMerges?.load(), merge.verified else { throw .ticketInvalid }
        guard let guest = merge.guestChildIds.lazy.compactMap({ self.profiles.profile(id: $0) }).first else { throw .ticketInvalid }
        let list: ProfileList
        do throws(AccountError) {
            list = try await account.listProfiles()
        } catch {
            if error.meansAccountGone { await handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded) }
            throw error
        }
        profileLimit = list.limit
        archivedProfiles = list.archived
        let choice = MergeChoice(
            guest: guest, lessons: finishedLessons(of: guest), accountProfiles: list.profiles,
            canAddNew: list.profiles.count + merge.guestChildIds.count <= list.limit
        )
        mergeChoice = choice
        return choice
    }

    /// A choice on Account-Merge: `merge_guest` with the kept ticket, then the device:
    /// - `new`: the guest's profile stays (same id, files kept), now the account's;
    /// - `into`, `discard`: the guest's profile and its files leave the device (`into`: the
    ///   target's progress comes from `get_home`; words and lessons under way of the guest go,
    ///   decision 9).
    /// Then the account's profiles as after a sign-in (I8). A lost answer: the same call again
    /// (same ticket) gets `already` from the server.
    func merge(_ mode: MergeMode, into target: UUID?) async -> MergeOutcome {
        guard let account, let sync, let merges = pendingMerges, let merge = merges.load(), merge.verified else {
            return .failed(.ticketInvalid)
        }
        let name = (mode == .into ? mergeChoice?.accountProfiles.first { $0.id == target }?.displayName : nil)
            ?? merge.guestChildIds.lazy.compactMap { self.profiles.profile(id: $0)?.displayName }.first ?? ""
        let result: MergeResult
        do throws(AccountError) {
            result = try await account.mergeGuest(ticket: merge.ticket, mode: mode, target: target)
        } catch {
            switch error {
            case .profileLimit:
                mergeChoice?.canAddNew = false
                return .full
            case .offline:
                return .offline
            case .ticketExpired, .ticketInvalid, .ticketUsed, .notGuest, .sameUser:
                log.notice("merge ticket no use (\(error.description, privacy: .public)): the guest's profile leaves the device")
                await dropGuestAndEnter(merge)
                return .expired
            case .accountGone, .sessionEnded:
                await handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded)
                return .failed(error)
            default:
                log.error("merge_guest failed: \(error.description, privacy: .public)")
                return .failed(error)
            }
        }
        switch result.mode {
        case .new:
            // The guest's profile is the account's now: link it (and the others) under the account.
            if let userId = account.userId { sync.adopt(result.profiles.map(\.serverProfile), userId: userId) }
        case .into, .discard:
            for id in merge.guestChildIds { await removeChildLocally(id) }
        }
        merges.delete()
        mergeChoice = nil
        sync.release()
        do throws(AccountError) {
            try await restoreAccountProfiles()
        } catch {
            log.error("account profiles not read after the merge: \(error.description, privacy: .public)")
        }
        log.notice("guest merged (\(result.mode.rawValue, privacy: .public)); \(result.attemptsMoved) attempt(s) moved")
        return .merged(result.mode, name: name)
    }

    /// The ticket can no longer be used: the guest's profile leaves the device (the server copy
    /// goes with the anonymous-guest clean-up, B5.4), the account's profiles come down.
    func dropGuestAndEnter(_ merge: PendingMerge) async {
        for id in merge.guestChildIds { await removeChildLocally(id) }
        pendingMerges?.delete()
        mergeChoice = nil
        sync?.release()
        do throws(AccountError) {
            try await restoreAccountProfiles()
        } catch {
            log.error("account profiles not read after a lost merge: \(error.description, privacy: .public)")
        }
    }

    /// The parent left before the code was right: the ticket is forgotten, nothing else changes.
    func cancelMerge() {
        guard let merges = pendingMerges, let merge = merges.load(), !merge.verified else { return }
        merges.delete()
        sync?.release()
    }

    /// Launch (M10): a merge was under way. Code never verified → forgotten. Verified and the
    /// ticket still good → the choice screen again (behind the parent gate); out of time → the
    /// guest's profile leaves, the account comes in. Returns whether the choice shows.
    @discardableResult
    func resumePendingMerge() async -> Bool {
        guard let merges = pendingMerges, let merge = merges.load() else { return false }
        guard let account else {
            merges.delete()
            return false
        }
        await account.refresh()
        guard merge.verified, account.isParent else {
            merges.delete()
            sync?.release()
            return false
        }
        guard merge.isUsable(at: Date()) else {
            await dropGuestAndEnter(merge)
            return false
        }
        sync?.holdNow()
        do throws(AccountError) {
            try await loadMergeChoice()
        } catch {
            if error == .ticketInvalid {
                // The guest's profile is no longer on the device: nothing to merge.
                merges.delete()
                sync?.release()
                return false
            }
            log.error("merge choice not read at launch: \(error.description, privacy: .public)")
        }
        accountFlow = .merge
        return true
    }

    // MARK: B6 · hidden profiles

    /// "Ẩn hồ sơ này": hidden on the server, then off this device (its waiting attempts sent
    /// first; a hidden profile still takes them). The one in use hidden → the other one; none
    /// left → the profile screen (Welcome).
    func archiveProfile(_ id: UUID) async -> ProfileActionOutcome {
        guard let account else { return .failed(.notConfigured) }
        do throws(AccountError) {
            try await account.archiveProfile(id)
        } catch {
            return await outcome(of: error)
        }
        if profiles.profile(id: id) != nil {
            _ = await sync?.sendEverything()
            await removeChildLocally(id)
        }
        await refreshArchived()
        return .done
    }

    /// "Đưa về lại": active again, then on this device (`get_home` for its progress).
    func restoreProfile(_ id: UUID) async -> ProfileActionOutcome {
        guard let account else { return .failed(.notConfigured) }
        do throws(AccountError) {
            try await account.restoreProfile(id)
        } catch {
            return await outcome(of: error)
        }
        let active = profiles.activeId
        do throws(AccountError) {
            try await restoreAccountProfiles()
        } catch {
            log.error("restored profile not brought down: \(error.description, privacy: .public)")
        }
        // Bringing one back does not take the child to "Ai đang học?".
        if let active, profiles.profile(id: active) != nil {
            needsProfilePick = false
            pickerCanClose = false
        }
        return .done
    }

    /// "Xoá hẳn" (hidden profiles only): gone on the server and from this device.
    func deleteProfile(_ id: UUID) async -> ProfileActionOutcome {
        guard let account else { return .failed(.notConfigured) }
        do throws(AccountError) {
            try await account.deleteProfile(id)
        } catch {
            return await outcome(of: error)
        }
        archivedProfiles.removeAll { $0.id == id }
        await removeChildLocally(id)
        return .done
    }

    /// Re-reads the hidden profiles (and the limit) for Góc phụ huynh.
    func refreshArchived() async {
        guard let account, account.isParent else { return }
        do throws(AccountError) {
            let list = try await account.listProfiles()
            archivedProfiles = list.archived
            profileLimit = list.limit
        } catch {
            if error.meansAccountGone { await handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded) }
        }
    }

    /// Launch and back to the foreground (H7): a parent's profiles hidden or deleted on another
    /// device leave this one; new ones from another device come down. Never during a lesson.
    func refreshAccountProfiles() async {
        guard let account, account.isParent, !isLessonOpen, mergeChoice == nil, pendingMerges?.load() == nil else { return }
        if signedOutAccounts?.load() != nil {
            // Decision 35: the kept account first (same user → back; another → dropped).
            do throws(AccountError) {
                if try await reclaimSignedOutAccount() != nil { return }
            } catch {
                return
            }
        }
        let keepPick = needsProfilePick
        let active = profiles.activeId
        do throws(AccountError) {
            try await restoreAccountProfiles()
        } catch {
            return
        }
        // Not a sign-in: "Ai đang học?" only when it showed already or the profile in use left.
        if let active, profiles.profile(id: active) != nil { needsProfilePick = keepPick }
    }

    private func outcome(of error: AccountError) async -> ProfileActionOutcome {
        switch error {
        case .offline: return .offline
        case .profileLimit: return .limit
        case .accountGone, .sessionEnded:
            await handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded)
            return .failed(error)
        default: return .failed(error)
        }
    }

    // MARK: Device files of one profile

    /// Takes a profile off the device: the profile, its lesson history and attempts under way,
    /// its known words, its sync state (waiting attempts included: send them first when they
    /// matter). The one in use gone → the first left; two or more left → "Ai đang học?".
    func removeChildLocally(_ id: UUID) async {
        var next = profiles
        let wasActive = next.activeId == id
        guard next.remove(id) else {
            await sync?.forget(childId: id)
            return
        }
        do {
            try store?.save(next)
        } catch {
            log.error("profiles not saved after removing one: \(String(describing: error), privacy: .public)")
        }
        try? attempts?.removeChild(id)
        words?.delete(childId: id)
        // SK-185: its usage held in memory too (`sync.forget` below drops its saved days).
        usage.drop(childId: id)
        knownWordsCache[id] = nil
        wordsVersion += 1
        await sync?.forget(childId: id)
        profiles = next
        if wasActive {
            resetScreens()
            speech.stop()
            applyVoiceSplit()
            if let profile { sync?.select(ProfilePayload(profile)) }
            needsProfilePick = next.count >= 2
            pickerCanClose = false
        } else if next.count < 2 {
            needsProfilePick = false
        }
        progressVersion += 1
        log.notice("a profile left the device")
    }

    /// H7: profiles on the device the server no longer lists as active: hidden there, or linked
    /// before and now gone. Their waiting attempts are sent first.
    func dropProfilesGoneFromServer(_ list: ProfileList) async {
        guard let sync else { return }
        let active = Set(list.profiles.map(\.id))
        let hidden = Set(list.archived.map(\.id))
        let gone = profiles.profiles.map(\.id).filter { !active.contains($0) && (hidden.contains($0) || sync.isLinked($0)) }
        guard !gone.isEmpty else { return }
        _ = await sync.sendEverything()
        for id in gone { await removeChildLocally(id) }
    }
}

/// SK-183 (decision 32): the account whose session was refused on this device while its files
/// stayed (profiles, lesson history, sync queue, known words). `userId` is the account's
/// (`nil` when the device never knew it: any sign-in then starts clean).
struct SignedOutAccount: Codable, Equatable {
    var userId: String?
    var signedOutAt: Date

    enum CodingKeys: String, CodingKey {
        case userId = "user_id"
        case signedOutAt = "signed_out_at"
    }
}

/// `signed-out-account.json`. The user id is not secret but is never logged.
struct SignedOutAccountStore {
    static let fileName = "signed-out-account.json"
    let directory: URL

    private var url: URL { directory.appendingPathComponent(Self.fileName) }

    func load() -> SignedOutAccount? {
        guard let data = try? Data(contentsOf: url) else { return nil }
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return try? decoder.decode(SignedOutAccount.self, from: data)
    }

    func save(_ value: SignedOutAccount) throws {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        try encoder.encode(value).write(to: url, options: .atomic)
    }

    func delete() {
        try? FileManager.default.removeItem(at: url)
    }
}
