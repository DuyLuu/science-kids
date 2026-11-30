import ContentKit
import ContentModel
import Foundation
import LessonEngine
import Testing
@testable import LessonPlayer

/// SK-078 (Duy 28/11): the meal tray left the pack. On the built pack (`content/.build/pack`)
/// every lesson either has no `play` (Học → Quiz) or plays baskets (`sort_into_groups`; the 8
/// lessons of Explorer #1 at least); nothing decodes as `.unknown`. Replaces the tray checks of SK-047 and
/// SK-072 (`PlayTrayPackTests`).
@MainActor
@Suite struct PlayPackTests {
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func everyLessonHasBasketsOrNoPlay() async throws {
        let library = try await EmbeddedPack.library()
        var withoutPlay = 0
        var baskets: [String] = []
        var unknown: [String] = []
        var boards: [String] = []
        for topic in library.topics {
            for lesson in topic.lessons {
                switch lesson.play {
                case nil: withoutPlay += 1
                case .sortIntoGroups: baskets.append("\(topic.topic.slug)/\(lesson.slug)")
                // SK-080: a board is a game this build plays too (packs from 0.3.0 on).
                case .arrangeBoard: boards.append("\(topic.topic.slug)/\(lesson.slug)")
                case .unknown(let type, _): unknown.append("\(topic.topic.slug)/\(lesson.slug): \(type)")
                }
            }
        }
        print("PlayPackTests: \(withoutPlay) lessons without play, \(baskets.count) with baskets, \(boards.count) with a board")
        #expect(unknown.isEmpty, "\(unknown)")
        // SK-078 left baskets only in Explorer #1; the 29/11 night pack (`63dac8bca3f4`) has 57
        // Explorer and 25 Discoverer lessons with baskets (SK-071 step 2, SK-079 B). E4 30/11 (pack
        // `68a72d33ba4c`): #1 plays 8 games, 7 baskets and the `cycle` of lesson 4.
        let first = "goi-ten-va-nhom-dong-vat/"
        #expect(baskets.filter { $0.hasPrefix(first) }.count + boards.filter { $0.hasPrefix(first) }.count == 8, "\(baskets) \(boards)")
        #expect(baskets.count >= 8)
        #expect(withoutPlay > 0)
    }

    /// Criterion "Phần app" 1 (SK-078): a Discoverer lesson without `play` goes Khởi động → Học →
    /// Quiz → Tổng kết → Thưởng; XP = `xp_per_correct` × right + `xp_lesson_complete`. E4 30/11:
    /// *Sông, hồ* /01 plays a `row` now, so the lesson is the pack's first Discoverer one without play.
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func discovererLessonGoesFromLearnToQuiz() async throws {
        let library = try await EmbeddedPack.library()
        let lesson = try #require(library.topics.filter { $0.topic.ageGroup == .discoverer }
            .flatMap(\.lessons).first { $0.play == nil }, "a Discoverer lesson without play")
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("PlayPackTests-\(UUID().uuidString)")
        defer { try? FileManager.default.removeItem(at: directory) }
        let session = try packSession(lesson, presentation: .discoverer, directory: directory)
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
}
