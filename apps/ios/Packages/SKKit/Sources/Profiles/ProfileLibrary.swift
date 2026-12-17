import Foundation

/// The child profiles of the device and the one in use (SK-182, B2). A guest has at most one; a
/// parent account as many as the server's `limit` (`list_child_profiles`). Pure value: the store
/// loads it, the app changes it, the store saves it.
///
/// Order is the order the profiles were added (the server lists them by `created_at`, `id`).
public struct ProfileLibrary: Codable, Hashable, Sendable {
    /// Format of `profiles.json`; a newer number than the app knows still decodes (extra keys are
    /// ignored), so a downgrade keeps the profiles.
    public static let currentVersion = 1

    public private(set) var profiles: [ChildProfile]
    /// The profile being played; always one of `profiles` when there is any.
    public private(set) var activeId: UUID?

    public init(profiles: [ChildProfile] = [], activeId: UUID? = nil) {
        self.profiles = []
        self.activeId = nil
        for profile in profiles { add(profile, makeActive: false) }
        if let activeId, self.profiles.contains(where: { $0.id == activeId }) {
            self.activeId = activeId
        } else {
            self.activeId = self.profiles.first?.id
        }
    }

    public var isEmpty: Bool { profiles.isEmpty }
    public var count: Int { profiles.count }

    /// The profile in use, `nil` when the device has none.
    public var active: ChildProfile? {
        guard let activeId else { return nil }
        return profiles.first { $0.id == activeId }
    }

    public func profile(id: UUID) -> ChildProfile? {
        profiles.first { $0.id == id }
    }

    /// Adds `profile` at the end, or replaces the one with the same id in place. The first profile
    /// always becomes the one in use.
    public mutating func add(_ profile: ChildProfile, makeActive: Bool) {
        if let index = profiles.firstIndex(where: { $0.id == profile.id }) {
            profiles[index] = profile
        } else {
            profiles.append(profile)
        }
        if makeActive || activeId == nil { activeId = profile.id }
    }

    /// Changes a profile already here (Cài đặt: language). Returns `false` when it is not here.
    @discardableResult
    public mutating func update(_ profile: ChildProfile) -> Bool {
        guard let index = profiles.firstIndex(where: { $0.id == profile.id }) else { return false }
        profiles[index] = profile
        return true
    }

    /// Makes `id` the profile in use. Returns `false` when there is no such profile.
    @discardableResult
    public mutating func setActive(_ id: UUID) -> Bool {
        guard profiles.contains(where: { $0.id == id }) else { return false }
        activeId = id
        return true
    }

    /// Takes `id` off the device (SK-183: a profile hidden, deleted or merged away). The one in use
    /// gone → the first one left is. Returns `false` when it is not here.
    @discardableResult
    public mutating func remove(_ id: UUID) -> Bool {
        guard let index = profiles.firstIndex(where: { $0.id == id }) else { return false }
        profiles.remove(at: index)
        if activeId == id { activeId = profiles.first?.id }
        return true
    }

    enum CodingKeys: String, CodingKey {
        case version, profiles
        case activeId = "active_id"
    }

    /// SK-183 (K1, tester SK-182): `profiles` must be there and be a list. A file without it (or
    /// with something else in its place) throws like a broken file, so the app keeps it as
    /// `.corrupt-<time>` instead of taking it for a device with no profile; `[]` is a valid empty
    /// library.
    public init(from decoder: any Decoder) throws {
        let c = try decoder.container(keyedBy: CodingKeys.self)
        let profiles = try c.decode([ChildProfile].self, forKey: .profiles)
        let active = try c.decodeIfPresent(String.self, forKey: .activeId).flatMap(UUID.init(uuidString:))
        self.init(profiles: profiles, activeId: active)
    }

    public func encode(to encoder: any Encoder) throws {
        var c = encoder.container(keyedBy: CodingKeys.self)
        try c.encode(Self.currentVersion, forKey: .version)
        try c.encode(profiles, forKey: .profiles)
        try c.encodeIfPresent(activeId?.uuidString.lowercased(), forKey: .activeId)
    }
}

/// `profiles.json` in Application Support (SK-182), in place of the one-profile `child_profile.json`
/// of SK-011.
///
/// Upgrade from a build before SK-182: when `profiles.json` is missing and `child_profile.json` is
/// there, its profile becomes the only one and the one in use; `profiles.json` is written, and only
/// then the old file is removed. The child id is kept, so the lesson history, the queue and the
/// server link (all keyed by child id) stay its own. An old file that does not decode is left
/// where it is (`load` throws; the app quarantines it as before).
public struct ProfileLibraryStore: Sendable {
    public static let fileName = "profiles.json"

    public let directory: URL

    public init(directory: URL) {
        self.directory = directory
    }

    /// The store in the app's Application Support directory (created when missing).
    public static func applicationSupport() throws -> ProfileLibraryStore {
        let directory = try FileManager.default.url(
            for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true
        )
        return ProfileLibraryStore(directory: directory)
    }

    public var fileURL: URL { directory.appendingPathComponent(Self.fileName, isDirectory: false) }
    /// The file of builds before SK-182.
    public var legacy: ProfileStore { ProfileStore(directory: directory) }

    /// The saved profiles; empty when none were saved. Throws when the file (or the old file being
    /// upgraded) does not decode.
    public func load() throws -> ProfileLibrary {
        if FileManager.default.fileExists(atPath: fileURL.path) {
            let library = try JSONDecoder().decode(ProfileLibrary.self, from: Data(contentsOf: fileURL))
            // A crash between writing the new file and removing the old one: finish the upgrade.
            if FileManager.default.fileExists(atPath: legacy.fileURL.path) { try? legacy.delete() }
            return library
        }
        guard let old = try legacy.load() else { return ProfileLibrary() }
        let library = ProfileLibrary(profiles: [old], activeId: old.id)
        try save(library)
        try? legacy.delete()
        return library
    }

    public func save(_ library: ProfileLibrary) throws {
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        try Self.encode(library).write(to: fileURL, options: [.atomic])
    }

    /// The file that failed to decode is renamed `<name>.corrupt-<time>` (SK-022): `profiles.json`
    /// when it is there, else the old `child_profile.json`. Returns the kept copy.
    @discardableResult
    public func quarantineCorruptFile(now: Date = Date()) throws -> URL? {
        if FileManager.default.fileExists(atPath: fileURL.path) {
            return try CorruptFile.quarantine(fileURL, now: now)
        }
        return try legacy.quarantineCorruptFile(now: now)
    }

    /// Removes the saved profiles (sign-out, `-SKResetProfile`), old file included.
    public func delete() throws {
        if FileManager.default.fileExists(atPath: fileURL.path) {
            try FileManager.default.removeItem(at: fileURL)
        }
        try legacy.delete()
    }

    public static func encode(_ library: ProfileLibrary) throws -> Data {
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys, .withoutEscapingSlashes]
        return try encoder.encode(library)
    }
}
