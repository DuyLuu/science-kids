import ContentModel
import Foundation
import os
import Testing
@testable import ContentKit

/// SK-124: `TopicDownloader`, `ContentStore`, `StorePackSource`, `ContentCatalog` against a fake
/// server (`MockServer` behind a `URLProtocol`), on a made pack (`TestPack.made`) published the
/// way `content-cli publish --out-dir` lays it out (SK-123: `files.json` per topic version).
///
/// Ticket criteria: a file whose sha256 is wrong is refused; a download cut half way never shows
/// the topic; a resumed download fetches only what is missing; an update that fails leaves the
/// old version working.
@Suite struct TopicDownloaderTests {
    // MARK: A good download

    @Test func downloadInstallsAndOpensTopic() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        // Before: the topic is not on the device.
        var pack = try await fixture.openPack()
        #expect(pack.library.topics.isEmpty)
        #expect(pack.notOnDevice.map(\.id) == [fixture.entry.id])

        let progress = ProgressLog()
        let installed = try await fixture.downloader().download(fixture.entry) { progress.add($0) }
        #expect(installed.version == fixture.entry.version)
        #expect(fixture.store.installed(fixture.entry.id, version: fixture.entry.version) != nil)
        // Never goes back, ends at every byte.
        let percents = progress.values.map(\.percent)
        #expect(percents == percents.sorted())
        #expect(progress.values.last?.doneBytes == progress.values.last?.totalBytes)

        pack = try await fixture.openPack()
        #expect(pack.library.topics.map(\.id) == [fixture.entry.id])
        #expect(pack.notOnDevice.isEmpty)
        // Its assets read and pass their checks from the store.
        for file in fixture.files.files where file.path.hasPrefix("assets/") {
            let hash = (file.path as NSString).lastPathComponent.components(separatedBy: ".")[0]
            _ = try await pack.assetData(for: hash)
        }
        // Nothing left in staging; the store is excluded from backup.
        #expect(!FileManager.default.fileExists(atPath: fixture.store.stagingFolder(fixture.entry.id, fixture.entry.version).path))
        let values = try fixture.store.root.resourceValues(forKeys: [.isExcludedFromBackupKey])
        #expect(values.isExcludedFromBackup == true)
    }

    /// `ContentPack.opening`: the app adds a topic just downloaded without reading the rest.
    @Test func openingAddsDownloadedTopic() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        let before = try await fixture.openPack()
        try await fixture.downloader().download(fixture.entry)
        let after = try await before.opening(fixture.entry, appVersion: nil)
        #expect(after.library.topics.map(\.id) == [fixture.entry.id])
        #expect(after.notOnDevice.isEmpty)
        #expect(after.topicVersion(for: fixture.entry.id) == fixture.entry.version)
    }

    // MARK: Criterion: a wrong sha256 is refused

    @Test func wrongSHA256IsRefused() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        let asset = try #require(fixture.files.files.first { $0.path.hasPrefix("assets/") })
        fixture.server.corrupt(asset.path)

        await #expect(throws: TopicDownloadError.verifyFailed(path: asset.path)) {
            try await fixture.downloader(maxConcurrent: 1).download(fixture.entry)
        }
        // Not installed, the bad file not kept, the topic not opened.
        #expect(fixture.store.installed(fixture.entry.id, version: fixture.entry.version) == nil)
        let staged = fixture.store.stagingFolder(fixture.entry.id, fixture.entry.version).appendingPathComponent(asset.path)
        #expect(!FileManager.default.fileExists(atPath: staged.path))
        #expect(!fixture.store.hasFile(asset.path, bytes: asset.bytes))
        let pack = try await fixture.openPack()
        #expect(pack.library.topics.isEmpty)
        #expect(pack.rejected.isEmpty)
    }

    @Test func wrongFileListIsRefused() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        let filesPath = try #require(fixture.entry.filesPath)
        fixture.server.corrupt(filesPath)
        await #expect(throws: TopicDownloadError.verifyFailed(path: filesPath)) {
            try await fixture.downloader().download(fixture.entry)
        }
        #expect(fixture.server.requested == [filesPath])
    }

    // MARK: Criteria: half way shows nothing; resume fetches only what is missing

    @Test func cutDownloadShowsNothingThenResumes() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        let sorted = fixture.files.files.map(\.path)
        #expect(sorted.count >= 3, "the made pack has pack.json and a few clips")
        let cut = sorted[sorted.count - 1]
        fixture.server.dropConnection(at: cut)

        await #expect(throws: TopicDownloadError.offline) {
            try await fixture.downloader(maxConcurrent: 1).download(fixture.entry)
        }
        #expect(fixture.store.installed(fixture.entry.id, version: fixture.entry.version) == nil)
        var pack = try await fixture.openPack()
        #expect(pack.library.topics.isEmpty, "a cut download must not show the topic")
        let firstRun = fixture.server.served

        // The network is back: only the file that failed is fetched (files.json was kept too).
        fixture.server.heal()
        fixture.server.resetLog()
        let downloader = fixture.downloader(maxConcurrent: 1)
        try await downloader.download(fixture.entry)
        #expect(fixture.server.requested == [cut])
        #expect(Set(fixture.server.requested).isDisjoint(with: firstRun))
        #expect(await downloader.fetchedPaths == [cut])
        pack = try await fixture.openPack()
        #expect(pack.library.topics.map(\.id) == [fixture.entry.id])
    }

    /// A version written up to `pack.json` without its marker (the app stopped in the commit)
    /// does not show.
    @Test func packWithoutMarkerDoesNotShow() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        try await fixture.downloader().download(fixture.entry)
        fixture.store.uninstall(fixture.entry.id, version: fixture.entry.version)
        let pack = try await fixture.openPack()
        #expect(pack.library.topics.isEmpty)
    }

    // MARK: Files already on the device

    @Test func filesInTheBundleAreNotFetched() async throws {
        let fixture = try Fixture(bundleHasAssets: true)
        defer { fixture.remove() }
        try await fixture.downloader().download(fixture.entry)
        let filesPath = try #require(fixture.entry.filesPath)
        #expect(fixture.server.requested.sorted() == [filesPath, fixture.entry.path].sorted())
        // One copy: the bundle's assets are not copied into the store.
        for file in fixture.files.files where file.path.hasPrefix("assets/") {
            #expect(!fixture.store.hasFile(file.path, bytes: file.bytes))
        }
        let pack = try await fixture.openPack()
        #expect(pack.library.topics.map(\.id) == [fixture.entry.id])
    }

    @Test func installedTopicIsNotFetchedAgain() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        try await fixture.downloader().download(fixture.entry)
        fixture.server.resetLog()
        try await fixture.downloader().download(fixture.entry)
        #expect(fixture.server.requested.isEmpty)
    }

    // MARK: Errors

    @Test func notEnoughSpaceStopsBeforeFetching() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        let downloader = TopicDownloader(
            baseURL: fixture.server.baseURL, store: fixture.store, bundleRoot: fixture.bundleRoot,
            session: fixture.server.session, availableCapacity: { 1_000 }
        )
        do {
            try await downloader.download(fixture.entry)
            Issue.record("downloaded without room")
        } catch {
            guard case .notEnoughSpace(let needed) = error else {
                Issue.record("\(error)")
                return
            }
            #expect(needed >= fixture.files.totalBytes)
        }
        #expect(fixture.server.requested == [try #require(fixture.entry.filesPath)])
    }

    @Test func serverErrorIsReported() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        fixture.server.missing(fixture.entry.path)
        await #expect(throws: TopicDownloadError.server(status: 404, path: fixture.entry.path)) {
            try await fixture.downloader(maxConcurrent: 1).download(fixture.entry)
        }
    }

    /// Privacy (ticket): only GET of static paths under the base, no query, no added header,
    /// no cookie.
    @Test func requestsAreBareGets() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        try await fixture.downloader().download(fixture.entry)
        let requests = fixture.server.requests
        #expect(!requests.isEmpty)
        for request in requests {
            #expect(request.httpMethod == "GET")
            #expect(request.url?.query == nil)
            #expect(request.url?.path.hasPrefix("/content/") == true)
            let headers = Set((request.allHTTPHeaderFields ?? [:]).keys.map { $0.lowercased() })
            #expect(headers.isSubset(of: ["accept", "accept-encoding", "accept-language", "user-agent"]), "\(headers)")
        }
    }

    // MARK: Criterion: an update never breaks the old version

    @Test func failedUpdateKeepsOldVersion() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        try await fixture.downloader().download(fixture.entry)
        let v2 = try fixture.publishVersion2()

        // The manifest moved on to v2: v1 still opens, v2 is an update to fetch.
        var resolved = fixture.resolve(v2.manifest)
        #expect(resolved.entries[fixture.entry.id]?.version == fixture.entry.version)
        #expect(resolved.updates.map(\.version) == [v2.entry.version])
        var pack = await fixture.open(resolved)
        #expect(pack.library.topics.map(\.id) == [fixture.entry.id])
        #expect(pack.topicVersion(for: fixture.entry.id) == fixture.entry.version)

        // The update is cut: v1 is untouched and still opens.
        fixture.server.dropConnection(at: v2.newAsset)
        await #expect(throws: TopicDownloadError.offline) {
            try await fixture.downloader(maxConcurrent: 1).download(v2.entry)
        }
        #expect(fixture.store.installed(fixture.entry.id, version: fixture.entry.version) != nil)
        resolved = fixture.resolve(v2.manifest)
        pack = await fixture.open(resolved)
        #expect(pack.topicVersion(for: fixture.entry.id) == fixture.entry.version)

        // It finishes: only the changed files were fetched (its files.json was kept from the cut
        // try, the shared assets are in the store); v2 opens, unless a lesson is under way.
        fixture.server.heal()
        fixture.server.resetLog()
        try await fixture.downloader().download(v2.entry)
        #expect(Set(fixture.server.requested) == [v2.newAsset, v2.entry.path])
        resolved = fixture.resolve(v2.manifest)
        #expect(resolved.entries.isEmpty)
        #expect(resolved.updates.isEmpty)
        pack = await fixture.open(resolved)
        #expect(pack.topicVersion(for: fixture.entry.id) == v2.entry.version)

        let busy = fixture.resolve(v2.manifest, busy: [fixture.entry.id])
        #expect(busy.entries[fixture.entry.id]?.version == fixture.entry.version)

        // The old version goes once v2 is opened.
        ContentCatalog.cleanUp(store: fixture.store, manifest: v2.manifest, opened: pack.openedVersions)
        #expect(fixture.store.installedVersions(of: fixture.entry.id).map(\.version) == [v2.entry.version])
    }

    // MARK: Which manifest

    @Test func laterManifestWins() throws {
        let bundle = PackManifest(contentVersion: "a", generatedAt: "2026-12-01T00:00:00Z", topics: [], assets: [])
        let bundleData = Data("{}".utf8)
        let newer = Data(#"{"schema_version":1,"content_version":"b","generated_at":"2026-12-06T00:00:00Z","topics":[],"assets":[]}"#.utf8)
        let older = Data(#"{"schema_version":1,"content_version":"c","generated_at":"2026-11-01T00:00:00Z","topics":[],"assets":[]}"#.utf8)
        let log = Logger(subsystem: "tests", category: "content")
        #expect(ContentCatalog.currentManifest(bundle: (bundle, bundleData), saved: newer, log: log)?.manifest.contentVersion == "b")
        #expect(ContentCatalog.currentManifest(bundle: (bundle, bundleData), saved: older, log: log)?.manifest.contentVersion == "a")
        #expect(ContentCatalog.currentManifest(bundle: (bundle, bundleData), saved: Data("nope".utf8), log: log)?.manifest.contentVersion == "a")
    }

    @Test func manifestFetchIsConditional() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        fixture.server.headers[PackManifest.path] = ["ETag": "\"v1\"", "Last-Modified": "Sat, 06 Dec 2026 00:00:00 GMT"]
        let first = try await ManifestFetcher.fetch(baseURL: fixture.server.baseURL, store: fixture.store, session: fixture.server.session)
        #expect(first == .saved(contentVersion: fixture.manifest.contentVersion))
        #expect(fixture.store.savedManifest()?.meta.etag == "\"v1\"")
        fixture.server.notModifiedWhenETag = "\"v1\""
        let second = try await ManifestFetcher.fetch(baseURL: fixture.server.baseURL, store: fixture.store, session: fixture.server.session)
        #expect(second == .notModified)
        let last = try #require(fixture.server.requests.last)
        #expect(last.value(forHTTPHeaderField: "If-None-Match") == "\"v1\"")
    }

    /// SK-164 (kèm SK-121, privacy): the manifest, too, is a bare `GET` of its static path under
    /// the base, no query, no cookie; the only headers added are the two conditional ones, whose
    /// values are what the server sent for the manifest itself (nothing about the child or the
    /// device). `requestsAreBareGets` covers the topic files.
    @Test func manifestRequestIsBareConditionalGet() async throws {
        let fixture = try Fixture()
        defer { fixture.remove() }
        fixture.server.headers[PackManifest.path] = ["ETag": "\"v1\"", "Last-Modified": "Sat, 06 Dec 2026 00:00:00 GMT"]
        _ = try await ManifestFetcher.fetch(baseURL: fixture.server.baseURL, store: fixture.store, session: fixture.server.session)
        _ = try await ManifestFetcher.fetch(baseURL: fixture.server.baseURL, store: fixture.store, session: fixture.server.session)
        let requests = fixture.server.requests
        #expect(requests.count == 2)
        #expect(fixture.server.requested == [PackManifest.path, PackManifest.path])
        let allowed: Set<String> = ["accept", "accept-encoding", "accept-language", "user-agent", "if-none-match", "if-modified-since"]
        for request in requests {
            #expect(request.httpMethod == "GET")
            #expect(request.url?.query == nil)
            #expect(request.url?.path.hasPrefix("/content/") == true)
            #expect(request.httpBody == nil)
            let headers = Set((request.allHTTPHeaderFields ?? [:]).keys.map { $0.lowercased() })
            #expect(headers.isSubset(of: allowed), "\(headers)")
            #expect(!headers.contains("cookie") && !headers.contains("authorization"))
        }
        let second = try #require(requests.last)
        #expect(second.value(forHTTPHeaderField: "If-None-Match") == "\"v1\"")
        #expect(second.value(forHTTPHeaderField: "If-Modified-Since") == "Sat, 06 Dec 2026 00:00:00 GMT")
    }

    // MARK: Journey

    /// A remote manifest entry (not on the device), `bundled: false`.
    static func remoteEntry(id: UUID = UUID(), slug: String, ageGroup: Topic.AgeGroup = .discoverer, order: Int = 1) -> PackManifest.TopicEntry {
        PackManifest.TopicEntry(
            id: id, slug: slug, ageGroup: ageGroup, order: order,
            title: Spoken(en: slug, vi: slug), version: "v", path: "topics/\(id)/v/pack.json",
            sha256: "0", size: 1, bundled: false, filesPath: "topics/\(id)/v/files.json", filesSHA256: "0", downloadBytes: 10
        )
    }

    /// Without a syllabus there is nothing to check a remote topic against: it is on the journey.
    @Test func remoteTopicWithoutSyllabusIsOnJourney() throws {
        let entry = Self.remoteEntry(slug: "an-uong-lanh-manh")
        let journey = Journey.topics(for: .discoverer, syllabus: nil, library: .empty, remote: [entry])
        #expect(journey.map(\.key) == ["an-uong-lanh-manh"])
        #expect(journey.first?.topicID == entry.id)
        #expect(journey.first?.content == nil)
    }

    /// Tester, lượt 13: the manifest carries the archived Ăn uống lành mạnh (SK-062), which
    /// content/syllabus.json no longer lists. It must not end the Discoverer journey with a
    /// download card: the journey is the syllabus's 14 topics, nothing after.
    @Test func archivedRemoteTopicOutsideSyllabusIsLeftOut() throws {
        let syllabus = try JourneyTests.syllabus()
        let archived = Self.remoteEntry(id: JourneyTests.topicID, slug: "an-uong-lanh-manh", order: 99)
        let other = Self.remoteEntry(slug: "not-in-syllabus", order: 100)
        let journey = Journey.topics(for: .discoverer, syllabus: syllabus, library: .empty, remote: [archived, other])
        let plain = Journey.topics(for: .discoverer, syllabus: syllabus, library: .empty)
        #expect(journey.count == 14)
        #expect(journey.map(\.key) == plain.map(\.key))
        #expect(!journey.contains { $0.key == "an-uong-lanh-manh" || $0.key == "not-in-syllabus" })
        #expect(!journey.contains { $0.topicID == archived.id || $0.topicID == other.id })
    }

    /// A remote topic the syllabus lists keeps its syllabus slot (the card downloads it by
    /// `topicID`); it is not added a second time at the end.
    @Test func remoteTopicInSyllabusKeepsItsSlot() throws {
        let syllabus = try JourneyTests.syllabus()
        let slot = try #require(syllabus.topics(for: .discoverer).first { $0.topicId != nil })
        let topicID = try #require(slot.topicId)
        let entry = Self.remoteEntry(id: topicID, slug: slot.key, order: slot.number)
        let journey = Journey.topics(for: .discoverer, syllabus: syllabus, library: .empty, remote: [entry])
        #expect(journey.count == 14)
        #expect(journey.filter { $0.topicID == topicID }.map(\.key) == [slot.key])
        #expect(journey.first { $0.key == slot.key }?.number == slot.number)
    }
}

// MARK: - Fixture

/// A made pack published as on R2 (`files.json`, manifest fields of SK-123), a fake server that
/// serves it, an empty store and a bundle folder (the manifest; the assets too if asked).
struct Fixture {
    let server: MockServer
    let store: ContentStore
    let bundleRoot: URL
    let serverRoot: URL
    let manifest: PackManifest
    let manifestData: Data
    let entry: PackManifest.TopicEntry
    let files: TopicFiles
    private let base: URL

    init(bundleHasAssets: Bool = false) throws {
        let made = try TestPack.made()
        serverRoot = made.root
        base = made.root.deletingLastPathComponent()
        var manifestObject = try TestPack.object(made.root.appendingPathComponent(PackManifest.path))
        var topics = try #require(manifestObject["topics"] as? [[String: Any]])
        var topic = topics[0]
        let id = try #require(topic["id"] as? String)
        let version = try #require(topic["version"] as? String)
        let packPath = try #require(topic["path"] as? String)
        let assets = try #require(manifestObject["assets"] as? [[String: Any]])
        var lines: [TopicFiles.File] = try assets.map { asset in
            TopicFiles.File(path: try #require(asset["path"] as? String), sha256: try #require(asset["sha256"] as? String), bytes: try #require(asset["size"] as? Int))
        }
        lines.append(TopicFiles.File(path: packPath, sha256: try #require(topic["sha256"] as? String), bytes: try #require(topic["size"] as? Int)))
        lines.sort { $0.path < $1.path }
        let files = TopicFiles(topicId: try #require(UUID(uuidString: id)), version: version, files: lines)
        let filesData = try Self.encode(files)
        let filesPath = "topics/\(id)/\(version)/files.json"
        try filesData.write(to: made.root.appendingPathComponent(filesPath))
        topic["bundled"] = false
        topic["files_path"] = filesPath
        topic["files_sha256"] = ContentPack.sha256Hex(filesData)
        topic["download_bytes"] = Int(files.totalBytes)
        topics[0] = topic
        manifestObject["topics"] = topics
        let data = try JSONSerialization.data(withJSONObject: manifestObject, options: [.sortedKeys])
        try data.write(to: made.root.appendingPathComponent(PackManifest.path))
        manifestData = data
        manifest = try ContentPack.decodeManifest(data)
        entry = manifest.topics[0]
        self.files = files

        // The app's bundle: the manifest (every topic) and, if asked, the assets (not the pack).
        bundleRoot = base.appendingPathComponent("bundle", isDirectory: true)
        let fm = FileManager.default
        try fm.createDirectory(at: bundleRoot.appendingPathComponent("catalog/v1"), withIntermediateDirectories: true)
        try data.write(to: bundleRoot.appendingPathComponent(PackManifest.path))
        if bundleHasAssets {
            try fm.copyItem(at: made.root.appendingPathComponent("assets"), to: bundleRoot.appendingPathComponent("assets"))
        }
        store = ContentStore(root: base.appendingPathComponent("store", isDirectory: true))
        try store.prepare()
        server = MockServer(root: made.root)
    }

    func remove() {
        server.close()
        try? FileManager.default.removeItem(at: base)
    }

    func downloader(maxConcurrent: Int = 4) -> TopicDownloader {
        TopicDownloader(
            baseURL: server.baseURL, store: store, bundleRoot: bundleRoot, session: server.session,
            maxConcurrent: maxConcurrent, availableCapacity: { 10_000_000_000 }
        )
    }

    /// The bundle's manifest over the store, as the app opens it at launch.
    func openPack() async throws -> ContentPack {
        await open(resolve(manifest))
    }

    func resolve(_ current: PackManifest, busy: Set<UUID> = []) -> ContentCatalog.Resolved {
        ContentCatalog.resolve(
            current: current, currentData: manifestData, fromServer: false, bundle: manifest, store: store, busyTopics: busy
        )
    }

    func open(_ resolved: ContentCatalog.Resolved) async -> ContentPack {
        await ContentPack.open(
            manifest: resolved.manifest, rulesData: nil, source: StorePackSource(store: store, bundleRoot: bundleRoot),
            appVersion: nil, entries: resolved.entries, extraAssets: resolved.extraAssets
        )
    }

    struct Version2 {
        let manifest: PackManifest
        let entry: PackManifest.TopicEntry
        /// The one asset v2 adds.
        let newAsset: String
    }

    /// Publishes version `test0002` of the topic on the server: its `pack.json` with another
    /// `version` (other bytes), the same assets plus one new clip.
    func publishVersion2() throws -> Version2 {
        let version = "test0002"
        let id = entry.id.uuidString.lowercased()
        var pack = try TestPack.object(serverRoot.appendingPathComponent(entry.path))
        pack["version"] = version
        let packData = try JSONSerialization.data(withJSONObject: pack, options: [.sortedKeys])
        let packPath = "topics/\(id)/\(version)/pack.json"
        try FileManager.default.createDirectory(at: serverRoot.appendingPathComponent(packPath).deletingLastPathComponent(), withIntermediateDirectories: true)
        try packData.write(to: serverRoot.appendingPathComponent(packPath))
        let clip = Data("fake caf: v2".utf8)
        let clipPath = "assets/\(ContentPack.sha256Hex(clip)).caf"
        try clip.write(to: serverRoot.appendingPathComponent(clipPath))
        var lines = files.files.filter { $0.path != entry.path }
        lines.append(TopicFiles.File(path: clipPath, sha256: ContentPack.sha256Hex(clip), bytes: clip.count))
        lines.append(TopicFiles.File(path: packPath, sha256: ContentPack.sha256Hex(packData), bytes: packData.count))
        lines.sort { $0.path < $1.path }
        let files2 = TopicFiles(topicId: entry.id, version: version, files: lines)
        let filesData = try Self.encode(files2)
        let filesPath = "topics/\(id)/\(version)/files.json"
        try filesData.write(to: serverRoot.appendingPathComponent(filesPath))
        let entry2 = PackManifest.TopicEntry(
            id: entry.id, slug: entry.slug, ageGroup: entry.ageGroup, order: entry.order, title: entry.title,
            isFree: entry.isFree, version: version, path: packPath, sha256: ContentPack.sha256Hex(packData),
            size: packData.count, minAppVersion: entry.minAppVersion, bundled: false, filesPath: filesPath,
            filesSHA256: ContentPack.sha256Hex(filesData), downloadBytes: Int(files2.totalBytes)
        )
        let manifest2 = PackManifest(
            contentVersion: "test2", generatedAt: "2026-12-06T00:00:00Z", topics: [entry2],
            assets: manifest.assets + [PackManifest.AssetEntry(sha256: ContentPack.sha256Hex(clip), size: clip.count, kind: "audio", lang: "en", path: clipPath)]
        )
        return Version2(manifest: manifest2, entry: entry2, newAsset: clipPath)
    }

    static func encode(_ files: TopicFiles) throws -> Data {
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        return try encoder.encode(files)
    }
}

/// Progress values received, from any thread.
final class ProgressLog: @unchecked Sendable {
    private let lock = NSLock()
    private var log: [TopicDownloadProgress] = []

    func add(_ value: TopicDownloadProgress) {
        lock.withLock { log.append(value) }
    }

    var values: [TopicDownloadProgress] { lock.withLock { log } }
}

// MARK: - Fake server

/// Serves a folder at `http://<unique host>/content/<path>` through `MockURLProtocol`, with the
/// faults a test asks for. One per test (tests run in parallel), found by its host.
final class MockServer: @unchecked Sendable {
    let root: URL
    let host = "sk124-\(UUID().uuidString.lowercased()).invalid"
    var baseURL: URL { URL(string: "http://\(host)/content")! }
    let session: URLSession

    private let lock = NSLock()
    private var corrupted: Set<String> = []
    private var dropped: Set<String> = []
    private var notFound: Set<String> = []
    private var log: [URLRequest] = []
    private var okPaths: [String] = []
    private var extraHeaders: [String: [String: String]] = [:]
    private var etagFor304: String?

    init(root: URL) {
        self.root = root
        let configuration = URLSessionConfiguration.ephemeral
        configuration.protocolClasses = [MockURLProtocol.self]
        session = TopicDownloader.makeSession(configuration: configuration)
        MockURLProtocol.register(self)
    }

    func close() { MockURLProtocol.unregister(self) }

    func corrupt(_ path: String) { lock.withLock { _ = corrupted.insert(path) } }
    func dropConnection(at path: String) { lock.withLock { _ = dropped.insert(path) } }
    func missing(_ path: String) { lock.withLock { _ = notFound.insert(path) } }
    func heal() { lock.withLock { corrupted = []; dropped = []; notFound = [] } }
    func resetLog() { lock.withLock { log = []; okPaths = [] } }

    var headers: [String: [String: String]] {
        get { lock.withLock { extraHeaders } }
        set { lock.withLock { extraHeaders = newValue } }
    }

    var notModifiedWhenETag: String? {
        get { lock.withLock { etagFor304 } }
        set { lock.withLock { etagFor304 = newValue } }
    }

    var requests: [URLRequest] { lock.withLock { log } }
    /// Paths asked for, in order.
    var requested: [String] { requests.compactMap { Self.path(of: $0) } }
    /// Paths answered with their bytes.
    var served: [String] { lock.withLock { okPaths } }

    static func path(of request: URLRequest) -> String? {
        guard let path = request.url?.path, path.hasPrefix("/content/") else { return nil }
        return String(path.dropFirst("/content/".count))
    }

    enum Answer {
        case ok(Data, [String: String])
        case status(Int)
        case fail(URLError)
    }

    func answer(_ request: URLRequest) -> Answer {
        lock.lock()
        defer { lock.unlock() }
        log.append(request)
        guard let path = Self.path(of: request) else { return .status(404) }
        if dropped.contains(path) { return .fail(URLError(.networkConnectionLost)) }
        if notFound.contains(path) { return .status(404) }
        if let etag = etagFor304, request.value(forHTTPHeaderField: "If-None-Match") == etag { return .status(304) }
        guard var data = try? Data(contentsOf: root.appendingPathComponent(path)) else { return .status(404) }
        if corrupted.contains(path), !data.isEmpty {
            data[data.count / 2] ^= 0x01
        }
        okPaths.append(path)
        return .ok(data, extraHeaders[path] ?? [:])
    }
}

final class MockURLProtocol: URLProtocol, @unchecked Sendable {
    private static let lock = NSLock()
    nonisolated(unsafe) private static var servers: [String: MockServer] = [:]

    static func register(_ server: MockServer) { lock.withLock { servers[server.host] = server } }
    static func unregister(_ server: MockServer) { lock.withLock { _ = servers.removeValue(forKey: server.host) } }
    static func server(for host: String?) -> MockServer? { lock.withLock { host.flatMap { servers[$0] } } }

    override class func canInit(with request: URLRequest) -> Bool { true }
    override class func canonicalRequest(for request: URLRequest) -> URLRequest { request }

    override func startLoading() {
        guard let url = request.url, let server = Self.server(for: url.host) else {
            client?.urlProtocol(self, didFailWithError: URLError(.cannotFindHost))
            return
        }
        switch server.answer(request) {
        case .ok(let data, let headers):
            let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers)!
            client?.urlProtocol(self, didReceive: response, cacheStoragePolicy: .notAllowed)
            client?.urlProtocol(self, didLoad: data)
            client?.urlProtocolDidFinishLoading(self)
        case .status(let code):
            let response = HTTPURLResponse(url: url, statusCode: code, httpVersion: "HTTP/1.1", headerFields: [:])!
            client?.urlProtocol(self, didReceive: response, cacheStoragePolicy: .notAllowed)
            client?.urlProtocolDidFinishLoading(self)
        case .fail(let error):
            client?.urlProtocol(self, didFailWithError: error)
        }
    }

    override func stopLoading() {}
}
