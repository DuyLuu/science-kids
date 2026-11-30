import Foundation
import Testing
@testable import ContentModel

/// SK-080 đợt 1: `arrange_board` as dev wrote it (29/11, `block.schema.json` `ArrangeBoard`,
/// `quiz-item.schema.json` `ArrangeBoardItem`, `lesson.thinking_tool`), read from dev's fixtures
/// `fixtures/variants/play-arrange-board.json` and `quiz-arrange-board-axis.json`.
@Suite struct ArrangeBoardModelTests {
    static func lesson(_ name: String) throws -> Lesson {
        let url = Fixtures.root.appendingPathComponent("variants/\(name)")
        return try JSONDecoder().decode(Lesson.self, from: Data(contentsOf: url))
    }

    /// Chơi `row` (4 places, 4 cards, one named arrow), `thinking_tool: sequence`; `fixed` is
    /// missing, so none.
    @Test func playRowFromDevFixture() throws {
        let lesson = try Self.lesson("play-arrange-board.json")
        #expect(lesson.thinkingTool == ThinkingTool(rawValue: "sequence"))
        #expect(lesson.thinkingTool?.isKnown == true)
        guard case .arrangeBoard(let arrange)? = lesson.play else {
            Issue.record("play decoded as \(lesson.play?.type ?? "nil")")
            return
        }
        #expect(lesson.play?.type == "arrange_board")
        #expect(arrange.board.layout == .row)
        #expect(arrange.board.slots.count == 4 && arrange.board.cards.count == 4)
        #expect(arrange.board.fixed.isEmpty, "no `fixed` key: no fixed place")
        #expect(arrange.board.arrows.count == 1)
        #expect(arrange.board.arrow(into: "arrange_s2")?.label.en == "grows")
        #expect(arrange.board.bankCards.count == 4)
        #expect(arrange.board.cards.allSatisfy { $0.image != nil && $0.feedback != nil })
        #expect(arrange.messages.start.en == "Tap a card, then a box.")
        #expect(lesson.skipped.isEmpty)
    }

    /// Câu 5 `axis`: the board of the question, the ends' words; no `options`.
    @Test func quizAxisFromDevFixture() throws {
        let lesson = try Self.lesson("quiz-arrange-board-axis.json")
        let item = try #require(lesson.quiz.first { $0.format == "arrange_board" })
        guard case .arrangeBoard(let board) = item.answer else {
            Issue.record("answer decoded as \(item.format)")
            return
        }
        #expect(board.layout == .axis)
        #expect(board.axis?.ends.low.en == "Little sugar")
        #expect(board.slots.count == board.cards.count)
        #expect(lesson.skipped.isEmpty)
    }

    static let block = """
    {"id": "00000000-0000-4000-8000-000000008091", "key": "arrange", "type": "arrange_board", "version": 1,
     "prompt": {"en": "How does a frog grow?", "vi": "Ếch lớn lên thế nào?"}, "layout": "LAYOUT",
     "slots": [{"key": "s1", "answer": "eggs"}, {"key": "s2", "answer": "tadpole"}, {"key": "s3", "answer": "frog"}],
     "cards": [{"key": "eggs", "label": {"en": "Eggs", "vi": "Trứng"}},
               {"key": "tadpole", "label": {"en": "Tadpole", "vi": "Nòng nọc"}},
               {"key": "frog", "label": {"en": "Frog", "vi": "Con ếch"}}],
     "fixed": ["s1"],
     "messages": {"start": {"en": "Tap the next picture.", "vi": "Em chạm hình tiếp theo."},
                  "done": {"en": "Yes!", "vi": "Đúng rồi!"}}}
    """

    @Test func cycleWithAFixedPlaceRoundTrips() throws {
        let data = Data(Self.block.replacingOccurrences(of: "LAYOUT", with: "cycle").utf8)
        let block = try JSONDecoder().decode(PlayBlock.self, from: data)
        guard case .arrangeBoard(let arrange) = block else {
            Issue.record("decoded as \(block.type)")
            return
        }
        #expect(arrange.board.layout == .cycle)
        #expect(arrange.board.fixed == ["s1"])
        #expect(arrange.board.bankCards.map(\.key) == ["tadpole", "frog"], "the fixed place's card is not in the bank")
        let again = try JSONDecoder().decode(PlayBlock.self, from: JSONEncoder().encode(block))
        #expect(again == block)
    }

    /// Dev decision 6: a layout this build does not draw (đợt 2 `tree`) makes the block unknown,
    /// like an unknown `type`; the lesson skips Chơi and lists it.
    @Test func unknownLayoutIsAnUnknownBlock() throws {
        let data = Data(Self.block.replacingOccurrences(of: "LAYOUT", with: "tree").utf8)
        let block = try JSONDecoder().decode(PlayBlock.self, from: data)
        #expect(block.isUnknown)
        #expect(block.type == "arrange_board")
        #expect(block.id?.uuidString.lowercased() == "00000000-0000-4000-8000-000000008091")
    }

    /// A question with an unknown layout is dropped like an unknown format.
    @Test func unknownLayoutQuestionIsUnknown() throws {
        let json = """
        {"id": "00000000-0000-4000-8000-000000008092", "key": "q5", "format": "arrange_board", "version": 1, "dok": 2,
         "prompt": {"en": "p", "vi": "p"}, "hint": {"en": "h", "vi": "h"},
         "explanation_correct": {"en": "c", "vi": "c"}, "explanation_wrong": {"en": "w", "vi": "w"},
         "layout": "venn", "slots": [], "cards": []}
        """
        let item = try JSONDecoder().decode(QuizItem.self, from: Data(json.utf8))
        #expect(item.isUnknown)
        #expect(item.format == "arrange_board")
    }
}
