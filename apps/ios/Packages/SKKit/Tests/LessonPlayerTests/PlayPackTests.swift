import ContentKit
import ContentModel
import Foundation
import LessonEngine
import Testing
@testable import LessonPlayer

/// SK-078 (Duy 28/11): the meal tray left the pack. On the built pack (`content/.build/pack`)
/// every lesson either has no `play` (Học → Quiz) or plays baskets (`sort_into_groups`) or a board
/// (`arrange_board`); nothing decodes as `.unknown`. Replaces the tray checks of SK-047 and
/// SK-072 (`PlayTrayPackTests`).
///
/// SK-132 (08/12): since SK-117 every lesson of the pack has a game, so the pack no longer has a
/// lesson without `play`. The Học → Quiz path is checked on a copy of a pack lesson with its
/// `play` key taken out (`droppingPlay`), not on whatever the pack happens to hold.
@MainActor
@Suite struct PlayPackTests {
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func everyLessonHasBasketsOrNoPlay() async throws {
        let library = try await EmbeddedPack.library()
        var withoutPlay = 0
        var baskets: [String] = []
        var unknown: [String] = []
        var boards: [String] = []
        var unplayable: [String] = []
        for topic in library.topics {
            for lesson in topic.lessons {
                let name = "\(topic.topic.slug)/\(lesson.slug)"
                switch lesson.play {
                case nil: withoutPlay += 1
                case .sortIntoGroups(let block):
                    baskets.append(name)
                    // SK-132: a card with no basket would skip Chơi without a word (`isPlayable`);
                    // `validate` refuses it, so no basket game of the pack may be one.
                    if !block.isPlayable { unplayable.append(name) }
                // SK-080: a board is a game this build plays too (packs from 0.3.0 on).
                // `ArrangeFitTests` checks every board of the pack plays.
                case .arrangeBoard: boards.append(name)
                case .unknown(let type, _): unknown.append("\(name): \(type)")
                }
            }
        }
        print("PlayPackTests: \(withoutPlay) lessons without play, \(baskets.count) with baskets, \(boards.count) with a board")
        #expect(unknown.isEmpty, "\(unknown)")
        #expect(unplayable.isEmpty, "\(unplayable)")
        // SK-078 left baskets only in Explorer #1 (8 lessons); E4 30/11 (pack `68a72d33ba4c`): #1
        // plays 8 games, 7 baskets and the `cycle` of lesson 4. SK-132: checked as "every lesson
        // of Explorer #1 has a game", not as a count of the pack.
        let first = try #require(library.topics.first { $0.topic.slug == "goi-ten-va-nhom-dong-vat" }, "Explorer #1")
        let firstNames = first.lessons.map { "goi-ten-va-nhom-dong-vat/\($0.slug)" }
        #expect(!firstNames.isEmpty)
        #expect(firstNames.allSatisfy { baskets.contains($0) || boards.contains($0) }, "\(firstNames) \(baskets) \(boards)")
        #expect(baskets.count >= 8)
        // SK-132: `withoutPlay > 0` (a pack lesson without a game, SK-078) is gone: SK-117 gave
        // every lesson one. `play` stays optional in the schema; the path without it is checked
        // on a copy below and on the fixture (`LessonSessionTests`).
    }

    /// Criterion "Phần app" 1 (SK-078): a Discoverer lesson without `play` goes Khởi động → Học →
    /// Quiz → Tổng kết → Thưởng; XP = `xp_per_correct` × right + `xp_lesson_complete`.
    ///
    /// SK-132: the lesson is the pack's first Discoverer lesson (with a game, as every lesson
    /// since SK-117) copied without its `play` key. The pack lesson goes Học → Chơi; the copy, the
    /// same lesson otherwise, goes Học → Quiz.
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func discovererLessonGoesFromLearnToQuiz() async throws {
        let library = try await EmbeddedPack.library()
        let played = try #require(library.topics.filter { $0.topic.ageGroup == .discoverer }
            .flatMap(\.lessons).first { $0.play != nil && ($0.warmup + $0.quiz).allSatisfy(Self.hasRightTry) },
            "a Discoverer lesson with a game whose questions `rightTry` answers")
        let lesson = try Self.droppingPlay(played)
        #expect(lesson.play == nil)
        #expect(lesson.id == played.id)
        #expect(lesson.warmup.map(\.key) == played.warmup.map(\.key))
        #expect(lesson.quiz.map(\.key) == played.quiz.map(\.key))
        #expect(lesson.learn.count == played.learn.count)

        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("PlayPackTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let withGame = try packSession(played, presentation: .discoverer, directory: directory.appendingPathComponent("game"))
        let gameLearn = try #require(withGame.steps.firstIndex(of: .learn))
        #expect(withGame.steps[gameLearn + 1] == .play, "\(played.slug): the pack lesson goes Học → Chơi")

        let session = try packSession(lesson, presentation: .discoverer, directory: directory.appendingPathComponent("copy"))
        #expect(!session.hasPlay)
        #expect(!session.steps.contains(.play))
        let learn = try #require(session.steps.firstIndex(of: .learn))
        #expect(session.steps[learn + 1] == .quiz(index: 0), "Học → Quiz")
        play(session) { [rightTry($0)] }
        let summary = try #require(session.summary)
        let xp = try EmbeddedPack.rules("discoverer").xp
        #expect(!session.progress.playCompleted)
        #expect(summary.xp.gameComplete == 0)
        #expect(summary.xp.total == summary.score.correct * xp.perCorrect + xp.lessonComplete)
    }

    /// Criterion "Phần app" 2: *Cây quanh em* /01 (Explorer) plays a board since E3 (`row`, SK-080);
    /// *Gọi tên và nhóm động vật* /01 still plays baskets, and finishing them completes the game.
    /// Explorer earns no XP at all (SK-026 D1, SK-040), so `xp_game_complete` shows as
    /// `playCompleted` here, not in the XP.
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func explorerLessonsWithAndWithoutBaskets() async throws {
        let library = try await EmbeddedPack.library()
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("PlayPackTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }

        let plants = try EmbeddedPack.lesson("cay-quanh-em", "cay-moc-len-tu-hat", in: library)
        guard case .arrangeBoard(let board) = plants.play else {
            Issue.record("cay-quanh-em/01 plays a board in pack 68a72d33ba4c")
            return
        }
        #expect(board.board.layout.rawValue == "row")
        let boardSession = try packSession(plants, presentation: .explorer, directory: directory)
        #expect(boardSession.hasPlay)
        #expect(boardSession.steps.contains(.play))

        let animals = try EmbeddedPack.lesson("goi-ten-va-nhom-dong-vat", "con-vat-nuoi-trong-nha", in: library)
        let game = try packSession(animals, presentation: .explorer, directory: directory)
        #expect(game.hasPlay)
        #expect(game.steps.contains(.play))
        play(game) { [rightTry($0)] }
        #expect(game.progress.playCompleted)
        #expect(game.summary?.xp.total == 0, "Explorer: no XP (SK-040)")
    }

    // MARK: Helpers (SK-132)

    /// `lesson` as a pack carries a lesson without a game (SK-078: no `play` key), through the
    /// app's own encoder and decoder (the round trip is checked in `ContentModelTests`). The pack
    /// on disk is not touched.
    nonisolated static func droppingPlay(_ lesson: Lesson) throws -> Lesson {
        var object = try #require(try JSONSerialization.jsonObject(with: JSONEncoder().encode(lesson)) as? [String: Any])
        let removed = object.removeValue(forKey: "play")
        #expect(removed != nil, "\(lesson.slug) had a play key")
        return try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
    }

    /// The formats `rightTry` (LessonSessionTests) answers; it traps on the others.
    nonisolated static func hasRightTry(_ item: QuizItem) -> Bool {
        switch item.answer {
        case .singleChoice, .multiChoice, .trueFalse, .fillBlankBank, .orderSequence: true
        default: false
        }
    }
}
