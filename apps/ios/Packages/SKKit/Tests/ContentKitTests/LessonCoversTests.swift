import ContentModel
import Foundation
import Testing
@testable import ContentKit

/// The lesson thumbnails of the Topic list (designer `topic-lessons-spec.md` 2.4, 30/11).
///
/// The built-pack checks compare with the rule of `design/play-ui/export/topic-thumbs/check-coverage.py`
/// on `content/.build/pack`, every topic, without a pinned table (SK-132); they are skipped on a
/// machine without the pack (it is not in git).
@Suite struct LessonCoversTests {
    // MARK: The rule on plain inputs

    @Test func firstPictureNotTakenByAnEarlierLesson() {
        let picks = LessonCovers.pick([
            .init(candidates: ["a", "b"]),
            .init(candidates: ["a", "c"]),
            .init(candidates: ["a", "c", "d"]),
        ])
        #expect(picks == ["a", "c", "d"])
    }

    @Test func allTakenFallsBackToTheFirst() {
        let picks = LessonCovers.pick([
            .init(candidates: ["a"]),
            .init(candidates: ["a"]),
        ])
        #expect(picks == ["a", "a"])
    }

    @Test func noPictureIsNil() {
        #expect(LessonCovers.pick([.init(candidates: []), .init(candidates: ["a"])]) == [nil, "a"])
    }

    @Test func coverImageWinsAndCountsAsTaken() {
        let picks = LessonCovers.pick([
            .init(cover: "z", candidates: ["a"]),
            .init(candidates: ["z", "a"]),
        ])
        #expect(picks == ["z", "a"])
    }

    // MARK: Lessons

    /// Học of the schema fixture: groups' pictures in order. `cover_image` decodes when there and
    /// is optional; a malformed one is ignored, never an error.
    @Test func candidatesAndCoverImageOfAFixtureLesson() throws {
        let url = ContentLibraryTests.fixturesValid
            .appendingPathComponent("discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json")
        let data = try Data(contentsOf: url)
        let lesson = try ContentDecoder().decodeLesson(from: data)
        #expect(lesson.coverImage == nil)
        let groups = lesson.learn.compactMap { block -> [AssetHash]? in
            if case .exploreGroups(let g) = block { return g.groups.compactMap { $0.image?.asset } }
            return nil
        }.flatMap { $0 }
        #expect(LessonCovers.candidates(of: lesson) == groups)

        let hash = String(repeating: "ab", count: 32)
        var json = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
        json["cover_image"] = ["asset": hash, "alt": ["en": "x", "vi": "x"]]
        let withCover = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: json))
        #expect(withCover.coverImage == hash)
        #expect(LessonCovers.covers(for: [withCover])[withCover.id] == hash)
        // A cover the pack cannot draw is not used.
        #expect(LessonCovers.covers(for: [withCover], isPicture: { $0 != hash })[withCover.id] != hash)

        json["cover_image"] = "not an object"
        let malformed = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: json))
        #expect(malformed.coverImage == nil)
    }

    // MARK: Built pack vs check-coverage.py

    /// The designer's rule run on the topic files as plain JSON, the way
    /// `design/play-ui/export/topic-thumbs/check-coverage.py` reads them, not on decoded lessons.
    ///
    /// SK-132 (08/12): until then the test held the script's picks for five topics as hash
    /// prefixes. SK-120 re-encoded every picture as WebP, so every hash changed while the picks
    /// did not (tester 07/12), and lot SK-125 rewrites topics one by one. The script's rule is
    /// written again here and both sides read the hashes of whatever pack is built, on every topic:
    /// nothing depends on how a picture is encoded or on one pack's content.
    struct DesignerScript {
        /// `IMG` of the script: a hash is a picture when its file in `assets/` has one of these.
        static let pictureExtensions: Set<String> = ["jpg", "jpeg", "png", "webp"]

        let pictures: Set<String>
        /// Lesson objects of every topic file of the manifest, by lowercased id.
        let lessons: [String: [String: Any]]

        init(root: URL) throws {
            let files = try FileManager.default.contentsOfDirectory(atPath: root.appendingPathComponent("assets").path)
            pictures = Set(files.compactMap { (file: String) -> String? in
                let parts = file.split(separator: ".")
                guard parts.count == 2, Self.pictureExtensions.contains(String(parts[1])) else { return nil }
                return String(parts[0])
            })
            func object(_ url: URL) throws -> [String: Any] {
                try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any], "\(url.path)")
            }
            let manifest = try object(root.appendingPathComponent("catalog/v1/manifest.json"))
            var lessons: [String: [String: Any]] = [:]
            for entry in try #require(manifest["topics"] as? [[String: Any]], "manifest topics") {
                let file = try object(root.appendingPathComponent(try #require(entry["path"] as? String, "topic path")))
                for lesson in file["lessons"] as? [[String: Any]] ?? [] {
                    let id = try #require(lesson["id"] as? String, "lesson id").lowercased()
                    lessons[id] = lesson
                }
            }
            self.lessons = lessons
        }

        func isPicture(_ value: Any?) -> String? {
            guard let hash = value as? String, pictures.contains(hash) else { return nil }
            return hash
        }

        /// `learn_images`: block by block, the groups' `image.asset` first, then every other
        /// `asset` of the block depth first, never under `audio` or `groups`. The script walks
        /// keys in file order; `JSONSerialization` keeps none, so keys go in name order here. In
        /// the pack's blocks only `read_passage` has pictures under two keys, `paragraphs` and
        /// `stop_and_think`, and name order is their file order.
        func learnImages(_ lesson: [String: Any]) -> [String] {
            var out: [String] = []
            func walk(_ value: Any) {
                if let object = value as? [String: Any] {
                    if let hash = isPicture(object["asset"]) { out.append(hash) }
                    for key in object.keys.sorted() where key != "audio" && key != "groups" {
                        walk(object[key]!)
                    }
                } else if let array = value as? [Any] {
                    for element in array { walk(element) }
                }
            }
            for block in lesson["learn"] as? [[String: Any]] ?? [] {
                for group in block["groups"] as? [[String: Any]] ?? [] {
                    if let hash = isPicture((group["image"] as? [String: Any])?["asset"]) { out.append(hash) }
                }
                walk(block)
            }
            return out
        }

        /// The script's pick over `ids` in list order, plus step 1 of the spec (2.4 step 4) that the
        /// script does not read: a `cover_image` that is a picture wins and counts as taken.
        func picks(for ids: [UUID]) throws -> [String?] {
            var used = Set<String>()
            return try ids.map { (id: UUID) throws -> String? in
                let lesson = try #require(lessons[id.uuidString.lowercased()], "\(id) in the topic files")
                let images = learnImages(lesson)
                let pick = isPicture((lesson["cover_image"] as? [String: Any])?["asset"])
                    ?? images.first { !used.contains($0) }
                    ?? images.first
                if let pick { used.insert(pick) }
                return pick
            }
        }
    }

    /// Every topic the library shows: the app's covers equal the designer's rule on the same
    /// lessons. The script walks every lesson of a topic file; the Topic list shows only the
    /// lessons the library has (archived and sensitive ones left out), so both sides take those,
    /// in list order. `builtPackHasAThumbnailForEveryShownLesson` makes sure the picks are not
    /// all `nil`.
    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackMatchesTheDesignerScript() async throws {
        let root = try #require(TestPack.builtPack)
        let pack = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: nil)
        let script = try DesignerScript(root: root)
        var lessons = 0
        var moved = 0
        var covered = 0
        for topic in pack.library.topics {
            let covers = LessonCovers.covers(for: topic.lessons, isPicture: pack.hasImage)
            let expected = try script.picks(for: topic.lessons.map(\.id))
            var differ: [String] = []
            for (lesson, rule) in zip(topic.lessons, expected) {
                let app = covers[lesson.id]
                if app != rule {
                    differ.append("lesson \(lesson.order): app \(Self.short(app)), rule \(Self.short(rule))")
                }
                if let rule, rule == lesson.coverImage {
                    covered += 1
                } else if let rule, script.learnImages(script.lessons[lesson.id.uuidString.lowercased()] ?? [:]).first != rule {
                    moved += 1
                }
            }
            #expect(differ.isEmpty, "\(topic.topic.slug): \(differ)")
            lessons += topic.lessons.count
        }
        #expect(lessons > 0)
        print("LessonCoversTests: \(lessons) lessons of \(pack.library.topics.count) topics; \(covered) by cover_image, \(moved) on a later picture (the first was taken)")
    }

    static func short(_ hash: AssetHash?) -> String { hash.map { String($0.prefix(12)) } ?? "nil" }

    /// Every lesson of every topic the library shows has a thumbnail (the designer's count:
    /// Explorer 64/64; Discoverer 76/78, the two without being Ăn uống lành mạnh, archived).
    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackHasAThumbnailForEveryShownLesson() async throws {
        let root = try #require(TestPack.builtPack)
        let pack = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: nil)
        var missing: [String] = []
        for topic in pack.library.topics {
            let covers = LessonCovers.covers(for: topic.lessons, isPicture: pack.hasImage)
            for lesson in topic.lessons where covers[lesson.id] == nil {
                missing.append("\(topic.topic.slug) \(lesson.order)")
            }
        }
        #expect(missing.isEmpty, "\(missing)")
    }
}
