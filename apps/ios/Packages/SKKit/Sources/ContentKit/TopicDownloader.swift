import ContentModel
import Foundation
import os

/// Why a topic download stopped (SK-124). Each case is what the card and the notice show.
public enum TopicDownloadError: Error, Equatable, Sendable, CustomStringConvertible {
    /// No network, the server cannot be reached, the connection dropped.
    case offline
    /// The device has not enough free space; `neededBytes` is what the rest of the download
    /// needs (the parent notice says it in MB).
    case notEnoughSpace(neededBytes: Int64)
    /// A file's bytes are not the ones `files.json` (or the manifest) lists: it was deleted.
    case verifyFailed(path: String)
    /// The server answered something else than 200.
    case server(status: Int, path: String)
    /// `files.json` does not decode or does not match its topic; a path that leaves the pack.
    case badFileList(reason: String)
    /// The manifest gives no file list for this topic.
    case notDownloadable
    case cancelled
    /// The store could not be written (other than a full disk).
    case storeFailed(reason: String)

    public var description: String {
        switch self {
        case .offline: "offline or server unreachable"
        case .notEnoughSpace(let needed): "not enough space: \(needed) bytes needed"
        case .verifyFailed(let path): "\(path): sha256 or size does not match, deleted"
        case .server(let status, let path): "\(path): HTTP \(status)"
        case .badFileList(let reason): "files.json: \(reason)"
        case .notDownloadable: "no files_path in the manifest"
        case .cancelled: "cancelled"
        case .storeFailed(let reason): "store: \(reason)"
        }
    }
}

/// How far a download is: bytes of the topic's files on the device and checked, of all of them.
public struct TopicDownloadProgress: Sendable, Equatable {
    public let doneBytes: Int64
    public let totalBytes: Int64

    public init(doneBytes: Int64, totalBytes: Int64) {
        self.doneBytes = doneBytes
        self.totalBytes = totalBytes
    }

    /// 0…100, rounded down (100 only when every file is there).
    public var percent: Int {
        guard totalBytes > 0 else { return 0 }
        return Int(min(max(Double(doneBytes) / Double(totalBytes), 0), 1) * 100)
    }
}

/// Downloads one topic version into the store (SK-124, contract of SK-123):
///
/// 1. `GET <base>/<files_path>`, checked against `files_sha256`, decoded, checked against the
///    topic (id, version, its `pack.json` line); kept in the staging folder.
/// 2. Every line already on the device is skipped: in the store or in the app's bundle with that
///    size (assets are named by their sha256), or in the staging folder (a file is written there
///    only after its checks: what a cut download leaves behind is reused, file by file).
/// 3. Free space (`volumeAvailableCapacityForImportantUsage`) against what is missing.
/// 4. The missing files, a few at a time: `GET <base>/<path>`, size and sha256 checked, written
///    into the staging folder. A file that does not match is deleted and the download stops.
/// 5. All there: assets move into the shared `assets/`, `pack.json` and `files.json` into the
///    version's folder, then `installed.json` is written last: the commit. Until then
///    `StorePackSource` does not show the topic.
///
/// Privacy: only `GET` of static paths under the base URL; no query, no extra header, no cookie,
/// no cache on disk (ephemeral session); nothing about the child or the device is sent.
public actor TopicDownloader {
    public nonisolated let baseURL: URL
    public nonisolated let store: ContentStore
    let bundleRoot: URL?
    let session: URLSession
    let maxConcurrent: Int
    let availableCapacity: @Sendable () -> Int64?
    let log: Logger
    /// Paths fetched from the server, in order (tests and the debug log: what a resumed download
    /// really fetched).
    public private(set) var fetchedPaths: [String] = []

    /// Room kept free beyond the files themselves.
    static let spaceMargin: Int64 = 5 * 1_048_576

    public init(
        baseURL: URL, store: ContentStore, bundleRoot: URL?, session: URLSession = TopicDownloader.makeSession(),
        maxConcurrent: Int = 4,
        availableCapacity: @escaping @Sendable () -> Int64? = TopicDownloader.importantCapacity,
        log: Logger = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "download")
    ) {
        self.baseURL = baseURL
        self.store = store
        self.bundleRoot = bundleRoot
        self.session = session
        self.maxConcurrent = max(1, maxConcurrent)
        self.availableCapacity = availableCapacity
        self.log = log
    }

    /// An ephemeral session: no cookies, no URL cache, no credential store. Tests pass a
    /// configuration with their `URLProtocol`.
    public static func makeSession(configuration: URLSessionConfiguration = .ephemeral) -> URLSession {
        configuration.httpCookieStorage = nil
        configuration.httpShouldSetCookies = false
        configuration.urlCache = nil
        configuration.urlCredentialStorage = nil
        configuration.requestCachePolicy = .reloadIgnoringLocalCacheData
        configuration.timeoutIntervalForRequest = 30
        configuration.httpMaximumConnectionsPerHost = 4
        configuration.waitsForConnectivity = false
        return URLSession(configuration: configuration)
    }

    /// Free space for files the user asked for, on the volume of the home folder.
    public static let importantCapacity: @Sendable () -> Int64? = {
        let home = URL(fileURLWithPath: NSHomeDirectory(), isDirectory: true)
        return (try? home.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey]))?.volumeAvailableCapacityForImportantUsage
    }

    /// Downloads `entry`'s version (the manifest's entry of a topic) and installs it; returns at
    /// once when it is already installed. `progress` is called on each checked file, never
    /// going back.
    @discardableResult
    public func download(
        _ entry: PackManifest.TopicEntry,
        progress: @escaping @Sendable (TopicDownloadProgress) -> Void = { _ in }
    ) async throws(TopicDownloadError) -> InstalledTopic {
        if let installed = store.installed(entry.id, version: entry.version) { return installed }
        guard let filesPath = entry.filesPath, let filesSHA = entry.filesSHA256 else { throw .notDownloadable }
        let staging = store.stagingFolder(entry.id, entry.version)
        do {
            try FileManager.default.createDirectory(at: staging, withIntermediateDirectories: true)
        } catch {
            throw Self.writeError(error, needed: Int64(entry.downloadBytes ?? 0))
        }

        // 1. The file list.
        let filesData = try await fileList(path: filesPath, sha256: filesSHA.lowercased(), staging: staging)
        let files: TopicFiles
        do {
            files = try JSONDecoder().decode(TopicFiles.self, from: filesData)
        } catch {
            throw .badFileList(reason: ContentDecodingError.describe(error))
        }
        try check(files, entry: entry)

        // 2. What is on the device already.
        var done: Int64 = 0
        var missing: [TopicFiles.File] = []
        for file in files.files {
            if isPresent(file, staging: staging) {
                done += Int64(file.bytes)
            } else {
                missing.append(file)
            }
        }
        let total = files.totalBytes
        progress(TopicDownloadProgress(doneBytes: done, totalBytes: total))
        log.notice("download \(entry.slug, privacy: .public) \(entry.version, privacy: .public): \(files.files.count - missing.count) of \(files.files.count) file(s) on the device, \(missing.count) to fetch")

        // 3. Room for the rest.
        let needed = missing.reduce(Int64(0)) { $0 + Int64($1.bytes) }
        if needed > 0, let free = availableCapacity(), free < needed + Self.spaceMargin {
            throw .notEnoughSpace(neededBytes: needed + Self.spaceMargin)
        }

        // 4. The missing files.
        var remaining = needed
        do {
            try await withThrowingTaskGroup(of: TopicFiles.File.self) { group in
                var queue = missing[...]
                for _ in 0..<min(maxConcurrent, queue.count) {
                    let file = queue.removeFirst()
                    group.addTask { try await self.fetch(file, staging: staging) }
                }
                while let file = try await group.next() {
                    done += Int64(file.bytes)
                    remaining -= Int64(file.bytes)
                    progress(TopicDownloadProgress(doneBytes: done, totalBytes: total))
                    if let next = queue.popFirst() {
                        group.addTask { try await self.fetch(next, staging: staging) }
                    }
                }
            }
        } catch let error as TopicDownloadError {
            if case .notEnoughSpace = error { throw .notEnoughSpace(neededBytes: remaining + Self.spaceMargin) }
            throw error
        } catch {
            throw Self.networkError(error)
        }

        // 5. Commit.
        return try commit(files, entry: entry, filesData: filesData, staging: staging)
    }

    // MARK: Steps

    private func fileList(path: String, sha256: String, staging: URL) async throws(TopicDownloadError) -> Data {
        let kept = staging.appendingPathComponent(ContentStore.filesName)
        if let data = try? Data(contentsOf: kept), ContentPack.sha256Hex(data) == sha256 {
            return data
        }
        let data = try await get(path)
        guard ContentPack.sha256Hex(data) == sha256 else {
            log.error("download refused: \(path, privacy: .public) sha256 does not match files_sha256")
            throw .verifyFailed(path: path)
        }
        do {
            try data.write(to: kept, options: .atomic)
        } catch {
            throw Self.writeError(error, needed: Int64(data.count))
        }
        return data
    }

    private func check(_ files: TopicFiles, entry: PackManifest.TopicEntry) throws(TopicDownloadError) {
        guard files.topicId == entry.id, files.version == entry.version else {
            throw .badFileList(reason: "topic \(files.topicId.uuidString.lowercased()) \(files.version), the manifest says \(entry.id.uuidString.lowercased()) \(entry.version)")
        }
        guard files.files.contains(where: { $0.path == entry.path && $0.sha256.lowercased() == entry.sha256.lowercased() && $0.bytes == entry.size }) else {
            throw .badFileList(reason: "no line for \(entry.path) matching the manifest")
        }
        for file in files.files {
            do {
                try DirectoryPackSource.checked(file.path)
            } catch {
                throw .badFileList(reason: "\(file.path): not a path inside the pack")
            }
            if file.path == entry.path { continue }
            // Assets only, named by their sha256: one copy serves every topic.
            let name = (file.path as NSString).lastPathComponent
            guard file.path.hasPrefix("assets/"), file.path.split(separator: "/").count == 2,
                  (name as NSString).deletingPathExtension.lowercased() == file.sha256.lowercased()
            else {
                throw .badFileList(reason: "\(file.path): not an asset named by its sha256")
            }
        }
    }

    private func isPresent(_ file: TopicFiles.File, staging: URL) -> Bool {
        if ContentStore.size(of: staging.appendingPathComponent(file.path)) == file.bytes { return true }
        guard file.path.hasPrefix("assets/") else { return false }
        if store.hasFile(file.path, bytes: file.bytes) { return true }
        if let bundleRoot, ContentStore.size(of: bundleRoot.appendingPathComponent(file.path)) == file.bytes { return true }
        return false
    }

    /// One file: fetched, checked, written into the staging folder.
    private func fetch(_ file: TopicFiles.File, staging: URL) async throws -> TopicFiles.File {
        try Task.checkCancellation()
        let data = try await get(file.path)
        let actual = ContentPack.sha256Hex(data)
        guard data.count == file.bytes, actual == file.sha256.lowercased() else {
            log.error("download refused: \(file.path, privacy: .public) size \(data.count) sha256 \(actual.prefix(12), privacy: .public)…, files.json says \(file.bytes) \(file.sha256.prefix(12), privacy: .public)…")
            throw TopicDownloadError.verifyFailed(path: file.path)
        }
        let target = staging.appendingPathComponent(file.path)
        do {
            try FileManager.default.createDirectory(at: target.deletingLastPathComponent(), withIntermediateDirectories: true)
            try data.write(to: target, options: .atomic)
        } catch {
            throw Self.writeError(error, needed: Int64(file.bytes))
        }
        return file
    }

    private func get(_ path: String) async throws(TopicDownloadError) -> Data {
        var request = URLRequest(url: baseURL.appendingPathComponent(path, isDirectory: false))
        request.httpMethod = "GET"
        fetchedPaths.append(path)
        let data: Data
        let response: URLResponse
        do {
            (data, response) = try await session.data(for: request)
        } catch {
            throw Self.networkError(error)
        }
        let status = (response as? HTTPURLResponse)?.statusCode ?? 0
        guard status == 200 else { throw .server(status: status, path: path) }
        return data
    }

    private func commit(
        _ files: TopicFiles, entry: PackManifest.TopicEntry, filesData: Data, staging: URL
    ) throws(TopicDownloadError) -> InstalledTopic {
        let fm = FileManager.default
        let folder = store.topicFolder(entry.id, entry.version)
        do {
            try fm.createDirectory(at: store.url("assets"), withIntermediateDirectories: true)
            for file in files.files where file.path != entry.path {
                let staged = staging.appendingPathComponent(file.path)
                guard fm.fileExists(atPath: staged.path) else { continue }
                let target = store.url(file.path)
                if fm.fileExists(atPath: target.path) {
                    try fm.removeItem(at: staged)
                } else {
                    try fm.moveItem(at: staged, to: target)
                }
            }
            try fm.createDirectory(at: folder, withIntermediateDirectories: true)
            let pack = store.url(entry.path)
            try? fm.removeItem(at: pack)
            try fm.moveItem(at: staging.appendingPathComponent(entry.path), to: pack)
            try filesData.write(to: folder.appendingPathComponent(ContentStore.filesName), options: .atomic)
            let installed = InstalledTopic(
                topicId: entry.id, version: entry.version, path: entry.path, sha256: entry.sha256.lowercased(),
                size: entry.size, installedAt: Date()
            )
            try ContentStore.encoder.encode(installed).write(to: folder.appendingPathComponent(ContentStore.markerName), options: .atomic)
            try? fm.removeItem(at: staging)
            log.notice("download \(entry.slug, privacy: .public) \(entry.version, privacy: .public) installed")
            return installed
        } catch {
            throw Self.writeError(error, needed: files.totalBytes)
        }
    }

    // MARK: Errors

    static func networkError(_ error: any Error) -> TopicDownloadError {
        if let error = error as? TopicDownloadError { return error }
        if error is CancellationError { return .cancelled }
        if let error = error as? URLError {
            return error.code == .cancelled ? .cancelled : .offline
        }
        if let writeError = diskFull(error) { return writeError }
        return .offline
    }

    static func writeError(_ error: any Error, needed: Int64) -> TopicDownloadError {
        if diskFull(error) != nil { return .notEnoughSpace(neededBytes: needed + spaceMargin) }
        return .storeFailed(reason: error.localizedDescription)
    }

    private static func diskFull(_ error: any Error) -> TopicDownloadError? {
        let ns = error as NSError
        if ns.domain == NSCocoaErrorDomain, ns.code == NSFileWriteOutOfSpaceError { return .notEnoughSpace(neededBytes: 0) }
        if ns.domain == NSPOSIXErrorDomain, ns.code == Int(ENOSPC) { return .notEnoughSpace(neededBytes: 0) }
        if let underlying = ns.userInfo[NSUnderlyingErrorKey] as? NSError, underlying.domain == NSPOSIXErrorDomain, underlying.code == Int(ENOSPC) {
            return .notEnoughSpace(neededBytes: 0)
        }
        return nil
    }
}

/// The manifest on the server (SK-124): fetched after launch, never blocking it; saved in the
/// store for the next launch. A conditional request (`If-None-Match` / `If-Modified-Since` of the
/// last answer), so an unchanged manifest costs a 304.
public enum ManifestFetcher {
    public enum Outcome: Sendable, Equatable {
        case notModified
        /// Saved; `contentVersion` of the new manifest.
        case saved(contentVersion: String)
    }

    public static func fetch(
        baseURL: URL, store: ContentStore, session: URLSession = TopicDownloader.makeSession()
    ) async throws(TopicDownloadError) -> Outcome {
        var request = URLRequest(url: baseURL.appendingPathComponent(PackManifest.path, isDirectory: false))
        request.httpMethod = "GET"
        let saved = store.savedManifest()
        if let etag = saved?.meta.etag { request.setValue(etag, forHTTPHeaderField: "If-None-Match") }
        if let date = saved?.meta.lastModified { request.setValue(date, forHTTPHeaderField: "If-Modified-Since") }
        let data: Data
        let response: URLResponse
        do {
            (data, response) = try await session.data(for: request)
        } catch {
            throw TopicDownloader.networkError(error)
        }
        let http = response as? HTTPURLResponse
        let status = http?.statusCode ?? 0
        if status == 304 { return .notModified }
        guard status == 200 else { throw .server(status: status, path: PackManifest.path) }
        let manifest: PackManifest
        do {
            manifest = try ContentPack.decodeManifest(data)
        } catch {
            throw .badFileList(reason: "manifest: \(error.description)")
        }
        if let saved, saved.meta.contentVersion == manifest.contentVersion, saved.data == data {
            return .notModified
        }
        let meta = ContentStore.ManifestMeta(
            etag: http?.value(forHTTPHeaderField: "ETag"),
            lastModified: http?.value(forHTTPHeaderField: "Last-Modified"),
            contentVersion: manifest.contentVersion
        )
        do {
            try store.saveManifest(data, meta: meta)
        } catch {
            throw TopicDownloader.writeError(error, needed: Int64(data.count))
        }
        return .saved(contentVersion: manifest.contentVersion)
    }
}
