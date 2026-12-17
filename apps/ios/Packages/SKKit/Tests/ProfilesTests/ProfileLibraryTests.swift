import Foundation
import Testing
@testable import Profiles

// SK-182 B2: the device's profiles (`profiles.json`) and the upgrade from the one-profile file of
// builds before SK-182 (`child_profile.json`, A18).

@Suite struct ProfileLibraryTests {
    static func temp() -> URL {
        FileManager.default.temporaryDirectory.appendingPathComponent("ProfileLibraryTests-\(UUID().uuidString)")
    }

    static func make(_ name: String, avatar: String = "ech", id: UUID = UUID()) throws -> ChildProfile {
        try ChildProfile.create(
            displayName: name, avatar: avatar, grade: 3, languageMode: .bilingual, voiceMode: .both,
            now: Date(timeIntervalSince1970: 1_797_000_000), id: id
        )
    }

    @Test func noFileIsEmpty() throws {
        let dir = Self.temp()
        defer { try? FileManager.default.removeItem(at: dir) }
        let library = try ProfileLibraryStore(directory: dir).load()
        #expect(library.isEmpty)
        #expect(library.active == nil)
    }

    /// A18: the profile of a build before SK-182 becomes the only one and the one in use, same id;
    /// `profiles.json` is written and the old file removed; a second load reads the new file.
    @Test func upgradesTheOldFile() throws {
        let dir = Self.temp()
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = ProfileLibraryStore(directory: dir)
        let minh = try Self.make("Minh")
        try store.legacy.save(minh)

        let library = try store.load()
        #expect(library.profiles == [minh])
        #expect(library.activeId == minh.id)
        #expect(FileManager.default.fileExists(atPath: store.fileURL.path))
        #expect(!FileManager.default.fileExists(atPath: store.legacy.fileURL.path))
        #expect(try store.load() == library)
    }

    /// A crash after the new file was written but before the old one went: the new file wins and
    /// the old one is removed.
    @Test func newFileWinsOverALeftOldFile() throws {
        let dir = Self.temp()
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = ProfileLibraryStore(directory: dir)
        let minh = try Self.make("Minh")
        let su = try Self.make("Su", avatar: "meo")
        try store.save(ProfileLibrary(profiles: [minh, su], activeId: su.id))
        try store.legacy.save(minh)
        let library = try store.load()
        #expect(library.profiles.map(\.displayName) == ["Minh", "Su"])
        #expect(library.active == su)
        #expect(!FileManager.default.fileExists(atPath: store.legacy.fileURL.path))
    }

    @Test func addSwitchAndSurviveARelaunch() throws {
        let dir = Self.temp()
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = ProfileLibraryStore(directory: dir)
        let minh = try Self.make("Minh")
        let su = try Self.make("Su", avatar: "meo")
        var library = ProfileLibrary()
        library.add(minh, makeActive: false)
        #expect(library.active == minh, "the first profile is the one in use")
        library.add(su, makeActive: false)
        #expect(library.active == minh)
        let switched = library.setActive(su.id)
        let unknown = library.setActive(UUID())
        #expect(switched)
        #expect(!unknown)
        try store.save(library)
        let read = try store.load()
        #expect(read.profiles == [minh, su])
        #expect(read.active == su)

        var renamed = su
        renamed.languageMode = .viFirst
        library.add(renamed, makeActive: false)
        #expect(library.count == 2, "same id replaces in place")
        #expect(library.profile(id: su.id)?.languageMode == .viFirst)
        let ghost = library.update(try Self.make("Ghost"))
        #expect(!ghost)
    }

    /// An `active_id` that names no profile falls back to the first one.
    @Test func unknownActiveFallsBackToTheFirst() throws {
        let minh = try Self.make("Minh")
        let data = try ProfileLibraryStore.encode(ProfileLibrary(profiles: [minh]))
        var json = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
        json["active_id"] = UUID().uuidString.lowercased()
        let decoded = try JSONDecoder().decode(ProfileLibrary.self, from: JSONSerialization.data(withJSONObject: json))
        #expect(decoded.active == minh)
        #expect((json["version"] as? Int) == ProfileLibrary.currentVersion)
    }

    /// A file that does not decode throws; quarantine keeps it aside (new file, then old file).
    @Test func brokenFilesAreKeptAside() throws {
        let dir = Self.temp()
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = ProfileLibraryStore(directory: dir)
        try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        try Data("not json".utf8).write(to: store.legacy.fileURL)
        #expect(throws: (any Error).self) { try store.load() }
        let keptOld = try #require(try store.quarantineCorruptFile())
        #expect(keptOld.lastPathComponent.hasPrefix("child_profile.json.corrupt-"))
        #expect(try store.load().isEmpty)

        try Data("not json".utf8).write(to: store.fileURL)
        #expect(throws: (any Error).self) { try store.load() }
        let keptNew = try #require(try store.quarantineCorruptFile())
        #expect(keptNew.lastPathComponent.hasPrefix("profiles.json.corrupt-"))
    }

    @Test func deleteRemovesBothFiles() throws {
        let dir = Self.temp()
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = ProfileLibraryStore(directory: dir)
        try store.save(ProfileLibrary(profiles: [try Self.make("Minh")]))
        try store.legacy.save(try Self.make("Old"))
        try store.delete()
        #expect(!FileManager.default.fileExists(atPath: store.fileURL.path))
        #expect(!FileManager.default.fileExists(atPath: store.legacy.fileURL.path))
        try store.delete() // nothing there: no error
    }
}
