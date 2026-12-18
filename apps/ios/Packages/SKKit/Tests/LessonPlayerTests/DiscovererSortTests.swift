import AudioKit
import ContentModel
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

/// SK-079 B, app part: the Discoverer baskets (every basket at once, words on baskets and cards),
/// with the iOS test lesson `apps/ios/TestContent/discoverer/fixture-discoverer-sort` (3 baskets
/// × 8 cards, words from `nao-bo-va-giac-quan/01` plus the designer's two draft cards) and the
/// Discoverer rules of `content/rules.json` (no `play_mode`, `max_tries` 2, `xp_game_complete`).
@MainActor
struct DiscovererSortTests {
    static let lessonURL = Repo.find("apps/ios/TestContent/discoverer/fixture-discoverer-sort/01-fixture-discoverer-sort-lesson.json")

    static func lesson() throws -> Lesson {
        try ContentDecoder().decodeLesson(from: Data(contentsOf: lessonURL))
    }

    let directory = FileManager.default.temporaryDirectory.appendingPathComponent("DiscovererSortTests-\(UUID().uuidString)")

    func session(_ presentation: LessonPresentation = .discoverer, mode: LanguageMode = .bilingual) throws -> LessonSession {
        LessonSession(
            lesson: try Self.lesson(), rules: try Repo.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: mode, voiceMode: .both, presentation: presentation),
            store: AttemptStore(directory: directory)
        )
    }

    func toPlay(_ session: LessonSession) {
        while session.step != .play { session.advance() }
    }

    /// SK-186: the Discoverer test lesson without `play` (`fixture-discoverer-noplay`, played by
    /// `SK071RealLessonUITests.testLessonsWithoutPlayGoFromLearnToQuiz` now that every pack
    /// Discoverer lesson has Chơi) decodes and goes Khởi động · Học · Quiz.
    @Test func noPlayFixtureGoesFromLearnToQuiz() throws {
        let url = Repo.find("apps/ios/TestContent/discoverer/fixture-discoverer-noplay/01-fixture-discoverer-noplay-lesson.json")
        let lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: url))
        #expect(lesson.play == nil)
        let session = LessonSession(
            lesson: lesson, rules: try Repo.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: .bilingual, voiceMode: .both, presentation: .discoverer),
            store: AttemptStore(directory: directory)
        )
        #expect(!session.hasPlay)
        #expect(session.phases == [.warmup, .learn, .quiz])
    }

    @Test func fixtureIsThreeBasketsOfEightCards() throws {
        let lesson = try Self.lesson()
        guard case .sortIntoGroups(let sort) = lesson.play else {
            Issue.record("play is not sort_into_groups")
            return
        }
        #expect(sort.groups.count == 3)
        #expect(sort.items.count == 8)
        #expect(sort.items.allSatisfy { $0.feedback != nil })
        #expect(lesson.skipped.isEmpty)
        let session = try session()
        #expect(session.hasPlay)
        #expect(!session.sortOneAtATime, "Discoverer: every basket at once")
    }

    /// B4.1 Discoverer: a wrong card's feedback is printed, not read by itself; the speaker says
    /// it has a hint. A right card says its basket; the last, the praise.
    @Test func feedbackIsNotReadByItself() throws {
        let session = try session()
        toPlay(session)
        let sort = try #require(session.sort)
        #expect(!session.sortShowsFeedback)
        let wrong = try #require(session.sortMove(.drag("tray_pulse", to: "tray_think")))
        #expect(session.sortBubble == sort.item("tray_pulse")?.feedback)
        #expect(session.sortShowsFeedback)
        #expect(session.sortMoveUtterance(wrong, move: .drag("tray_pulse", to: "tray_think")) == nil)
        let right = try #require(session.sortMove(.drag("tray_pulse", to: "tray_auto")))
        #expect(!session.sortShowsFeedback)
        #expect(session.sortMoveUtterance(right, move: .drag("tray_pulse", to: "tray_auto"))?.id == "play.sort.right.tray_auto.1")

        // Explorer keeps reading the feedback (SK-071).
        let explorer = try self.session(.explorer)
        toPlay(explorer)
        let explorerWrong = try #require(explorer.sortMove(.drag("tray_pulse", to: "tray_think")))
        #expect(explorer.sortMoveUtterance(explorerWrong, move: .drag("tray_pulse", to: "tray_think"))?.id == "play.sort.wrong.tray_pulse.1")
    }

    /// `max_tries` 2: the right basket lights after the second wrong drop.
    @Test func secondWrongLightsTheRightBasket() throws {
        let session = try session()
        toPlay(session)
        session.sortMove(.drag("tray_pulse", to: "tray_think"))
        #expect(session.sortLitGroup(focus: nil, lastTouched: "tray_pulse") == nil)
        session.sortMove(.drag("tray_pulse", to: "tray_move"))
        #expect(session.sortLitGroup(focus: nil, lastTouched: "tray_pulse") == "tray_auto")
    }

    /// The XP chip shows `xp_game_complete`; finishing the game adds it to the lesson once.
    @Test func playXPOnceWhenDone() throws {
        let session = try session()
        #expect(session.playXP == session.rules.xp.gameComplete)
        #expect(session.playXP == 10)
        #expect(try self.session(.explorer).playXP == nil, "Explorer has no XP")
        toPlay(session)
        let sort = try #require(session.sort)
        for item in sort.items { session.sortMove(.drag(item.key, to: item.group)) }
        #expect(session.sortState?.done == true)
        // A tap on a basket after the end changes nothing.
        session.tapSortBasket("tray_think")
        session.advance()
        #expect(session.progress.playCompleted)
        #expect(session.sortState?.placed.count == 8)
    }

    // MARK: Layout

    /// iPhone 16: 852 − safe area (59 + 34) − paddings (18 + 22) = 719.
    static let iPhone16Page: CGFloat = 719

    @Test func sixCardsKeepTheCanvasSizes() {
        let layout = DiscovererSortLayout.of(height: Self.iPhone16Page, itemCount: 6, isRegular: false)
        #expect(layout.columns == 3)
        #expect(layout.cell == 140)
        #expect(layout.picture == 90)
        #expect(layout.basket == 210)
        #expect(layout.messageRow == 118, "SK-079 designer 29/11: 112 → 118")
        #expect(layout.height(itemCount: 6) == 712)
        #expect(layout.fits)
    }

    @Test func eightCardsFitIPhone16() {
        let layout = DiscovererSortLayout.of(height: Self.iPhone16Page, itemCount: 8, isRegular: false)
        #expect(layout.columns == 3)
        #expect(layout.rows(itemCount: 8) == 3)
        #expect(layout.fits)
        #expect(layout.height(itemCount: 8) <= Self.iPhone16Page + DiscovererSortLayout.fitTolerance)
        #expect(layout.cell >= DiscovererSortLayout.cellLeast && layout.cell <= DiscovererSortLayout.cellThreeRows)
        #expect(layout.basket >= DiscovererSortLayout.basketLeast)
        #expect(layout.cell >= 56, "Discoverer touch target")
        // The cells shrink before the baskets, the baskets before the message row.
        #expect(layout.messageRow == DiscovererSortLayout.messageRowMost)
        // SK-079 designer 29/11 §2.4: 56 + 10 + 118 + 10 + 8 + 187 + 10 + 320 = 719.
        #expect(layout.messageRow == 118 && layout.cell == 100 && layout.picture == 50 && layout.basket == 187)
    }

    @Test func unmeasuredAndTallPagesUseTheCanvas() {
        let canvas = DiscovererSortLayout.of(height: nil, itemCount: 8, isRegular: false)
        #expect(canvas.cell == 118 && canvas.basket == 210 && canvas.messageRow == 118)
        #expect(DiscovererSortLayout.of(height: 900, itemCount: 8, isRegular: false) == canvas)
    }

    /// iPhone 16e and smaller pages: everything shrinks to its least; below that the page scrolls.
    @Test func smallPagesShrinkThenScroll() {
        let small = DiscovererSortLayout.of(height: 560, itemCount: 8, isRegular: false)
        #expect(small.cell == DiscovererSortLayout.cellLeast)
        #expect(small.basket == DiscovererSortLayout.basketLeast)
        #expect(small.messageRow == DiscovererSortLayout.messageRowLeast)
        #expect(!small.fits)
    }

    /// SK-078 carry-over (SK-073 "hold mode"): an iPhone SE page (667 − 20 status bar − 40
    /// paddings ≈ 607) does not fit 3 baskets + 8 cards, so the screen drags with a hold
    /// (`SortStep.wantedDragMode`: `fits == false` → `.hold`); 6 cards still fit at the least sizes.
    @Test func iPhoneSEPageScrolls() {
        #expect(!DiscovererSortLayout.of(height: 607, itemCount: 8, isRegular: false).fits)
        let six = DiscovererSortLayout.of(height: 607, itemCount: 6, isRegular: false)
        #expect(six.fits && six.cell == DiscovererSortLayout.cellLeast && six.basket == DiscovererSortLayout.basketLeast)
    }

    /// iPad (designer §7): 4 columns, 8 cards in 2 rows; portrait 834 × 1194 fits at the most
    /// sizes, landscape (page ≈ 714) shrinks to baskets 260, cells 130.
    @Test func iPadFourColumns() {
        let portrait = DiscovererSortLayout.of(height: 1194 - 24 - 20 - 40, itemCount: 8, isRegular: true)
        #expect(portrait.columns == 4)
        #expect(portrait.rows(itemCount: 8) == 2)
        #expect(portrait.cell == 150 && portrait.basket == 280)
        #expect(portrait.fits)
        let landscape = DiscovererSortLayout.of(height: 834 - 24 - 20 - 40, itemCount: 8, isRegular: true)
        #expect(landscape.cell >= DiscovererSortLayout.regularCellLeast)
        #expect(landscape.basket >= DiscovererSortLayout.regularBasketLeast)
        #expect(landscape.messageRow == DiscovererSortLayout.messageRowMost, "touch targets and the row do not shrink on iPad")
        #expect(landscape.fits)
    }
}
