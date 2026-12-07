import Foundation
import os

/// Which manifest the app opens and which version of each topic (SK-124, B4.3: versions are
/// immutable and the one being learnt is kept). Pure decisions over the bundle's manifest, the
/// manifest saved from the server and the store's installed versions; no network.
public enum ContentCatalog {
    /// The result of `resolve`.
    public struct Resolved: Sendable {
        /// The manifest to open (its `rules`, its topics, its assets).
        public let manifest: PackManifest
        public let manifestData: Data
        /// Where `manifest` came from.
        public let fromServer: Bool
        /// The version to open of topics whose manifest version is not the one to open
        /// (`ContentPack.open(entries:)`).
        public let entries: [UUID: PackManifest.TopicEntry]
        /// Topics opened at an older version while the manifest's is not complete on the device:
        /// the manifest's entries, for a quiet download; the switch happens on a later launch.
        public let updates: [PackManifest.TopicEntry]
        /// Asset entries of the bundle's manifest, for older versions.
        public let extraAssets: [PackManifest.AssetEntry]
    }

    /// Of the bundle's manifest and the one saved from the server, the later (`generated_at`;
    /// an unreadable saved one is ignored). `nil` when neither can be read.
    public static func currentManifest(
        bundle: (manifest: PackManifest, data: Data)?, saved: Data?, log: Logger
    ) -> (manifest: PackManifest, data: Data, fromServer: Bool)? {
        var server: PackManifest?
        if let saved {
            do {
                server = try ContentPack.decodeManifest(saved)
            } catch {
                log.error("saved manifest ignored: \(error.description, privacy: .public)")
            }
        }
        switch (bundle, server) {
        case let (bundle?, server?):
            if (server.generatedAt ?? "") > (bundle.manifest.generatedAt ?? ""), let saved {
                return (server, saved, true)
            }
            return (bundle.manifest, bundle.data, false)
        case let (bundle?, nil):
            return (bundle.manifest, bundle.data, false)
        case let (nil, server?):
            return saved.map { (server, $0, true) }
        case (nil, nil):
            return nil
        }
    }

    /// For each topic of `current`: its version when it is on the device (in the bundle, or
    /// installed in the store), else the newest older version on the device (and an update to
    /// fetch), else the manifest's (not on the device: `ContentPack.notOnDevice`).
    ///
    /// `busyTopics`: topics with a lesson under way. Their manifest version is not switched to
    /// while an older one is on the device (B4.3: a version change never lands in the middle of
    /// a lesson); the switch waits for a launch when the lesson is over.
    public static func resolve(
        current: PackManifest, currentData: Data, fromServer: Bool,
        bundle: PackManifest?, store: ContentStore?, busyTopics: Set<UUID>
    ) -> Resolved {
        var entries: [UUID: PackManifest.TopicEntry] = [:]
        var updates: [PackManifest.TopicEntry] = []
        for entry in current.topics {
            let bundled = bundle?.topic(id: entry.id).flatMap { Self.isInBundle($0) ? $0 : nil }
            let inBundle = bundled?.version == entry.version
            let inStore = store?.installed(entry.id, version: entry.version) != nil
            var older: [PackManifest.TopicEntry] = (store?.installedVersions(of: entry.id) ?? [])
                .filter { $0.version != entry.version }
                .map { entry.at(version: $0.version, path: $0.path, sha256: $0.sha256, size: $0.size) }
            if let bundled, bundled.version != entry.version { older.append(bundled) }

            if inBundle || inStore {
                if busyTopics.contains(entry.id), let keep = older.first {
                    entries[entry.id] = keep
                }
            } else if let keep = older.first {
                entries[entry.id] = keep
                if entry.isDownloadable { updates.append(entry) }
            }
        }
        return Resolved(
            manifest: current, manifestData: currentData, fromServer: fromServer, entries: entries,
            updates: updates, extraAssets: bundle?.assets ?? []
        )
    }

    /// A manifest built before SK-123 has no `bundled`: its pack had every topic.
    static func isInBundle(_ entry: PackManifest.TopicEntry) -> Bool {
        entry.bundled ?? true
    }

    /// Store versions no longer needed: for each topic, every version but the one opened and the
    /// manifest's (an update may be under way).
    public static func cleanUp(store: ContentStore, manifest: PackManifest, opened: [UUID: String]) {
        for entry in manifest.topics {
            var keep: Set<String> = [entry.version]
            if let version = opened[entry.id] { keep.insert(version) }
            store.removeVersions(of: entry.id, keeping: keep)
        }
    }

    /// Versions of the store whose files are not all on the device any more (an app update
    /// dropped a bundle asset they shared): taken back out of "installed", so the topic shows as
    /// not downloaded and a download fetches only what is missing. Checks existence and size of
    /// each line of the saved `files.json`; run when the app's build changes.
    public static func repair(store: ContentStore, bundleRoot: URL?, manifest: PackManifest, log: Logger) {
        for entry in manifest.topics {
            for installed in store.installedVersions(of: entry.id) {
                let filesURL = store.topicFolder(entry.id, installed.version).appendingPathComponent(ContentStore.filesName)
                guard let data = try? Data(contentsOf: filesURL), let files = try? JSONDecoder().decode(TopicFiles.self, from: data) else {
                    store.uninstall(entry.id, version: installed.version)
                    continue
                }
                let missing = files.files.first { file in
                    !store.hasFile(file.path, bytes: file.bytes)
                        && ContentStore.size(of: bundleRoot?.appendingPathComponent(file.path) ?? URL(fileURLWithPath: "/nonexistent")) != file.bytes
                }
                if let missing {
                    log.error("topic \(entry.slug, privacy: .public) \(installed.version, privacy: .public): \(missing.path, privacy: .public) missing, download again")
                    store.uninstall(entry.id, version: installed.version)
                }
            }
        }
    }
}
