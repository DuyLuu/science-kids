import Foundation
import os

/// `topics/<topic_id>/<version>/files.json` (SK-123, contract "bản cuối"): every file a topic's
/// version needs, `pack.json` and its assets, with their sha256 and size. Immutable per version.
public struct TopicFiles: Codable, Sendable, Equatable {
    public struct File: Codable, Sendable, Equatable {
        /// From the pack root: `assets/<sha256>.<ext>` or the topic's `pack.json`.
        public let path: String
        public let sha256: String
        public let bytes: Int

        public init(path: String, sha256: String, bytes: Int) {
            self.path = path
            self.sha256 = sha256
            self.bytes = bytes
        }
    }

    public let topicId: UUID
    public let version: String
    public let files: [File]

    public init(topicId: UUID, version: String, files: [File]) {
        self.topicId = topicId
        self.version = version
        self.files = files
    }

    enum CodingKeys: String, CodingKey {
        case version, files
        case topicId = "topic_id"
    }

    /// Sum of `bytes` (the manifest's `download_bytes`).
    public var totalBytes: Int64 {
        files.reduce(0) { $0 + Int64($1.bytes) }
    }
}

/// A topic version the store holds in full: written last by a download (`installed.json`), so
/// its presence is the commit of that download. The fields are what `ContentPack` needs to open
/// that version's `pack.json` when the manifest has moved on to a newer one.
public struct InstalledTopic: Codable, Sendable, Equatable {
    public let topicId: UUID
    public let version: String
    /// Path of `pack.json` from the pack root, its sha256 and size (the line of `files.json`).
    public let path: String
    public let sha256: String
    public let size: Int
    public let installedAt: Date

    public init(topicId: UUID, version: String, path: String, sha256: String, size: Int, installedAt: Date) {
        self.topicId = topicId
        self.version = version
        self.path = path
        self.sha256 = sha256
        self.size = size
        self.installedAt = installedAt
    }

    enum CodingKeys: String, CodingKey {
        case version, path, sha256, size
        case topicId = "topic_id"
        case installedAt = "installed_at"
    }
}

/// The downloaded content on the device (SK-124), laid out like a pack (B4.3) so `ContentPack`
/// reads it through `StorePackSource`:
///
/// ```
/// <root>/assets/<sha256>.<ext>                         one copy per asset, shared by topics
/// <root>/topics/<id>/<version>/pack.json, files.json
/// <root>/topics/<id>/<version>/installed.json          written last: the version is complete
/// <root>/staging/<id>/<version>/…                      a download under way (checked files only)
/// <root>/catalog/v1/manifest.json, manifest-meta.json  the last manifest from the server
/// ```
///
/// The root is `Application Support/content-store`, excluded from iCloud / iTunes backup (the
/// files can be downloaded again).
public struct ContentStore: Sendable {
    public let root: URL

    public init(root: URL) {
        self.root = root
    }

    /// Name of the folder in Application Support.
    public static let folderName = "content-store"
    static let markerName = "installed.json"
    static let filesName = "files.json"
    static let metaName = "manifest-meta.json"

    /// The store of the app: `Application Support/content-store`, made if missing, excluded from
    /// backup.
    public static func applicationSupport(fileManager: FileManager = .default) throws -> ContentStore {
        let support = try fileManager.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true)
        let store = ContentStore(root: support.appendingPathComponent(folderName, isDirectory: true))
        try store.prepare()
        return store
    }

    /// Makes the root and marks it excluded from backup (again each launch: a restore or a copy
    /// may drop the flag).
    public func prepare() throws {
        try FileManager.default.createDirectory(at: root, withIntermediateDirectories: true)
        var url = root
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try url.setResourceValues(values)
    }

    // MARK: Paths

    func url(_ path: String) -> URL {
        root.appendingPathComponent(path, isDirectory: false)
    }

    func topicFolder(_ topicID: UUID, _ version: String) -> URL {
        root.appendingPathComponent("topics/\(topicID.uuidString.lowercased())/\(version)", isDirectory: true)
    }

    func stagingFolder(_ topicID: UUID, _ version: String) -> URL {
        root.appendingPathComponent("staging/\(topicID.uuidString.lowercased())/\(version)", isDirectory: true)
    }

    // MARK: Installed versions

    /// The complete record of `version` of a topic, `nil` while it is not installed in full.
    public func installed(_ topicID: UUID, version: String) -> InstalledTopic? {
        let marker = topicFolder(topicID, version).appendingPathComponent(Self.markerName)
        guard let data = try? Data(contentsOf: marker) else { return nil }
        return try? Self.decoder.decode(InstalledTopic.self, from: data)
    }

    /// Every complete version of a topic in the store, newest install first.
    public func installedVersions(of topicID: UUID) -> [InstalledTopic] {
        let folder = root.appendingPathComponent("topics/\(topicID.uuidString.lowercased())", isDirectory: true)
        let versions = (try? FileManager.default.contentsOfDirectory(atPath: folder.path)) ?? []
        return versions.compactMap { installed(topicID, version: $0) }.sorted { $0.installedAt > $1.installedAt }
    }

    /// Whether the store holds `path` with `bytes` bytes (assets are named by their sha256 and
    /// checked when written, so the size is the cheap check here; `ContentPack` checks the sha256
    /// again on every read).
    public func hasFile(_ path: String, bytes: Int) -> Bool {
        Self.size(of: url(path)) == bytes
    }

    /// Removes the versions of a topic not in `keeping` (and their staging folders).
    public func removeVersions(of topicID: UUID, keeping: Set<String>) {
        for kind in ["topics", "staging"] {
            let folder = root.appendingPathComponent("\(kind)/\(topicID.uuidString.lowercased())", isDirectory: true)
            for version in (try? FileManager.default.contentsOfDirectory(atPath: folder.path)) ?? [] where !keeping.contains(version) {
                try? FileManager.default.removeItem(at: folder.appendingPathComponent(version, isDirectory: true))
            }
        }
    }

    /// Takes a version back out of "installed" (its files stay for a later download to reuse):
    /// a file it needs went missing (an app update dropped an asset of the bundle it shared).
    public func uninstall(_ topicID: UUID, version: String) {
        try? FileManager.default.removeItem(at: topicFolder(topicID, version).appendingPathComponent(Self.markerName))
    }

    /// Deletes everything (debug `-SKResetDownloads`, tests).
    public func removeAll() throws {
        if FileManager.default.fileExists(atPath: root.path) {
            try FileManager.default.removeItem(at: root)
        }
        try prepare()
    }

    // MARK: The server's manifest

    /// What the last download of the manifest gave back, for a conditional request next time.
    public struct ManifestMeta: Codable, Sendable, Equatable {
        public var etag: String?
        public var lastModified: String?
        public var contentVersion: String

        enum CodingKeys: String, CodingKey {
            case etag
            case lastModified = "last_modified"
            case contentVersion = "content_version"
        }
    }

    /// The manifest downloaded last, with its meta; `nil` when none was saved.
    public func savedManifest() -> (data: Data, meta: ManifestMeta)? {
        guard let data = try? Data(contentsOf: url(PackManifest.path)),
              let metaData = try? Data(contentsOf: url("catalog/v1/\(Self.metaName)")),
              let meta = try? JSONDecoder().decode(ManifestMeta.self, from: metaData)
        else { return nil }
        return (data, meta)
    }

    /// Saves a manifest from the server, then its meta (each written atomically).
    public func saveManifest(_ data: Data, meta: ManifestMeta) throws {
        let file = url(PackManifest.path)
        try FileManager.default.createDirectory(at: file.deletingLastPathComponent(), withIntermediateDirectories: true)
        try data.write(to: file, options: .atomic)
        try JSONEncoder().encode(meta).write(to: url("catalog/v1/\(Self.metaName)"), options: .atomic)
    }

    // MARK: Helpers

    /// Size of a regular file; `nil` when there is none. `URLResourceValues.fileSize`, not
    /// `attributesOfItem` (a file-timestamp API of the privacy manifest).
    static func size(of url: URL) -> Int? {
        let values = try? url.resourceValues(forKeys: [.fileSizeKey, .isRegularFileKey])
        guard values?.isRegularFile == true else { return nil }
        return values?.fileSize
    }

    static let encoder: JSONEncoder = {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        encoder.outputFormatting = [.sortedKeys]
        return encoder
    }()

    static let decoder: JSONDecoder = {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return decoder
    }()
}

/// The store laid over the pack in the app bundle (SK-124): a path is read from the store when it
/// has it, else from the bundle. A topic's `pack.json` in the store counts only once its version
/// is installed in full (`installed.json`), so a download cut half way never shows.
public struct StorePackSource: PackSource {
    public let store: ContentStore
    /// The bundle's `pack/`; `nil` when the build has none.
    public let bundle: DirectoryPackSource?

    public init(store: ContentStore, bundleRoot: URL?) {
        self.store = store
        self.bundle = bundleRoot.map(DirectoryPackSource.init(root:))
    }

    public func fileURL(for path: String) async throws -> URL {
        try DirectoryPackSource.checked(path)
        let url = store.url(path)
        if FileManager.default.fileExists(atPath: url.path), isCommitted(path, url: url) {
            return url
        }
        if let bundle {
            return try await bundle.fileURL(for: path)
        }
        throw ContentPackError.missingFile(path: path)
    }

    /// `topics/<id>/<version>/…` needs that folder's marker; other paths (assets, the manifest)
    /// are written only after their checks.
    private func isCommitted(_ path: String, url: URL) -> Bool {
        guard path.hasPrefix("topics/") else { return true }
        let marker = url.deletingLastPathComponent().appendingPathComponent(ContentStore.markerName)
        return FileManager.default.fileExists(atPath: marker.path)
    }
}
