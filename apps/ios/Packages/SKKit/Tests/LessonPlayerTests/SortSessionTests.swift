import AudioKit
import ContentModel
import CoreGraphics
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

/// SK-071: the "sort into baskets" Chơi on the session (the engine's moves, the bubble, the voice,
/// the lit basket, saving), with the iOS test lesson `apps/ios/TestContent/explorer/
/// fixture-explorer-sort` (3 baskets walk, fly, swim; 4 cards dog, cat, parakeet, goldfish).
/// Step 1's screen, every basket at once: the rules are pinned to `all_at_once` (Explorer's
/// `rules.json` now says one basket at a time, step 2: `OneBasketSessionTests`).
@MainActor
struct SortSessionTests {
    /// Explorer's rules with every basket at once.
    static func allAtOnceRules() throws -> LessonRules {
        var rules = try ExplorerTests.rules()
        rules.scoring.playMode = .allAtOnce
        return rules
    }

    static let lessonURL = Repo.find("apps/ios/TestContent/explorer/fixture-explorer-sort/01-fixture-explorer-sort-lesson.json")

    static func lesson() throws -> Lesson {
        try ContentDecoder().decodeLesson(from: Data(contentsOf: lessonURL))
    }

    let directory = FileManager.default.temporaryDirectory.appendingPathComponent("SortSessionTests-\(UUID().uuidString)")
    let childId = UUID()

    func session(lesson: Lesson? = nil) throws -> LessonSession {
        LessonSession(
            lesson: try lesson ?? Self.lesson(), rules: try Self.allAtOnceRules(),
            context: .init(childId: childId, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: .bilingual, voiceMode: .both, presentation: .explorer),
            store: AttemptStore(directory: directory)
        )
    }

    func toPlay(_ session: LessonSession) {
        while session.step != .play { session.advance() }
    }

    @Test func blockDecodesAndOpensChoi() throws {
        let lesson = try Self.lesson()
        guard case .sortIntoGroups(let sort) = lesson.play else {
            Issue.record("play is not sort_into_groups")
            return
        }
        #expect(sort.groups.map(\.key) == ["sort_walk", "sort_fly", "sort_swim"])
        #expect(sort.items.count == 4)
        #expect(sort.items.allSatisfy { $0.feedback != nil })
        #expect(lesson.skipped.isEmpty)
        let session = try session()
        #expect(session.steps.contains(.play))
        #expect(session.hasPlay)
        #expect(session.sort?.key == "sort")
        #expect(Set(session.sortShelfItems.map(\.key)) == Set(sort.items.map(\.key)))
        #expect(session.sortState?.message == .start)
        #expect(session.sortBubble == sort.messages.start)
    }

    @Test func wrongNeverGoesInAndTheBasketLightsAfterTwo() throws {
        let session = try session()
        toPlay(session)
        let sort = try #require(session.sort)
        let cat = try #require(sort.item("sort_cat"))
        session.sortMove(.drag("sort_cat", to: "sort_fly"))
        #expect(session.sortState?.placed == [])
        #expect(session.sortState?.message == .wrong(item: "sort_cat"))
        #expect(session.sortBubble == cat.feedback)
        #expect(session.sortLitGroup(focus: nil, lastTouched: "sort_cat") == nil, "one mistake: no light yet")
        session.sortMove(.drag("sort_cat", to: "sort_fly"))
        #expect(session.sortState?.hinted == ["sort_cat"])
        // PM decision 10: the right basket of the card last sorted wrong…
        #expect(session.sortLitGroup(focus: nil, lastTouched: "sort_cat") == "sort_walk")
        // …off while another card (never wrong) is lifted or open…
        #expect(session.sortLitGroup(focus: "sort_dog", lastTouched: "sort_dog") == nil)
        // …back on when the cat is lifted again.
        #expect(session.sortLitGroup(focus: "sort_cat", lastTouched: "sort_dog") == "sort_walk")
        // Dropped outside: not a mistake, nothing said.
        let shelf = try #require(session.sortMove(.drag("sort_dog", to: nil)))
        #expect(shelf.wrongCount(of: "sort_dog") == 0)
        #expect(session.sortMoveUtterance(shelf, move: .drag("sort_dog", to: nil)) == nil)
        // The cat goes in: the light goes off.
        session.sortMove(.drag("sort_cat", to: "sort_walk"))
        #expect(session.sortState?.hinted == [])
        #expect(session.sortLitGroup(focus: nil, lastTouched: "sort_cat") == nil)
        #expect(session.sortBubble == sort.messages.start, "a right drop: back to start")
    }

    @Test func sortingEveryCardFinishesChoi() throws {
        let session = try session()
        toPlay(session)
        let sort = try #require(session.sort)
        for item in sort.items { session.sortMove(.drag(item.key, to: item.group)) }
        let state = try #require(session.sortState)
        #expect(state.done)
        #expect(state.message == .done)
        #expect(session.sortBubble == sort.messages.done)
        session.advance()
        #expect(session.progress.playCompleted)
        #expect(session.step == .quiz(index: 0))
    }

    @Test func placedCardsComeBackWrongCountsDoNot() throws {
        let first = try session()
        toPlay(first)
        first.sortMove(.drag("sort_cat", to: "sort_walk"))
        first.sortMove(.drag("sort_dog", to: "sort_fly"))
        first.sortMove(.drag("sort_dog", to: "sort_fly"))
        #expect(first.sortState?.hinted == ["sort_dog"])
        let again = try session()
        #expect(again.step == .play)
        #expect(again.sortState?.placed == [SortPlacement(item: "sort_cat", group: "sort_walk")])
        #expect(again.sortState?.hinted == [], "PM decision 12: counts start again")
        #expect(again.sortState?.message == .start)
        // Back to Học and into Chơi again: the counts start again too.
        again.sortMove(.drag("sort_dog", to: "sort_fly"))
        again.sortMove(.drag("sort_dog", to: "sort_fly"))
        #expect(again.sortState?.hinted == ["sort_dog"])
        again.backToLearn()
        again.advance()
        #expect(again.sortState?.hinted == [])
        #expect(again.sortState?.placed.count == 1)
    }

    @Test func brokenSavedBasketsStartAgain() throws {
        let first = try session()
        toPlay(first)
        var progress = first.progress
        progress.sortPlaced = [SortPlacement(item: "sort_cat", group: "sort_fly")]
        try AttemptStore(directory: directory).save(progress)
        let again = try session()
        #expect(again.sortState?.placed == [])
        #expect(again.progress.sortPlaced == nil)
    }

    @Test func basketTap() throws {
        let session = try session()
        toPlay(session)
        let sort = try #require(session.sort)
        let empty = try #require(session.tapSortBasket("sort_fly"))
        #expect(session.sortState?.message == .pickFirst)
        #expect(session.sortBubble?.en == SortAppLine.pickFirst().en)
        #expect(empty.id == "play.sort.basket.sort_fly")
        session.sortMove(.drag("sort_parakeet", to: "sort_fly"))
        let before = session.sortState
        _ = session.tapSortBasket("sort_fly")
        #expect(session.sortState == before, "a basket with cards only says its names")
        #expect(sort.group("sort_fly") != nil)
    }

    @Test func mistakesAreLoggedOnTheDeviceOnly() throws {
        let session = try session()
        toPlay(session)
        session.sortMove(.drag("sort_goldfish", to: "sort_walk"))
        session.sortMove(.drag("sort_goldfish", to: nil))
        session.sortMove(.drag("sort_goldfish", to: "sort_swim"))
        let lines = SortMistakeLog(directory: directory).lines()
        #expect(lines.count == 1)
        #expect(lines.first?.item == "sort_goldfish")
        #expect(lines.first?.group == "sort_walk")
        #expect(lines.first?.attemptId == session.progress.attemptId)
        let raw = try String(contentsOf: directory.appendingPathComponent(SortMistakeLog.fileName), encoding: .utf8)
        #expect(!raw.contains(childId.uuidString.lowercased()), "no child id in the log")
    }

    @Test func voiceAfterEachMove() throws {
        let session = try session()
        toPlay(session)
        let sort = try #require(session.sort)
        let shown = session.spokenShown(on: .play)
        for item in sort.items {
            #expect(shown.contains(item.label))
            if let feedback = item.feedback { #expect(shown.contains(feedback)) }
        }
        #expect(shown.contains(sort.messages.done))
        let wrong = try #require(session.sortMove(.drag("sort_cat", to: "sort_swim")))
        #expect(session.sortMoveUtterance(wrong, move: .drag("sort_cat", to: "sort_swim"))?.id == "play.sort.wrong.sort_cat.1")
        let right = try #require(session.sortMove(.drag("sort_cat", to: "sort_walk")))
        #expect(session.sortMoveUtterance(right, move: .drag("sort_cat", to: "sort_walk"))?.id == "play.sort.right.sort_walk.1")
    }

    @Test func sortHintHasItsOwnFlag() throws {
        let session = try session()
        #expect(session.playHintFirstTime)
        session.markPlayHintSeen()
        #expect(!session.playHintFirstTime)
        #expect(FileManager.default.fileExists(atPath: directory.appendingPathComponent(PlayHintStore.sortFileName).path))
        #expect(!PlayHintStore(directory: directory).seen(childId: childId), "the older hint flag is untouched")
    }

    @Test func dropTargetAndHighlight() {
        let frames: [(key: String, frame: CGRect)] = [
            ("a", CGRect(x: 0, y: 0, width: 100, height: 170)), ("b", CGRect(x: 110, y: 0, width: 100, height: 170)),
        ]
        #expect(SortDropTarget.group(at: CGPoint(x: 50, y: 50), frames: frames) == "a")
        #expect(SortDropTarget.group(at: CGPoint(x: 104, y: 50), frames: frames) == "a")
        #expect(SortDropTarget.group(at: CGPoint(x: 106, y: 50), frames: frames) == "b")
        #expect(SortDropTarget.group(at: CGPoint(x: 50, y: 300), frames: frames) == nil)
        let groupOf: (String) -> String? = { ["cat": "walk", "bird": "fly"][$0] }
        #expect(SortHighlight.group(hinted: ["cat"], focus: nil, lastTouched: "cat", groupOf: groupOf) == "walk")
        #expect(SortHighlight.group(hinted: ["cat"], focus: "bird", lastTouched: "cat", groupOf: groupOf) == nil)
        #expect(SortHighlight.group(hinted: ["cat"], focus: nil, lastTouched: nil, groupOf: groupOf) == nil)
    }

    /// A card whose basket is not in the block could never go in: Chơi is skipped, not a trap
    /// (dev's `fixtures/invalid/sort-item-unknown-group.json` decodes in the app).
    @Test func cardWithoutBasketSkipsChoi() throws {
        let url = Repo.find("packages/content-schema/fixtures/invalid/sort-item-unknown-group.json")
        let lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: url))
        let session = try session(lesson: lesson)
        #expect(session.sort == nil)
        #expect(!session.steps.contains(.play))
        let good = try Self.lesson()
        guard case .sortIntoGroups(let block) = good.play else { return }
        #expect(block.isPlayable)
    }

    /// SK-078: a lesson without baskets (the Explorer fixture, whose tray is gone) has no Chơi
    /// and no basket state.
    @Test func lessonWithoutBasketsHasNoChoi() throws {
        let plain = try LessonSession(
            lesson: ExplorerTests.lesson(), rules: try ExplorerTests.rules(),
            context: .init(childId: childId, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: .bilingual, voiceMode: .both, presentation: .explorer),
            store: AttemptStore(directory: directory)
        )
        #expect(plain.lesson.play == nil)
        #expect(plain.sort == nil)
        #expect(plain.sortState == nil)
        #expect(plain.sortShelfItems.isEmpty)
        #expect(!plain.hasPlay)
        #expect(!plain.steps.contains(.play))
    }
}
