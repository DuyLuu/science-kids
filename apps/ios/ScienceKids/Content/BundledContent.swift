import AudioKit
import ContentKit
import ContentModel
import DesignSystem
import Foundation
import LessonEngine
import LessonPlayer
import os

/// The content the app plays, and where it came from (SK-016).
struct AppContent: Sendable {
    enum Source: Equatable, Sendable {
        /// The pack of content-cli, checked against its manifest; has the voice clips.
        case pack(contentVersion: String)
        /// The schema fixtures, when the build has no pack (no audio).
        case fixtures
    }

    let library: ContentLibrary
    let source: Source
    /// `rules` of the pack manifest, or `rules.json` of the bundle with the fixtures.
    let rulesData: Data?
    /// The pack, for its clips and topic versions; `nil` with the fixtures.
    let pack: ContentPack?
    /// `syllabus.json` of the bundle (SK-030); `nil` if missing or unreadable (logged): the
    /// journeys then show the content's topics alone.
    let syllabus: Syllabus?
    /// Every topic of each age group, the content laid over the syllabus (`Journey`), made once.
    let journeys: [Topic.AgeGroup: [JourneyTopic]]
    /// The pack's pictures, read, checked and decoded on demand (SK-033); `nil` with the fixtures
    /// (every picture draws its stand-in art).
    let pictures: PictureStore?

    /// SK-124: topics of the manifest not on the device yet, by topic id (what a card downloads).
    let remoteTopics: [UUID: PackManifest.TopicEntry]

    /// Debug (`-SKUnwrittenTopics`, SK-142): syllabus keys the journeys lay as not written yet
    /// ("Sắp có"), for the UI tests now that every topic has lessons. Always empty in Release
    /// (`LaunchOptions` reads no switch there).
    let unwrittenTopics: Set<String>

    init(
        library: ContentLibrary, source: Source, rulesData: Data?, pack: ContentPack?, syllabus: Syllabus?,
        pictures: PictureStore? = nil, unwrittenTopics: Set<String> = LaunchOptions.current.unwrittenTopics
    ) {
        self.library = library
        self.source = source
        self.rulesData = rulesData
        self.pack = pack
        self.syllabus = syllabus
        self.unwrittenTopics = unwrittenTopics
        let remote = pack?.notOnDevice ?? []
        self.remoteTopics = Dictionary(remote.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
        self.journeys = Journey.all(syllabus: syllabus, library: library, remote: remote, unwritten: unwrittenTopics)
        self.pictures = pictures ?? pack.map { PictureStore(loader: PackPictures(pack: $0)) }
        if !unwrittenTopics.isEmpty {
            let keys = Set(syllabus?.groups.flatMap { $0.topics.map(\.key) } ?? [])
            for key in unwrittenTopics.subtracting(keys).sorted() {
                BundledContent.log.error("-SKUnwrittenTopics \(key, privacy: .public): no such syllabus topic")
            }
        }
    }

    /// The same content with `pack` grown by a topic just downloaded (SK-124). The picture
    /// store is new (its loader holds the pack); pictures read again on demand.
    func replacingPack(_ pack: ContentPack) -> AppContent {
        AppContent(
            library: pack.library, source: source, rulesData: rulesData, pack: pack, syllabus: syllabus,
            unwrittenTopics: unwrittenTopics
        )
    }

    func remoteEntry(forID id: UUID) -> PackManifest.TopicEntry? {
        remoteTopics[id]
    }

    /// The manifest entry of a journey topic that is not on the device yet.
    func remoteEntry(for topic: JourneyTopic) -> PackManifest.TopicEntry? {
        guard topic.content == nil, let id = topic.topicID else { return nil }
        return remoteTopics[id]
    }

    /// The journey of an age group, by topic number.
    func journey(for ageGroup: Topic.AgeGroup) -> [JourneyTopic] {
        journeys[ageGroup] ?? []
    }

    /// A journey topic by its key, in any group (the Topic route).
    func journeyTopic(key: String) -> JourneyTopic? {
        for group in Topic.AgeGroup.known {
            if let topic = journey(for: group).first(where: { $0.key == key }) { return topic }
        }
        return nil
    }

    /// Where a written lesson sits on the journey: its number and its topic's lesson count
    /// ("Bài 2/10" in the lesson header).
    func journeyPlace(topicID: UUID, lessonID: UUID) -> (number: Int, count: Int)? {
        for group in Topic.AgeGroup.known {
            for topic in journey(for: group) where topic.content?.id == topicID {
                if let lesson = topic.lessons.first(where: { $0.lesson?.id == lessonID }) {
                    return (lesson.number, topic.lessons.count)
                }
            }
        }
        return nil
    }

    /// Scoring and XP rules of an age group (B4.4: never in code).
    func rules(for ageGroup: Topic.AgeGroup) -> LessonRules? {
        guard let rulesData else {
            BundledContent.log.error("no rules in the content")
            return nil
        }
        do {
            var rules = try LessonRules.load(from: rulesData, ageGroup: ageGroup.rawValue)
            // Debug (`-SKPlayMode`, SK-071 step 2): the UI tests pin how the baskets open, whatever
            // the embedded pack's rules say (a pack built before `play_mode` has none).
            if let playMode = LaunchOptions.current.playMode { rules.scoring.playMode = playMode }
            return rules
        } catch {
            BundledContent.log.error("rules unreadable: \(String(describing: error), privacy: .public)")
            return nil
        }
    }

    /// `content_version` of an attempt at a lesson of this topic: the topic pack's version.
    func contentVersion(of topicID: UUID) -> String? {
        pack?.topicVersion(for: topicID)
    }

    /// The pack's clips for `SpeechPlayer`, checked asset by asset; `nil` with the fixtures.
    var clips: (any ClipLoader)? {
        pack.map(PackClips.init)
    }

    /// Every picture of the pack with its credit, for the "Image credits" screen (SK-033); empty
    /// with the fixtures or a pack without pictures.
    var imageCredits: [PackManifest.AssetEntry] {
        pack?.images ?? []
    }
}

/// Loading the content, then what the screens can show.
enum ContentState: Sendable {
    case loading
    case ready(AppContent)
    /// The pack is in the app but could not be used (checksum, unreadable manifest…). The reason
    /// goes to the log; the screen says it in words for parents.
    case failed(reason: String)

    var ready: AppContent? {
        if case .ready(let content) = self { return content }
        return nil
    }
}

/// The pack's assets as clips for `SpeechPlayer`: every clip read is checked first (size, sha256).
struct PackClips: ClipLoader {
    let pack: ContentPack

    func clipData(for hash: String) async throws -> Data {
        try await pack.assetData(for: hash)
    }
}

/// The pack's images for `PictureStore` (SK-033): only assets of `kind: "image"`, each checked
/// first (size, sha256), like the clips.
/// Debug (`-SKContentFolder`, SK-188): the pictures of a content folder, `<hash>.webp` (or
/// `.png`, `.jpg`) named by their sha256 like a pack's. Not checked against a manifest: the folder
/// is the tester's own fixture on the Mac.
struct FolderPictures: PictureLoader {
    let files: [String: URL]

    init(root: URL) {
        let names = (try? FileManager.default.contentsOfDirectory(at: root, includingPropertiesForKeys: nil)) ?? []
        var files: [String: URL] = [:]
        for url in names where ["webp", "png", "jpg", "jpeg"].contains(url.pathExtension.lowercased()) {
            files[url.deletingPathExtension().lastPathComponent.lowercased()] = url
        }
        self.files = files
    }

    var isEmpty: Bool { files.isEmpty }

    func hasPicture(_ hash: String) -> Bool {
        files[hash.lowercased()] != nil
    }

    func pictureData(for hash: String) async throws -> Data {
        guard let url = files[hash.lowercased()] else { throw CocoaError(.fileNoSuchFile) }
        return try Data(contentsOf: url)
    }
}

struct PackPictures: PictureLoader {
    let pack: ContentPack

    func hasPicture(_ hash: String) -> Bool {
        pack.hasImage(hash)
    }

    func pictureData(for hash: String) async throws -> Data {
        try await pack.imageData(for: hash)
    }
}

/// What the trial build bundles (SK-016):
/// - `pack/`: the content pack of content-cli (SK-015), copied by the "Embed content pack" build
///   phase when `content/.build/pack` exists. The app reads it through `ContentPack`, which checks
///   `pack.json` and each clip against the manifest.
/// - `valid/`: the schema fixtures (folder reference, SK-011), read only when the build has no
///   pack: the lesson plays, without audio. The build log then has a warning.
/// - `syllabus.json`: every topic and lesson of the approved syllabus (SK-030), read in place from
///   `content/syllabus.json`; the journeys lay the pack (or the fixtures) over it.
enum BundledContent {
    /// Name of the pack folder in the bundle (`scripts/embed-content-pack.sh`).
    static let packFolderName = "pack"
    /// Name of the fixtures folder reference in the bundle (the last path component in `project.yml`).
    static let folderName = "valid"

    static let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "content")

    /// Name of the syllabus in the bundle (`content/syllabus.json`, `project.yml`).
    static let syllabusName = "syllabus"

    /// The pack if the bundle has one, else the fixtures.
    ///
    /// A pack that is there but fails its checks is not replaced by the fixtures: the app says
    /// the lessons cannot open (`failed`). A topic of the pack that fails is left out with a log
    /// line; if no topic is left, that is a failure too.
    ///
    /// SK-124: with a `store`, the downloaded topics are laid over the bundle's
    /// (`StorePackSource`); the manifest is the later of the bundle's and the one saved from the
    /// server, and each topic opens at the version on the device (`ContentCatalog`). `busyLessons`:
    /// lessons under way, whose topic keeps its version.
    static func load(bundle: Bundle = .main) async -> ContentState {
        await load(bundle: bundle, store: nil, busyLessons: []).state
    }

    static func load(
        bundle: Bundle, store: ContentStore?, busyLessons: Set<UUID>
    ) async -> (state: ContentState, updates: [PackManifest.TopicEntry]) {
        guard let root = bundle.url(forResource: packFolderName, withExtension: nil) else {
            log.warning("no content pack in the app: playing the schema fixtures, without audio")
            return (.ready(fixtures(bundle: bundle)), [])
        }
        guard let store else { return (await load(packAt: root, bundle: bundle), []) }
        return await load(bundleRoot: root, store: store, bundle: bundle, busyLessons: busyLessons)
    }

    /// The pack in the folder `root` (the bundle's `pack/`, or with `-SKContentPack` a pack built
    /// on the Mac), checked the same way, with the bundle's syllabus.
    static func load(packAt root: URL, bundle: Bundle = .main) async -> ContentState {
        let appVersion = bundle.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String
        do {
            let pack = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: appVersion)
            return ready(pack, bundle: bundle)
        } catch {
            log.error("content pack not opened: \(error.description, privacy: .public)")
            return .failed(reason: error.description)
        }
    }

    /// SK-124: the bundle's pack with the store over it.
    static func load(
        bundleRoot: URL, store: ContentStore, bundle: Bundle, busyLessons: Set<UUID>
    ) async -> (state: ContentState, updates: [PackManifest.TopicEntry]) {
        let appVersion = bundle.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String
        var bundled: (manifest: PackManifest, data: Data)?
        do {
            bundled = try await ContentPack.readManifest(from: DirectoryPackSource(root: bundleRoot))
        } catch {
            log.error("bundle manifest unreadable: \(error.description, privacy: .public)")
        }
        guard let current = ContentCatalog.currentManifest(bundle: bundled, saved: store.savedManifest()?.data, log: log) else {
            return (.failed(reason: "\(PackManifest.path): unreadable"), [])
        }
        repairIfBuildChanged(store: store, bundleRoot: bundleRoot, manifest: current.manifest, bundle: bundle)
        let syllabus = bundledSyllabus(bundle: bundle)
        let busyTopics = topics(of: busyLessons, syllabus: syllabus)
        let resolved = ContentCatalog.resolve(
            current: current.manifest, currentData: current.data, fromServer: current.fromServer,
            bundle: bundled?.manifest, store: store, busyTopics: busyTopics
        )
        let pack = await ContentPack.open(
            manifest: resolved.manifest, rulesData: ContentPack.rulesData(of: resolved.manifestData),
            source: StorePackSource(store: store, bundleRoot: bundleRoot), appVersion: appVersion,
            entries: resolved.entries, extraAssets: resolved.extraAssets, log: log
        )
        ContentCatalog.cleanUp(store: store, manifest: resolved.manifest, opened: pack.openedVersions)
        if current.fromServer {
            log.notice("manifest from the server: content_version \(current.manifest.contentVersion, privacy: .public)")
        }
        return (ready(pack, bundle: bundle, syllabus: syllabus), resolved.updates)
    }

    private static func ready(_ pack: ContentPack, bundle: Bundle, syllabus: Syllabus?? = nil) -> ContentState {
        if pack.library.topics.isEmpty, !pack.rejected.isEmpty {
            let reason = pack.rejected.map(\.description).joined(separator: "; ")
            log.error("content pack has no topic to open: \(reason, privacy: .public)")
            return .failed(reason: reason)
        }
        return .ready(AppContent(
            library: pack.library, source: .pack(contentVersion: pack.manifest.contentVersion),
            rulesData: pack.rulesData, pack: pack, syllabus: syllabus ?? bundledSyllabus(bundle: bundle)
        ))
    }

    /// Topics with a lesson in `lessons`, by the syllabus (lesson ids are stable across versions).
    static func topics(of lessons: Set<UUID>, syllabus: Syllabus?) -> Set<UUID> {
        guard !lessons.isEmpty, let syllabus else { return [] }
        var topics = Set<UUID>()
        for group in Topic.AgeGroup.known {
            for entry in syllabus.topics(for: group) {
                if let id = entry.topicId, entry.lessons.contains(where: { $0.lessonId.map(lessons.contains) ?? false }) {
                    topics.insert(id)
                }
            }
        }
        return topics
    }

    /// After an app update (another bundle manifest or build), checks that every installed
    /// topic still has all its files (`ContentCatalog.repair`). Once per change.
    private static func repairIfBuildChanged(store: ContentStore, bundleRoot: URL, manifest: PackManifest, bundle: Bundle) {
        let build = bundle.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? "?"
        let stamp = "\(build) \(manifest.contentVersion)"
        let file = store.root.appendingPathComponent("checked-build.txt")
        if (try? String(contentsOf: file, encoding: .utf8)) == stamp { return }
        ContentCatalog.repair(store: store, bundleRoot: bundleRoot, manifest: manifest, log: log)
        try? stamp.write(to: file, atomically: true, encoding: .utf8)
    }

    /// The fixtures folder of the bundle, with `rules.json`.
    static func fixtures(bundle: Bundle = .main) -> AppContent {
        AppContent(
            library: loadFixtures(bundle: bundle), source: .fixtures, rulesData: bundledRules(bundle: bundle),
            pack: nil, syllabus: bundledSyllabus(bundle: bundle)
        )
    }

    /// Debug (`-SKContentFolder`): the content files of a folder, read like the fixtures (no
    /// pack, no audio), with the bundle's rules and syllabus. SK-188: pictures from the folder's
    /// `assets/<sha256>.webp` (the motion scene fixture's layers), none when it has no such folder.
    static func folder(_ root: URL, bundle: Bundle = .main) -> AppContent {
        log.notice("playing the content folder \(root.path, privacy: .public) (launch argument)")
        let assets = FolderPictures(root: root.appendingPathComponent("assets", isDirectory: true))
        return AppContent(
            library: LocalContentLibrary.load(from: root).library, source: .fixtures,
            rulesData: bundledRules(bundle: bundle), pack: nil, syllabus: bundledSyllabus(bundle: bundle),
            pictures: assets.isEmpty ? nil : PictureStore(loader: assets)
        )
    }

    static func loadFixtures(bundle: Bundle = .main) -> ContentLibrary {
        guard let root = bundle.url(forResource: folderName, withExtension: nil) else {
            log.error("bundled content folder \(folderName, privacy: .public) missing")
            return .empty
        }
        return LocalContentLibrary.load(from: root).library
    }

    /// `content/rules.json` in the bundle (`project.yml`), for the fixtures.
    static func bundledRules(bundle: Bundle = .main) -> Data? {
        guard let url = bundle.url(forResource: "rules", withExtension: "json") else {
            log.error("rules.json missing from the bundle")
            return nil
        }
        return try? Data(contentsOf: url)
    }

    /// `content/syllabus.json` in the bundle (`project.yml`, SK-030). Missing or unreadable: `nil`
    /// with a log line, and the journeys show the content's topics alone (no crash).
    static func bundledSyllabus(bundle: Bundle = .main) -> Syllabus? {
        guard let url = bundle.url(forResource: syllabusName, withExtension: "json") else {
            log.error("syllabus.json missing from the bundle: the journey shows the content's topics only")
            return nil
        }
        do {
            return try Syllabus.decode(from: Data(contentsOf: url))
        } catch let error as ContentDecodingError {
            log.error("syllabus.json does not decode: \(error.description, privacy: .public)")
        } catch {
            log.error("syllabus.json unreadable: \(error.localizedDescription, privacy: .public)")
        }
        return nil
    }
}
