import AudioKit
import ContentModel
import Foundation
import LessonEngine
import Profiles
import Testing
@testable import LessonPlayer

/// SK-071 step 2: one basket at a time on the session (`play_mode: one_group_at_a_time` of
/// Explorer's `content/rules.json`), with the iOS test lesson `fixture-explorer-sort` (baskets
/// walk, fly, swim in that order; cards dog, cat → walk, parakeet → fly, goldfish → swim).
@MainActor
struct OneBasketSessionTests {
    let directory = FileManager.default.temporaryDirectory.appendingPathComponent("OneBasketSessionTests-\(UUID().uuidString)")
    let childId = UUID()

    func session(voice: VoiceMode = .both, rules: LessonRules? = nil) throws -> LessonSession {
        LessonSession(
            lesson: try SortSessionTests.lesson(), rules: try rules ?? ExplorerTests.rules(),
            context: .init(childId: childId, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: .bilingual, voiceMode: voice, presentation: .explorer),
            store: AttemptStore(directory: directory)
        )
    }

    func toPlay(_ session: LessonSession) {
        while session.step != .play { session.advance() }
    }

    /// Dev 29/11: the key is `explorer.play_mode` in `content/rules.json`; Discoverer has none
    /// (every basket at once until SK-079).
    @Test func explorerRulesOpenOneBasketAtATime() throws {
        #expect(try ExplorerTests.rules().scoring.playMode == .oneGroupAtATime)
        let discoverer = try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: "discoverer")
        #expect(discoverer.scoring.playMode == .allAtOnce)
        let session = try session()
        #expect(session.sortOneAtATime)
        var free = try ExplorerTests.rules()
        free.scoring.playMode = .allAtOnce
        #expect(try self.session(rules: free).sortOneAtATime == false)
    }

    /// The criteria of step 2 on the session: the first basket of the file opens; a tap on one of
    /// its cards puts it in; a card of another basket never goes in and its feedback shows; two
    /// wrong taps light the open basket's cards; a full basket says `group_done`, then the next
    /// asks for its cards; the last basket is tapped card by card and ends with `messages.done`.
    @Test func basketByBasket() throws {
        let session = try session()
        toPlay(session)
        let sort = try #require(session.sort)
        #expect(session.sortState?.currentGroup == "sort_walk")
        #expect(session.sortOpenGroup?.key == "sort_walk")
        #expect(session.sortOneBasketLine == .pickGroup(try #require(sort.group("sort_walk"))))

        // A card of another basket: not in, its feedback; a second: the walk cards light.
        session.sortMove(.pick("sort_parakeet"))
        #expect(session.sortState?.placed == [])
        #expect(session.sortOneBasketLine == .line(try #require(sort.item("sort_parakeet")?.feedback)))
        #expect(session.sortLitCards.isEmpty)
        session.sortMove(.pick("sort_goldfish"))
        #expect(session.sortLitCards == ["sort_dog", "sort_cat"])

        // Right: in, its name; the light stays on the walk card still out.
        session.sortMove(.pick("sort_dog"))
        #expect(session.sortState?.message == .placed(item: "sort_dog"))
        #expect(session.sortOneBasketLine == .line(try #require(sort.item("sort_dog")).label))
        #expect(session.sortLitCards == ["sort_cat"])

        // The basket full: praise, the next basket is open in the engine; the screen then asks.
        session.sortMove(.pick("sort_cat"))
        #expect(session.sortState?.message == .groupDone(group: "sort_walk"))
        #expect(session.sortOneBasketLine == .line(SortAppLine.groupDone()))
        #expect(session.sortState?.currentGroup == "sort_fly")
        #expect(session.sortLitCards.isEmpty, "a new basket starts with no light")
        let next = try #require(session.sortOpenNextBasket())
        #expect(next.id.hasPrefix("play.sort.open.sort_fly"))
        #expect(session.sortOneBasketLine == .pickGroup(try #require(sort.group("sort_fly"))))

        // One more wrong in the new basket: no light (counted per basket).
        session.sortMove(.pick("sort_goldfish"))
        #expect(session.sortLitCards.isEmpty)
        session.sortMove(.pick("sort_parakeet"))
        #expect(session.sortState?.currentGroup == "sort_swim")
        session.sortOpenNextBasket()
        // The last basket: the only card left cannot be wrong; done wins.
        session.sortMove(.pick("sort_goldfish"))
        #expect(session.sortState?.done == true)
        #expect(session.sortState?.message == .done)
        #expect(session.sortOneBasketLine == .line(sort.messages.done))
        #expect(session.sortOpenGroup == nil)
        session.advance()
        #expect(session.progress.playCompleted)
        #expect(session.step == .quiz(index: 0))
    }

    /// A drop outside or on a basket not open: home, nothing said, not a mistake; the bubble
    /// asks for the open basket again.
    @Test func dropOutsideIsNotAMistake() throws {
        let session = try session()
        toPlay(session)
        let state = try #require(session.sortMove(.drag("sort_parakeet", to: nil)))
        #expect(state.message == .shelf(item: "sort_parakeet"))
        #expect(state.wrongCounts.isEmpty)
        #expect(session.sortOneBasketUtterance(state) == nil)
        #expect(session.sortOneBasketLine == .pickGroup(try #require(session.sort?.group("sort_walk"))))
        #expect(SortMistakeLog(directory: directory).lines().isEmpty)
    }

    /// A wrong tap is logged against the basket that was open (the move has no basket).
    @Test func wrongTapIsLoggedAgainstTheOpenBasket() throws {
        let session = try session()
        toPlay(session)
        session.sortMove(.pick("sort_goldfish"))
        let lines = SortMistakeLog(directory: directory).lines()
        #expect(lines.map(\.item) == ["sort_goldfish"])
        #expect(lines.map(\.group) == ["sort_walk"])
    }

    /// The open basket tapped: its name, `pick_group`, the names of its cards; nothing moves.
    @Test func openBasketTap() throws {
        let session = try session()
        toPlay(session)
        session.sortMove(.pick("sort_dog"))
        let before = session.sortState
        let said = try #require(session.tapOpenBasket())
        #expect(said.id == "play.sort.open.sort_walk.1")
        #expect(session.sortState == before)
        #expect(session.sortAsksOpenBasket)
        session.sortMove(.pick("sort_parakeet"))
        #expect(!session.sortAsksOpenBasket, "any move answers the ask")
    }

    /// Content-editor §1: the basket's name stands alone before the line, one phrase per
    /// language: EN name, EN line, then VI name, VI line (voice `both`); one language otherwise.
    @Test func pickGroupPhraseByLanguage() throws {
        let walks = SortGroup(key: "g", label: Spoken(en: "Walks", vi: "Biết đi", audio: SpokenAudio(en: "e1", vi: "v1")),
                              color: .giDong, image: nil)
        let both = try session(voice: .both).sortPickGroupUtterance(walks)
        // The app line has no clip in the test bundle: only the name's two clips, EN then VI.
        #expect(both.clips.map(\.language) == ["en", "vi"])
        let english = try session(voice: .en).sortPickGroupUtterance(walks, after: [walks.label])
        #expect(english.clips.map(\.hash) == ["e1", "e1"])
    }

    /// Opening the screen: `messages.start`, then the open basket's name and `pick_group`
    /// (designer §3); restored with every card in: `messages.done`.
    @Test func openingLine() throws {
        let session = try session()
        toPlay(session)
        let opening = try #require(session.autoplayUtterance(for: .play))
        #expect(opening.id == "play.message.sort_walk")
        let shown = session.spokenShown(on: .play)
        #expect(shown.contains(SortAppLine.pickGroup()))
        #expect(shown.contains(SortAppLine.groupDone()))
    }

    /// Saved baskets come back, and the open basket follows them (T5).
    @Test func savedBasketsReopenTheRightBasket() throws {
        let first = try session()
        toPlay(first)
        first.sortMove(.pick("sort_dog"))
        first.sortMove(.pick("sort_cat"))
        first.pause()
        let again = try session()
        #expect(again.step == .play)
        #expect(again.sortState?.currentGroup == "sort_fly")
        #expect(again.sortState?.placed.count == 2)
    }

    /// Sizes of the screen (designer §1, §6): canvas sizes when there is room; on a shorter page
    /// the cells shrink first, then the message row, then the baskets; iPad never shrinks.
    @Test func layoutFitsThePage() {
        let canvas = OneBasketLayout.of(height: 804, itemCount: 4, isRegular: false)
        #expect(canvas.open == CGSize(width: 190, height: 300))
        #expect(canvas.cell == 120 && canvas.messageRow == 122 && canvas.columns == 2)
        #expect(abs(canvas.mini.width - 69.92) < 0.01)
        // iPhone 16 page (852 − 59 − 34 − insets): about 740.
        let phone = OneBasketLayout.of(height: 740, itemCount: 4, isRegular: false)
        let total = OneBasketLayout.header + phone.messageRow + phone.stage + phone.shelfHeight(itemCount: 4) + 3 * OneBasketLayout.gap
        #expect(total <= 740.5)
        #expect(phone.cell == OneBasketLayout.cellLeast)
        #expect(phone.open.height >= OneBasketLayout.openLeast)
        #expect(abs(phone.open.width / phone.open.height - 190.0 / 300.0) < 0.001)
        let six = OneBasketLayout.of(height: 740, itemCount: 6, isRegular: false)
        #expect(six.columns == 3 && six.rows(itemCount: 6) == 2)
        let small = OneBasketLayout.of(height: 600, itemCount: 6, isRegular: false)
        #expect(small.open.height == OneBasketLayout.openLeast, "never below the least basket")
        let pad = OneBasketLayout.of(height: 700, itemCount: 6, isRegular: true)
        #expect(pad.open == CGSize(width: 240, height: 360) && pad.mini == CGSize(width: 88, height: 138))
        #expect(pad.columns == 3 && pad.cell == PlayShelfLayout.regularCellBig)
        #expect(OneBasketLayout.of(height: nil, itemCount: 5, isRegular: false).open == OneBasketLayout.sheet)
    }
}
