import Foundation
import Testing
@testable import ContentModel

/// SK-101: `fixtures/variants/scientist-blocks.json` (dev 02/12): `read_passage` in `learn`,
/// `lesson.experiment` (`home_experiment`) and `lesson.open_response`.
@Suite struct ScientistBlocksTests {
    static let url = Fixtures.root.appendingPathComponent("variants/scientist-blocks.json")

    static func object() throws -> [String: Any] {
        try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any])
    }

    @Test func decodesTheThreeBlocks() throws {
        let lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: Self.url))
        #expect(lesson.skipped.isEmpty, "nothing dropped: \(lesson.skipped)")

        let read = try #require(lesson.learn.compactMap { block -> ReadPassage? in
            if case .readPassage(let read) = block { return read } else { return nil }
        }.first)
        #expect(read.paragraphs.count == 3)
        let first = read.paragraphs[0]
        #expect(first.terms.map(\.termKey) == ["energy", "nutrient"])
        // UTF-16 offsets on `text.en`, as NSRange.
        let text = first.text.en as NSString
        #expect(text.substring(with: first.terms[0].range) == "energy")
        #expect(text.substring(with: first.terms[1].range) == "nutrients")
        #expect(first.validTerms.count == 2)
        #expect(read.paragraphs[2].fact != nil)
        #expect(read.paragraphs[1].terms.isEmpty, "no `terms` key: empty")
        let stop = try #require(read.stopAndThink)
        #expect(stop.afterParagraph == 1)
        #expect(stop.options.map(\.key) == ["read_think_rice", "read_think_water"])

        let experiment = try #require(lesson.experiment)
        #expect(experiment.minutes == 10)
        #expect(experiment.materials.map(\.materialId) == ["paper", "pencil", "oil", "apple"], "dev 02/12: peanut out, oil + apple in")
        #expect(experiment.predict.options.count == 2)
        #expect(experiment.steps.count >= 3)
        #expect(experiment.steps[1].adult != nil)
        #expect(experiment.observe.options.count >= 2)

        let open = try #require(lesson.openResponse)
        #expect(open.dok == 3)
        #expect(open.points.map(\.key) == ["open_energy", "open_missing"])
        #expect(open.hints.count == 1)
        #expect(lesson.quiz.count == 6, "the open question is not a quiz item")
    }

    @Test func roundTripKeepsTheBlocks() throws {
        let lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: Self.url))
        let again = try ContentDecoder().decodeLesson(from: JSONEncoder().encode(lesson))
        #expect(again == lesson)
    }

    /// A term range outside `text.en` (or overlapping) is dropped from `validTerms`, never a crash.
    @Test func termsOutsideTheTextAreDropped() {
        let paragraph = ReadParagraph(
            key: "p", text: Spoken(en: "Earth spins.", vi: "Trái Đất quay."),
            terms: [ReadTerm(termKey: "a", start: 0, length: 5), ReadTerm(termKey: "b", start: 3, length: 4), ReadTerm(termKey: "c", start: 10, length: 9)]
        )
        #expect(paragraph.validTerms.map(\.termKey) == ["a"])
    }

    /// An `experiment` of another type, or an `open_response` this build cannot read, is left out
    /// and listed in `skipped`; the lesson still opens (older app reads newer pack, SK-009).
    @Test func unreadableBlocksAreSkipped() throws {
        var object = try Self.object()
        var experiment = try #require(object["experiment"] as? [String: Any])
        experiment["type"] = "home_experiment_v2"
        object["experiment"] = experiment
        var open = try #require(object["open_response"] as? [String: Any])
        open["points"] = "not a list"
        object["open_response"] = open
        let lesson = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
        #expect(lesson.experiment == nil)
        #expect(lesson.openResponse == nil)
        #expect(lesson.skipped.map(\.path) == ["/experiment", "/open_response"])
    }

    /// A `read_passage` with a broken paragraph is an unknown learn block (dropped, logged).
    @Test func brokenReadPassageIsUnknown() throws {
        var object = try Self.object()
        var learn = try #require(object["learn"] as? [[String: Any]])
        learn[0]["paragraphs"] = [["key": "p1"]]
        object["learn"] = learn
        let lesson = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
        #expect(!lesson.learn.contains { $0.type == "read_passage" })
        #expect(lesson.skipped.first?.path == "/learn/0")
    }

    /// A lesson without the new keys decodes as before.
    @Test func lessonWithoutScientistBlocks() throws {
        let lesson = try ContentDecoder().decodeLesson(from: Fixtures.lessonData())
        #expect(lesson.experiment == nil)
        #expect(lesson.openResponse == nil)
    }
}
