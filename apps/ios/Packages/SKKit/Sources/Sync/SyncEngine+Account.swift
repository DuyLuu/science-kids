import Foundation
import os
import Profiles

/// The answer to adding a profile on the server first (SK-182 B7: the second profile is saved on
/// the device only once the server took it).
public enum ProfileCreation: Hashable, Sendable {
    /// On the server (made now, or already there with this id).
    case created(ServerProfile)
    /// The account has all the profiles it may have (`profile_limit`).
    case limitReached
    /// The call did not get through.
    case offline
    /// No server in this build.
    case notConfigured
    /// The server said no for another reason (`error_code`).
    case refused(String)
    /// SK-183: the account is gone (`account_not_found`, or its session refused); `accountLoss`
    /// is set.
    case accountGone
}

/// SK-183 (B4): why the device's account is gone.
public enum AccountLoss: Hashable, Sendable {
    /// `account_not_found`: the session's user no longer exists (deleted on another device).
    case accountNotFound
    /// The server refused to refresh an account's session (`SyncError.sessionEnded`, Q3): deleted
    /// after its access token ran out, or every session ended. Not told apart by the server.
    case sessionEnded
}

extension SyncEngine {
    /// `create_child_profile` now, for a profile not yet on the device. On success the profile is
    /// linked (its attempts go at once); nothing is saved on the device here.
    public func createProfileNow(_ profile: ProfilePayload) async -> ProfileCreation {
        guard let transport else { return .notConfigured }
        await waitUntilIdle()
        do {
            let user = try await transport.signIn()
            noteUser(user)
            let response = try await transport.createChildProfile(profile)
            if lostAccount(response.errorCode) { return .accountGone }
            if response.success, let server = response.data {
                link(profile.id, to: server.id)
                return .created(server)
            }
            if response.errorCode == "profile_limit" { return .limitReached }
            return .refused(response.errorCode ?? "failed")
        } catch let error as SyncError {
            if lostAccount(error) { return .accountGone }
            if case .notConfigured = error { return .notConfigured }
            if case .offline = error { return .offline }
            log.error("create_child_profile (add): \(String(describing: error), privacy: .public)")
            return .offline
        } catch {
            return .offline
        }
    }

    /// The account's profiles read from the server after a sign-in (`list_child_profiles`): each is
    /// linked under its own id, for `userId`. A different user than the one before clears what the
    /// device knew of the server (links, acknowledged attempts).
    public func adopt(_ profiles: [ServerProfile], userId: String) {
        noteUser(userId)
        for profile in profiles { link(profile.id, to: profile.id) }
    }

    /// Reads `get_home` of a device profile already linked and keeps it (A7: each profile's
    /// progress on a second device). `false` when it is not linked or the call failed.
    @discardableResult
    public func fetchHome(childId: UUID) async -> Bool {
        guard let transport, let serverId = state.profiles[Self.key(childId)]?.serverId else { return false }
        do {
            let response = try await transport.getHome(childId: serverId)
            if lostAccount(response.errorCode) { return false }
            guard response.success, let data = response.data else { return false }
            keepHome(data, for: childId)
            return true
        } catch {
            if lostAccount(error) { return false }
            log.error("get_home (restore): \(String(describing: error), privacy: .public)")
            return false
        }
    }

    /// The last `get_home` kept for a device profile.
    public func cachedHome(childId: UUID) -> HomeData? {
        state.homes[Self.key(childId)]?.data
    }

    /// Attempts of `childId` still waiting (all of them when `nil`).
    public func queuedCount(childId: UUID?) -> Int {
        guard let childId else { return queue.items.count }
        return queue.items.filter { $0.payload.childId == childId }.count
    }

    /// Sends everything waiting now, backoff or not (sign-out, A13/A14), usage totals included
    /// (SK-185). Returns how many attempts still wait.
    @discardableResult
    public func sendEverything() async -> Int {
        await sync(profile: nil, history: [], force: true)
        return queue.items.count
    }

    /// Sign-out (A13): forgets the account. The queue, the links, the kept Home data and the files
    /// go; the next sync starts with a new install id and a new guest.
    public func resetForSignOut() async {
        await waitUntilIdle()
        cancelRetry()
        store.removeAll()
        resetState()
        log.notice("sync state removed (sign-out)")
    }

    // MARK: SK-183

    /// Records the loss of the account (once) and tells the app; no retry is scheduled.
    public func noteAccountLoss(_ loss: AccountLoss) {
        guard accountLoss == nil else { return }
        accountLoss = loss
        cancelRetry()
        phase = .waiting("account gone")
        log.error("the account is gone (\(String(describing: loss), privacy: .public)); nothing is sent")
        onAccountLoss?(loss)
    }

    /// A guest's loss handled (signed out, a new guest next): syncing works again. The links of
    /// the old user go at the next sign-in (`noteUser`).
    public func clearAccountLoss() {
        accountLoss = nil
        phase = transport == nil ? .off : .idle
    }

    /// `true` (and the loss recorded) when `code` is `account_not_found`.
    func lostAccount(_ code: String?) -> Bool {
        guard code == "account_not_found" else { return false }
        noteAccountLoss(.accountNotFound)
        return true
    }

    /// `true` (and the loss recorded) when `error` is `SyncError.sessionEnded`.
    func lostAccount(_ error: any Error) -> Bool {
        guard let error = error as? SyncError, error == .sessionEnded else { return false }
        noteAccountLoss(.sessionEnded)
        return true
    }

    /// B5: nothing is sent until `release()` (a guest being merged). Waits for a sync under way.
    public func hold() async {
        holdNow()
        await waitUntilIdle()
    }

    /// `hold()` without waiting (launch: nothing runs yet).
    public func holdNow() {
        isHeld = true
        cancelRetry()
    }

    public func release() {
        isHeld = false
    }

    /// Whether the device profile `childId` is linked to a profile on the server (made there, or
    /// read from `list_child_profiles`). A profile only on the device is not.
    public func isLinked(_ childId: UUID) -> Bool {
        state.profiles[Self.key(childId)]?.serverId != nil
    }

    /// A profile left the device (hidden, deleted or merged away, B5/B6): its waiting attempts,
    /// its link, its kept Home and what was acknowledged or refused of it go. The app sends the
    /// queue first when the attempts should reach the server.
    public func forget(childId: UUID) async {
        await waitUntilIdle()
        let key = Self.key(childId)
        let dropped = queue.items.filter { $0.payload.childId == childId }.map(\.payload.id)
        if !dropped.isEmpty {
            queue.remove(Set(dropped))
            store.save(queue)
            queuedCount = queue.items.count
        }
        state.profiles[key] = nil
        state.homes[key] = nil
        store.save(state)
        // SK-185: its usage totals go too (B2: `into`, `discard`, hidden, deleted).
        if usage.children[key] != nil {
            usage.remove(childId: childId)
            store.save(usage)
        }
        forgetCurrentChild(ifIs: childId)
        log.notice("profile left the device; \(dropped.count) waiting attempt(s) dropped")
    }

    func waitUntilIdle() async {
        while isRunning { try? await Task.sleep(for: .milliseconds(50)) }
    }

    static func key(_ id: UUID) -> String { id.uuidString.lowercased() }
}
