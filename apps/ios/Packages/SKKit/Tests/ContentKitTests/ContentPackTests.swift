import ContentModel
import Foundation
import Testing
@testable import ContentKit

/// SK-016: `ContentPack` on a copy of a pack in the test's temporary directory.
///
/// Two packs, the same checks:
/// - **built**: a copy of `content/.build/pack` (content-cli `build`, SK-015) when it exists on
///   this machine; the tests that need it are skipped otherwise (the pack is not in git);
/// - **made**: a small pack the test writes from the schema fixtures (fake clips, real sha256),
///   so the checks run on every machine.
@Suite struct ContentPackTests {
    /// The lesson each check opens. A made pack is the schema fixture (Ăn uống lành mạnh lesson 1).
    /// SK-062: in the built pack that topic is archived (the library leaves it out), so the built
    /// pack is checked on Discoverer #1 lesson 1, *Đất và nước trên Trái Đất*.
    struct Sample: Sendable {
        let topicID: UUID
        let lessonID: UUID
        let topicSlug: String
        let topicTitleVI: String
        let lessonTitleEN: String

        static let fixture = Sample(
            topicID: UUID(uuidString: "d3a514ef-02cd-4386-a358-f01e425a10f8")!,
            lessonID: UUID(uuidString: "4b11eb40-9a47-4e5e-b4b5-bea60264ded3")!,
            topicSlug: "an-uong-lanh-manh", topicTitleVI: "Ăn uống lành mạnh", lessonTitleEN: "What does food give us?"
        )
        static let built = Sample(
            topicID: UUID(uuidString: "505bb78f-0480-4213-9fe2-9d1604859e60")!,
            lessonID: UUID(uuidString: "87429abc-33e3-403c-a228-4d4510da6e53")!,
            topicSlug: "be-mat-trai-dat", topicTitleVI: "Bề mặt Trái Đất: núi lửa, động đất, đại dương",
            lessonTitleEN: "Land and water on Earth"
        )
    }

    // MARK: Criterion 1: a good pack opens

    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackOpens() async throws {
        let pack = try TestPack.copyOfBuiltPack()
        defer { pack.remove() }
        try await Self.expectOpens(pack.root, .built)
    }

    @Test func madePackOpens() async throws {
        let pack = try TestPack.made()
        defer { pack.remove() }
        try await Self.expectOpens(pack.root, .fixture)
    }

    /// SK-062: Ăn uống lành mạnh is archived in `content/`: a built pack that still has it as a
    /// topic keeps it out of the library (it is never shown).
    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackShowsNoArchivedTopic() async throws {
        let pack = try TestPack.copyOfBuiltPack()
        defer { pack.remove() }
        let opened = try await ContentPack.load(from: DirectoryPackSource(root: pack.root), appVersion: nil)
        #expect(opened.library.topic(id: Sample.fixture.topicID) == nil)
        #expect(opened.library.lesson(id: Sample.fixture.lessonID) == nil)
    }

    /// SK-102 / SK-095 (lượt 6, pack `3d5e5f925b61`): every lesson of every `pack.json` in the
    /// built pack decodes with the Swift model, nothing dropped (`skipped` empty: no block or quiz
    /// format this app cannot render), and the library holds each one that is not archived or
    /// sensitive. `ContentPack` itself only logs a lesson that does not decode, so `rejected`
    /// alone would not catch it. Scientist #1 (8 lessons), Discoverer #11 (9), Scientist #2 (8,
    /// SK-103), Discoverer #12 (8, SK-096), Scientist #3 (7, SK-104) and Discoverer #13 (7, SK-097)
    /// by name.
    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackEveryLessonDecodes() async throws {
        let root = try #require(TestPack.builtPack)
        let opened = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: MarketingVersion.current)
        #expect(opened.rejected.isEmpty, "\(opened.rejected)")
        let decoder = ContentDecoder()
        var decoded = 0
        var failures: [String] = []
        for entry in opened.manifest.topics {
            let data = try Data(contentsOf: root.appendingPathComponent(entry.path))
            let object = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any], "\(entry.path)")
            let topicObject = object["topic"] as? [String: Any] ?? [:]
            let topicHidden = topicObject["archived"] as? Bool == true || topicObject["sensitive"] as? Bool == true
            for (index, raw) in (object["lessons"] as? [Any] ?? []).enumerated() {
                let place = "\(entry.slug) /lessons/\(index)"
                do {
                    let lesson = try decoder.decodeLesson(from: JSONSerialization.data(withJSONObject: raw))
                    decoded += 1
                    if !lesson.skipped.isEmpty { failures.append("\(place) \(lesson.slug): dropped \(lesson.skipped)") }
                    if !topicHidden, !lesson.archived, !lesson.sensitive, opened.library.lesson(id: lesson.id) == nil {
                        failures.append("\(place) \(lesson.slug): not in the library")
                    }
                } catch {
                    failures.append("\(place): \(error)")
                }
            }
        }
        #expect(failures.isEmpty, "\(failures.joined(separator: "\n"))")
        #expect(decoded > 0)
        let scientist1 = try #require(opened.manifest.topics.first { $0.slug == "he-mat-troi-va-trong-luc" }, "SK-102 topic in the pack")
        #expect(opened.library.topic(id: scientist1.id)?.lessons.count == 8, "Scientist #1: 8 lessons (SK-102)")
        let plants = try #require(opened.manifest.topics.first { $0.slug == "cay-song-the-nao" }, "SK-095 topic in the pack")
        #expect(opened.library.topic(id: plants.id)?.lessons.count == 9, "Discoverer #11: 9 lessons (SK-095)")
        // SK-110 (lượt 10, 06/12) pack `8c007520b447`: 34 topics, 239 lessons with Scientist #9
        // (a floor, the pack grows); was 33 / 231 (SK-109, lượt 9 pack `7880853e65ce`), 32 / 225
        // (SK-108 `cc7854f05ce4`), 31 / 218 (SK-107).
        #expect(opened.manifest.topics.count >= 34, "at least 34 topics in the pack")
        #expect(decoded >= 239, "at least 239 lessons decoded")
        let scientist2 = try #require(opened.manifest.topics.first { $0.slug == "cac-vi-sao-va-vu-tru" }, "SK-103 topic in the pack")
        #expect(opened.library.topic(id: scientist2.id)?.lessons.count == 8, "Scientist #2: 8 lessons (SK-103)")
        let light = try #require(opened.manifest.topics.first { $0.slug == "anh-sang-bong-va-cau-vong" }, "SK-096 topic in the pack")
        #expect(opened.library.topic(id: light.id)?.lessons.count == 8, "Discoverer #12: 8 lessons (SK-096)")
        let scientist3 = try #require(opened.manifest.topics.first { $0.slug == "trai-dat-chuyen-dong" }, "SK-104 topic in the pack")
        #expect(opened.library.topic(id: scientist3.id)?.lessons.count == 7, "Scientist #3: 7 lessons (SK-104)")
        let sound = try #require(opened.manifest.topics.first { $0.slug == "am-thanh-quanh-ta" }, "SK-097 topic in the pack")
        #expect(opened.library.topic(id: sound.id)?.lessons.count == 7, "Discoverer #13: 7 lessons (SK-097)")
        let scientist4 = try #require(opened.manifest.topics.first { $0.slug == "khi-hau-tren-trai-dat" }, "SK-105 topic in the pack")
        #expect(opened.library.topic(id: scientist4.id)?.lessons.count == 7, "Scientist #4: 7 lessons (SK-105)")
        let nature = try #require(opened.manifest.topics.first { $0.slug == "bao-ve-thien-nhien" }, "SK-098 topic in the pack")
        #expect(opened.library.topic(id: nature.id)?.lessons.count == 6, "Discoverer #14: 6 lessons (SK-098)")
        let scientist5 = try #require(opened.manifest.topics.first { $0.slug == "vong-doi-va-sinh-san" }, "SK-106 topic in the pack")
        #expect(opened.library.topic(id: scientist5.id)?.lessons.count == 8, "Scientist #7: 8 lessons (SK-106)")
        let scientist6 = try #require(opened.manifest.topics.first { $0.slug == "da-dang-su-song" }, "SK-107 topic in the pack")
        #expect(opened.library.topic(id: scientist6.id)?.lessons.count == 8, "Scientist #8: 8 lessons (SK-107)")
        let scientist7 = try #require(opened.manifest.topics.first { $0.slug == "lich-su-trai-dat-va-su-song" }, "SK-108 topic in the pack")
        #expect(opened.library.topic(id: scientist7.id)?.lessons.count == 7, "Scientist #5: 7 lessons (SK-108)")
        let scientist8 = try #require(opened.manifest.topics.first { $0.slug == "di-truyen-va-thich-nghi" }, "SK-109 topic in the pack")
        #expect(opened.library.topic(id: scientist8.id)?.lessons.count == 6, "Scientist #6: 6 lessons (SK-109)")
        let scientist9 = try #require(opened.manifest.topics.first { $0.slug == "trai-dat-dang-nong-len" }, "SK-110 topic in the pack")
        #expect(opened.library.topic(id: scientist9.id)?.lessons.count == 8, "Scientist #9: 8 lessons (SK-110)")
    }

    /// SK-117 (lượt 10, 06/12, pack `8c007520b447`): every Discoverer lesson that is shown (topic and
    /// lesson not archived or sensitive) plays the new Chơi (`sort_into_groups` or `arrange_board`);
    /// none is left on the old `build_tray`. 97 lessons at least (a floor, the pack grows).
    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackDiscovererHasNoBuildTray() async throws {
        let root = try #require(TestPack.builtPack)
        let opened = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: MarketingVersion.current)
        var shown = 0
        var trays: [String] = []
        var playTypes: [String: Int] = [:]
        for entry in opened.manifest.topics {
            let data = try Data(contentsOf: root.appendingPathComponent(entry.path))
            let object = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any], "\(entry.path)")
            let topicObject = object["topic"] as? [String: Any] ?? [:]
            guard topicObject["age_group"] as? String == "discoverer" else { continue }
            if topicObject["archived"] as? Bool == true || topicObject["sensitive"] as? Bool == true { continue }
            for raw in object["lessons"] as? [[String: Any]] ?? [] {
                if raw["archived"] as? Bool == true || raw["sensitive"] as? Bool == true { continue }
                shown += 1
                let play = raw["play"] as? [String: Any] ?? [:]
                let type = play["type"] as? String ?? "none"
                playTypes[type, default: 0] += 1
                if type == "build_tray" || type == "none" { trays.append("\(entry.slug)/\(raw["slug"] as? String ?? "?"): \(type)") }
            }
        }
        #expect(shown >= 97, "at least 97 Discoverer lessons shown, found \(shown) \(playTypes)")
        #expect(trays.isEmpty, "Discoverer lessons without the new Chơi:\n\(trays.joined(separator: "\n"))")
        #expect(Set(playTypes.keys).isSubset(of: ["sort_into_groups", "arrange_board"]), "\(playTypes)")
    }

    static func expectOpens(_ root: URL, _ sample: Sample) async throws {
        // E4 30/11: the pack `68a72d33ba4c` needs app 0.3.0 (SK-080 `arrange_board`). SK-101: the pack
        // `2159434a3473` is built with `--min-app-version 0.4.0` (Scientist blocks), the app's version;
        // lượt 6 pack `3d5e5f925b61` (SK-102 Scientist #1, SK-095 Discoverer #11) the same.
        let pack = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: MarketingVersion.current)
        #expect(pack.rejected.isEmpty, "\(pack.rejected)")
        let topic = try #require(pack.library.topic(id: sample.topicID))
        #expect(topic.topic.title.vi == sample.topicTitleVI)
        // Lesson 1 first; the built pack holds the topic's other lessons too.
        #expect(topic.lessons.first?.id == sample.lessonID)
        #expect(pack.library.lesson(id: sample.lessonID)?.lesson.title.en == sample.lessonTitleEN)
        #expect(pack.topicVersion(for: sample.topicID) == pack.manifest.topics.first { $0.id == sample.topicID }?.version)
        // Rules of the manifest, the shape of content/rules.json.
        let rules = try #require(pack.rulesData)
        let object = try #require(try JSONSerialization.jsonObject(with: rules) as? [String: Any])
        #expect(object["discoverer"] != nil)
        // Every clip of the lesson title opens and is what its name says.
        let hash = try #require(topic.lessons.first?.title.audio?.en)
        let clip = try await pack.assetData(for: hash)
        #expect(ContentPack.sha256Hex(clip) == hash)
        let url = try await pack.assetURL(for: hash)
        #expect(url.lastPathComponent.hasPrefix(hash))
    }

    // MARK: Criterion 2: one byte of a clip changed → that asset is refused

    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackRefusesAChangedClip() async throws {
        let pack = try TestPack.copyOfBuiltPack()
        defer { pack.remove() }
        try await Self.expectChangedClipRefused(pack.root, .built)
    }

    @Test func madePackRefusesAChangedClip() async throws {
        let pack = try TestPack.made()
        defer { pack.remove() }
        try await Self.expectChangedClipRefused(pack.root, .fixture)
    }

    static func expectChangedClipRefused(_ root: URL, _ sample: Sample) async throws {
        let source = DirectoryPackSource(root: root)
        let before = try await ContentPack.load(from: source, appVersion: nil)
        let lesson = try #require(before.library.lesson(id: sample.lessonID)?.lesson)
        let changed = try #require(lesson.title.audio?.en)
        let other = try #require(lesson.objective.audio?.en)
        #expect(changed != other)
        let entry = try #require(before.manifest.assets.first { $0.sha256 == changed })
        try TestPack.flipOneByte(of: root.appendingPathComponent(entry.path))

        let pack = try await ContentPack.load(from: source, appVersion: nil)
        // The topic still opens: only the asset is refused, when it is asked for.
        #expect(pack.rejected.isEmpty)
        #expect(pack.library.topic(id: sample.topicID) != nil)
        do {
            _ = try await pack.assetData(for: changed)
            Issue.record("a changed clip was accepted")
        } catch {
            guard case .mismatch(let path, let expectedSize, let actualSize, let expectedSHA, let actualSHA) = error else {
                Issue.record("expected .mismatch, got \(error)")
                return
            }
            #expect(path == entry.path)
            #expect(expectedSize == actualSize, "one byte changed, same size")
            #expect(expectedSHA == changed)
            #expect(actualSHA != changed)
            #expect(error.description.contains("sha256"), "\(error.description)")
        }
        await #expect(throws: ContentPackError.self) { _ = try await pack.assetURL(for: changed) }
        // The other clips are still served.
        let fine = try await pack.assetData(for: other)
        #expect(ContentPack.sha256Hex(fine) == other)
    }

    // MARK: Criterion 3: pack.json changed → the whole topic is refused, with a clear error

    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackRefusesAChangedPackJSON() async throws {
        let pack = try TestPack.copyOfBuiltPack()
        defer { pack.remove() }
        try await Self.expectChangedPackJSONRefused(pack.root, .built)
    }

    @Test func madePackRefusesAChangedPackJSON() async throws {
        let pack = try TestPack.made()
        defer { pack.remove() }
        try await Self.expectChangedPackJSONRefused(pack.root, .fixture)
    }

    static func expectChangedPackJSONRefused(_ root: URL, _ sample: Sample) async throws {
        let source = DirectoryPackSource(root: root)
        // The sample topic by id: the built pack holds more topics, in any order.
        let entry = try #require(try await ContentPack.load(from: source, appVersion: nil).manifest.topics.first { $0.id == sample.topicID })
        try TestPack.flipOneByte(of: root.appendingPathComponent(entry.path))

        let pack = try await ContentPack.load(from: source, appVersion: nil)
        // The built pack has more than one topic: only the changed one is left out.
        #expect(pack.library.topic(id: entry.id) == nil, "no lesson of a changed pack.json opens")
        #expect(pack.library.lesson(id: sample.lessonID) == nil)
        let rejected = try #require(pack.rejected.first)
        #expect(pack.rejected.count == 1)
        #expect(rejected.topicID == sample.topicID)
        guard case .mismatch(let path, _, _, let expectedSHA, let actualSHA) = rejected.error else {
            Issue.record("expected .mismatch, got \(rejected.error)")
            return
        }
        #expect(path == entry.path)
        #expect(expectedSHA == entry.sha256)
        #expect(actualSHA != entry.sha256)
        // The error says which file, and what does not match.
        #expect(rejected.description.contains(sample.topicSlug), "\(rejected)")
        #expect(rejected.description.contains("pack.json"), "\(rejected)")
        #expect(rejected.description.contains("sha256"), "\(rejected)")

        // A byte added (size differs) is caught too, by its size.
        let made = try TestPack.made()
        defer { made.remove() }
        let madeEntry = try #require(try await ContentPack.load(from: DirectoryPackSource(root: made.root), appVersion: nil).manifest.topics.first)
        let file = made.root.appendingPathComponent(madeEntry.path)
        try (try Data(contentsOf: file) + Data(" ".utf8)).write(to: file)
        let grown = try await ContentPack.load(from: DirectoryPackSource(root: made.root), appVersion: nil)
        #expect(grown.rejected.first?.description.contains("size") == true, "\(grown.rejected)")
    }

    // MARK: Other refusals

    @Test func unreadableManifestThrows() async throws {
        let pack = try TestPack.made()
        defer { pack.remove() }
        try Data("{ not json".utf8).write(to: pack.root.appendingPathComponent(PackManifest.path))
        await #expect(throws: ContentPackError.self) {
            _ = try await ContentPack.load(from: DirectoryPackSource(root: pack.root), appVersion: nil)
        }
    }

    @Test func missingManifestThrows() async throws {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent("ContentPackTests-\(UUID().uuidString)")
        do {
            _ = try await ContentPack.load(from: DirectoryPackSource(root: dir), appVersion: nil)
            Issue.record("loaded a pack with no manifest")
        } catch {
            #expect(error == .missingFile(path: PackManifest.path))
        }
    }

    @Test func newerSchemaThrows() async throws {
        let pack = try TestPack.made(manifestEdit: { $0["schema_version"] = 2 })
        defer { pack.remove() }
        do {
            _ = try await ContentPack.load(from: DirectoryPackSource(root: pack.root), appVersion: nil)
            Issue.record("loaded schema_version 2")
        } catch {
            #expect(error == .unsupportedSchema(path: PackManifest.path, found: 2))
        }
    }

    /// `min_app_version` above the app: the topic waits for an update; the rest of the pack opens.
    @Test func topicForANewerAppIsLeftOut() async throws {
        let pack = try TestPack.made(topicEdit: { $0["min_app_version"] = "9.0.0" })
        defer { pack.remove() }
        let opened = try await ContentPack.load(from: DirectoryPackSource(root: pack.root), appVersion: "0.1.0")
        #expect(opened.library.topics.isEmpty)
        #expect(opened.rejected.first?.error == .appTooOld(path: opened.manifest.topics[0].path, needs: "9.0.0", app: "0.1.0"))
        let unchecked = try await ContentPack.load(from: DirectoryPackSource(root: pack.root), appVersion: nil)
        #expect(unchecked.library.topics.count == 1, "no app version, no check")
    }

    @Test func pathsStayInsideThePack() async throws {
        let source = DirectoryPackSource(root: URL(fileURLWithPath: "/tmp"))
        for path in ["../etc/passwd", "/etc/passwd", "assets//x", "assets/./x", ""] {
            do {
                _ = try await source.fileURL(for: path)
                Issue.record("accepted \(path)")
            } catch let error as ContentPackError {
                #expect(error == .badPath(path))
            }
        }
    }

    @Test func unknownAssetIsRefused() async throws {
        let pack = try TestPack.made()
        defer { pack.remove() }
        let opened = try await ContentPack.load(from: DirectoryPackSource(root: pack.root), appVersion: nil)
        let hash = String(repeating: "0", count: 64)
        #expect(!opened.hasAsset(hash))
        do {
            _ = try await opened.assetData(for: hash)
            Issue.record("served an asset the manifest does not list")
        } catch {
            #expect(error == .unknownAsset(hash))
        }
    }

    @Test func appVersions() {
        #expect(AppVersion("0.1.0")! < AppVersion("0.2.0")!)
        #expect(AppVersion("0.10.0")! > AppVersion("0.9.9")!)
        #expect(AppVersion("1")! == AppVersion("1.0.0")!)
        #expect(AppVersion("1.x") == nil)
        #expect(AppVersion("") == nil)
    }
}

/// A pack in a fresh temporary folder.
struct TestPack {
    let root: URL

    func remove() { try? FileManager.default.removeItem(at: root.deletingLastPathComponent()) }

    static func repo(_ relative: String, from file: String = #filePath) -> URL? {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent(relative)
            if FileManager.default.fileExists(atPath: candidate.path) { return candidate }
            dir.deleteLastPathComponent()
        }
        return nil
    }

    /// `content/.build/pack` when content-cli has built it on this machine.
    static let builtPack: URL? = repo("content/.build/pack/catalog/v1/manifest.json").map {
        $0.deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
    }

    static func freshDirectory() throws -> URL {
        let dir = FileManager.default.temporaryDirectory
            .appendingPathComponent("ContentPackTests-\(UUID().uuidString)")
            .appendingPathComponent("pack")
        try FileManager.default.createDirectory(at: dir.deletingLastPathComponent(), withIntermediateDirectories: true)
        return dir
    }

    static func copyOfBuiltPack() throws -> TestPack {
        let source = try #require(builtPack)
        let root = try freshDirectory()
        try FileManager.default.copyItem(at: source, to: root)
        return TestPack(root: root)
    }

    /// Changes one byte in the middle of a file (same size).
    static func flipOneByte(of url: URL) throws {
        var data = try Data(contentsOf: url)
        let index = data.count / 2
        data[index] = data[index] == 0x41 ? 0x42 : 0x41
        try data.write(to: url)
    }

    /// A picture to put in a made pack (SK-033): its bytes and the manifest's `credit` (`nil`: no
    /// `credit` key, as an old pack).
    struct Image {
        let data: Data
        let width: Int
        let height: Int
        let credit: [String: Any]?
        /// File extension in the pack (`jpg` before SK-120, `webp` from SK-120).
        var ext: String = "jpg"

        var sha256: String { ContentPack.sha256Hex(data) }
        var path: String { "assets/\(sha256).\(ext)" }
    }

    /// A pack written the way content-cli writes one (SK-015 format), from the schema fixtures:
    /// every string of the topic title, lesson title and objective gets a fake "clip" (some
    /// bytes) named by its sha256. SK-033: `images` go in as `assets/<sha256>.<ext>` (`jpg`, or `webp` SK-120), `kind:
    /// "image"`, with `width`, `height` and `credit`; `lessonEdit` points the lesson's pictures at them.
    static func made(
        images: [Image] = [],
        manifestEdit: (inout [String: Any]) -> Void = { _ in },
        topicEdit: (inout [String: Any]) -> Void = { _ in },
        lessonEdit: (inout [String: Any]) throws -> Void = { _ in }
    ) throws -> TestPack {
        let fixtures = try #require(repo("packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh"))
        var topic = try object(fixtures.appendingPathComponent("topic.json"))
        var lesson = try object(fixtures.appendingPathComponent("01-thuc-an-cho-ta-nhung-gi.json"))
        let root = try freshDirectory()
        let fm = FileManager.default
        for dir in ["catalog/v1", "topics", "assets"] {
            try fm.createDirectory(at: root.appendingPathComponent(dir), withIntermediateDirectories: true)
        }

        var assets: [[String: Any]] = []
        func clip(for text: String) throws -> String {
            let data = Data("fake m4a: \(text)".utf8)
            let hash = ContentPack.sha256Hex(data)
            let path = "assets/\(hash).m4a"
            if !fm.fileExists(atPath: root.appendingPathComponent(path).path) {
                try data.write(to: root.appendingPathComponent(path))
                assets.append(["sha256": hash, "size": data.count, "kind": "audio", "lang": "en", "path": path])
            }
            return hash
        }
        func voiced(_ spoken: Any?) throws -> [String: Any] {
            var spoken = try #require(spoken as? [String: Any])
            spoken["audio"] = ["en": try clip(for: spoken["en"] as? String ?? "")]
            return spoken
        }
        topic["title"] = try voiced(topic["title"])
        lesson["title"] = try voiced(lesson["title"])
        lesson["objective"] = try voiced(lesson["objective"])
        for image in images {
            let path = image.path
            try image.data.write(to: root.appendingPathComponent(path))
            var entry: [String: Any] = [
                "sha256": image.sha256, "size": image.data.count, "kind": "image", "path": path,
                "width": image.width, "height": image.height,
            ]
            entry["credit"] = image.credit
            assets.append(entry)
        }
        try lessonEdit(&lesson)

        let topicID = try #require(topic["id"] as? String)
        let version = "test0001"
        let packPath = "topics/\(topicID)/\(version)/pack.json"
        try fm.createDirectory(at: root.appendingPathComponent(packPath).deletingLastPathComponent(), withIntermediateDirectories: true)
        let packData = try JSONSerialization.data(
            withJSONObject: ["schema_version": 1, "topic_id": topicID, "version": version, "topic": topic, "lessons": [lesson]],
            options: [.sortedKeys]
        )
        try packData.write(to: root.appendingPathComponent(packPath))

        let rulesURL = try #require(repo("content/rules.json"))
        let rules = try object(rulesURL)
        var entry: [String: Any] = [
            "id": topicID, "slug": topic["slug"] ?? "", "age_group": topic["age_group"] ?? "", "order": topic["order"] ?? 1,
            "title": topic["title"] ?? [String: Any](), "is_free": true, "version": version, "path": packPath,
            "sha256": ContentPack.sha256Hex(packData), "size": packData.count, "min_app_version": "0.1.0",
        ]
        topicEdit(&entry)
        var manifest: [String: Any] = [
            "schema_version": 1, "generated_at": "2026-10-29T00:00:00Z", "content_version": "test",
            "topics": [entry], "rules": rules, "assets": assets,
        ]
        manifestEdit(&manifest)
        try JSONSerialization.data(withJSONObject: manifest, options: [.sortedKeys])
            .write(to: root.appendingPathComponent(PackManifest.path))
        return TestPack(root: root)
    }

    static func object(_ url: URL) throws -> [String: Any] {
        try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
    }
}
