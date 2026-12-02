import ContentModel
import Foundation
import Testing
@testable import ContentKit

/// The lesson thumbnails of the Topic list (designer `topic-lessons-spec.md` 2.4, 30/11).
///
/// The built-pack checks compare with `design/play-ui/export/topic-thumbs/check-coverage.py` on
/// `content/.build/pack` (manifest 29/11), first 12 hex of each hash; they are skipped on a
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

    static let expected: [String: [String?]] = [
        // Explorer: lesson 6 takes its second picture (its first is lesson 1's); lesson 7 has
        // `cover_image: learn.explore.explore_insects` (30/11), which the script does not read.
        "goi-ten-va-nhom-dong-vat": ["087491ac620d", "f5157ee490c6", "9d9bfed10602", "1d69407e5f44",
                                     "502c30077eb3", "4cc6b5d1005b", "23d0206e72cd", "8c491436c28b"],
        "thoi-tiet-va-cac-mua": ["ca905aef1a0f", "89c1ca28d9a8", "c93817691689", "bf096dc2d278",
                                 "f471637ea4ae", "90e8bdedb978"],
        "noi-song-tren-trai-dat": ["03cb461e6a2a", "a6168eb0141c", "b6d327fec400", "ae7dab5edfe1",
                                   "c1952d26fcbc", "581444bec842", "d9db7ebecd3e", "119cde94537b"],
        // Discoverer: lesson 6 moves to an unused picture; lesson 8 has
        // `cover_image: learn.explore.explore_two_kinds` (30/11).
        "he-mat-troi": ["a3eec516dd31", "8307296b0de6", "4147672ed79a", "736e1c39bd09",
                        "a8d098cb2cdd", "c5a4b3bb4747", "1d3dc082cb5b", "aac28cfb0e71"],
        "dai-duong": ["8ce08468b100", "0f36b435de06", "0f1dcbadbb5b", "59a496743cb6",
                      "58614fe64ac7", "56c5ad3a418d", "f9ca1d0f3cee", "39ea152964db"],
    ]

    @Test(.enabled(if: TestPack.builtPack != nil)) func builtPackMatchesTheDesignerScript() async throws {
        let root = try #require(TestPack.builtPack)
        let pack = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: nil)
        for (slug, expected) in Self.expected {
            let topic = try #require(pack.library.topics.first { $0.topic.slug == slug }, "\(slug)")
            let covers = LessonCovers.covers(for: topic.lessons, isPicture: pack.hasImage)
            let got = topic.lessons.map { covers[$0.id].map { String($0.prefix(12)) } }
            #expect(got == expected, "\(slug)")
        }
    }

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
