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
            if response.success, let server = response.data {
                link(profile.id, to: server.id)
                return .created(server)
            }
            if response.errorCode == "profile_limit" { return .limitReached }
            return .refused(response.errorCode ?? "failed")
        } catch let error as SyncError {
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
            guard response.success, let data = response.data else { return false }
            keepHome(data, for: childId)
            return true
        } catch {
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

    /// Sends everything waiting now, backoff or not (sign-out, A13/A14). Returns how many attempts
    /// still wait.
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

    func waitUntilIdle() async {
        while isRunning { try? await Task.sleep(for: .milliseconds(50)) }
    }

    static func key(_ id: UUID) -> String { id.uuidString.lowercased() }
}
