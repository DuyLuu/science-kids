import Foundation
import Testing
@testable import ContentModel

/// SK-071: the `sort_into_groups` play block, as `block.schema.json` has it (dev 27/11: `$defs`
/// `SortIntoGroups`, `SortGroup`, `SortItem`, `SortMessages`).
@Suite struct SortIntoGroupsModelTests {
    static let json = """
    {
      "id": "00000000-0000-4000-8000-0000000007a3", "key": "sort", "type": "sort_into_groups", "version": 1,
      "prompt": {"en": "Put each pet in its group.", "vi": "Xếp mỗi con vào nhóm của nó."},
      "groups": [
        {"key": "sort_walk", "label": {"en": "Walks", "vi": "Biết đi"}, "color": "gi_dong",
         "image": {"alt": {"en": "A buffalo walking", "vi": "Con trâu đang đi"}}},
        {"key": "sort_fly", "label": {"en": "Flies", "vi": "Biết bay"}, "color": "vang_hoe"}
      ],
      "items": [
        {"key": "sort_cat", "label": {"en": "cat", "vi": "con mèo"}, "group": "sort_walk",
         "image": {"alt": {"en": "A cat", "vi": "Con mèo"}},
         "feedback": {"en": "Look! Can a cat fly?", "vi": "Nhìn kìa! Con mèo có bay được không?"}},
        {"key": "sort_parakeet", "label": {"en": "parakeet", "vi": "vẹt"}, "group": "sort_fly"}
      ],
      "messages": {"start": {"en": "Where does each pet go?", "vi": "Mỗi con vào nhóm nào?"},
                   "done": {"en": "Great sorting!", "vi": "Giỏi quá!"}}
    }
    """

    @Test func decodesAndRoundTrips() throws {
        let block = try JSONDecoder().decode(PlayBlock.self, from: Data(Self.json.utf8))
        guard case .sortIntoGroups(let sort) = block else {
            Issue.record("decoded as \(block.type)")
            return
        }
        #expect(block.type == "sort_into_groups")
        #expect(!block.isUnknown)
        #expect(sort.groups.map(\.key) == ["sort_walk", "sort_fly"])
        #expect(sort.groups[1].image == nil, "the app reads loosely: no image is not an error")
        #expect(sort.item("sort_cat")?.feedback?.en == "Look! Can a cat fly?")
        #expect(sort.item("sort_parakeet")?.feedback == nil)
        #expect(sort.messages.done.vi == "Giỏi quá!")
        let again = try JSONDecoder().decode(PlayBlock.self, from: JSONEncoder().encode(block))
        #expect(again == block)
    }

    /// Dev's fixture `fixtures/variants/play-sort-into-groups.json`: 3 baskets, 6 cards with
    /// pictures and `feedback`, nothing skipped.
    @Test func schemaVariantFixture() throws {
        let url = Fixtures.root.appendingPathComponent("variants/play-sort-into-groups.json")
        let lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: url))
        guard case .sortIntoGroups(let sort) = lesson.play else {
            Issue.record("play decoded as \(lesson.play?.type ?? "no play")")
            return
        }
        #expect(lesson.skipped.isEmpty)
        #expect(sort.groups.count == 3)
        #expect(sort.items.count == 6)
        #expect(sort.items.allSatisfy { $0.feedback != nil && $0.image != nil })
        #expect(sort.groups.allSatisfy { $0.image != nil })
        #expect(Set(sort.items.map(\.group)).isSubset(of: Set(sort.groups.map(\.key))))
    }

    /// SK-078: the tray is gone, so a play type this build does not know (here `hotspot_image`)
    /// decodes as `.unknown` and the lesson has no Chơi step.
    @Test func unknownPlayTypeDecodesAsUnknown() throws {
        let unknown = try JSONDecoder().decode(PlayBlock.self, from: Data(#"{"type": "hotspot_image", "key": "x"}"#.utf8))
        #expect(unknown.isUnknown)
    }
}
