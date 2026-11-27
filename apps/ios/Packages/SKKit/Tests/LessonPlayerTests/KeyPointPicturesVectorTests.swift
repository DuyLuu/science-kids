import Foundation
import Testing
@testable import LessonPlayer

/// `packages/content-schema/test-vectors/key-point-pictures.json` (SK-069 mục 7), read straight
/// from the repo like the engine vectors. `KeyPointPictures` lives in `LessonPlayer`, not in
/// `LessonEngine`, so this suite cannot join `engineSuites`; it runs the same cases as
/// `content-cli` (`test/key-points.test.ts`) so the two cannot drift apart unseen.
///
/// Per case: `expected` against `match`, `derived.key_point_scores` against `scores`, and, where
/// the case pins it, `derived.key_point_warnings` against the two warnings worked out from the
/// Swift scores and the Swift order of step 3 (the app shows no warning; this only checks that
/// `validate` and the app agree on what "the best group of key point i" is).
@Suite struct KeyPointPicturesVectorTests {
    struct Case {
        let id: String
        let status: String
        let keyPoints: [String]
        let groups: [(label: String, sentence: String)]
        let expected: [Int?]
        let scores: [[Int]]?
        let noSharedWords: [Int]?
        let sameBestGroup: [[Int: [Int]]]?
    }

    nonisolated(unsafe) static let file: [String: Any] = {
        let url = Repo.find("packages/content-schema/test-vectors/key-point-pictures.json")
        let data = try! Data(contentsOf: url)
        return try! JSONSerialization.jsonObject(with: data) as! [String: Any]
    }()

    static let cases: [Case] = (file["cases"] as? [[String: Any]] ?? []).map { item in
        let input = item["input"] as? [String: Any] ?? [:]
        let groups = (input["groups"] as? [[String: Any]] ?? []).map {
            (label: $0["label"] as? String ?? "", sentence: $0["sentence"] as? String ?? "")
        }
        let derived = item["derived"] as? [String: Any]
        let warnings = derived?["key_point_warnings"] as? [String: Any]
        return Case(
            id: item["id"] as? String ?? "?",
            status: item["status"] as? String ?? "?",
            keyPoints: input["key_points"] as? [String] ?? [],
            groups: groups,
            expected: (item["expected"] as? [Any] ?? []).map { $0 as? Int },
            scores: derived?["key_point_scores"] as? [[Int]],
            noSharedWords: warnings?["no_shared_words"] as? [Int],
            sameBestGroup: (warnings?["same_best_group"] as? [[String: Any]])?.map {
                [($0["group"] as? Int ?? -1): ($0["key_points"] as? [Int] ?? [])]
            }
        )
    }

    /// `no_shared_words`: key points whose best score is under 2.
    static func noSharedWords(_ scores: [[Int]]) -> [Int] {
        scores.indices.filter { (scores[$0].max() ?? 0) < 2 }
    }

    /// `same_best_group`: groups that two key points or more aim at, the best group of key point
    /// i being the group of its first pair in step 3 (no pair, no best group).
    static func sameBestGroup(_ scores: [[Int]], groupCount: Int) -> [[Int: [Int]]] {
        var best: [Int: Int] = [:]
        for pair in KeyPointPictures.rankedPairs(scores: scores, groupCount: groupCount) where best[pair.i] == nil {
            best[pair.i] = pair.j
        }
        let byGroup = Dictionary(grouping: best.keys, by: { best[$0]! })
        return byGroup.filter { $0.value.count >= 2 }.keys.sorted().map { [$0: byGroup[$0]!.sorted()] }
    }

    @Test func theFileIsForTheApp() {
        #expect(Self.file["suite"] as? String == "key-point-pictures")
        #expect((Self.file["platforms"] as? [String] ?? []).contains("app"))
        #expect(Self.cases.count == 14, "14 cases on 27/11; a new case should be read here too")
        #expect(Self.cases.allSatisfy { $0.status == "confirmed" })
    }

    @Test(arguments: cases.map(\.id)) func vectorCase(_ id: String) throws {
        let item = try #require(Self.cases.first { $0.id == id })
        let matched = KeyPointPictures.match(keyPoints: item.keyPoints, groups: item.groups)
        #expect(matched == item.expected, "\(id): match")

        let scores = KeyPointPictures.scores(keyPoints: item.keyPoints, groups: item.groups)
        if let expected = item.scores {
            #expect(scores == expected, "\(id): key_point_scores")
        }
        if let expected = item.noSharedWords {
            #expect(Self.noSharedWords(scores) == expected, "\(id): no_shared_words")
        }
        if let expected = item.sameBestGroup {
            #expect(Self.sameBestGroup(scores, groupCount: item.groups.count) == expected, "\(id): same_best_group")
        }
    }
}
