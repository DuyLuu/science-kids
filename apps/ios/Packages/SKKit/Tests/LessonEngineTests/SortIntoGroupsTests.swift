import Foundation
import Testing
@testable import LessonEngine

/// SK-071: cases the shared vector does not pin (PM decision 8 and 15: "no new vector case"), kept
/// here so Swift follows the reference engine (`reference-engine.mjs`, `sortIntoGroups`).
@Suite struct SortIntoGroupsExtra {
    let block = SortRules(
        groups: ["sort_walk", "sort_fly", "sort_swim"],
        items: [
            .init(key: "sort_dog", group: "sort_walk"), .init(key: "sort_cat", group: "sort_walk"),
            .init(key: "sort_parakeet", group: "sort_fly"), .init(key: "sort_goldfish", group: "sort_swim"),
        ]
    )

    func run(_ actions: [SortAction], placed: [SortPlacement] = [], held: String? = nil, maxTries: Int = 2) throws -> SortState {
        let rules = Rules(maxTries: maxTries, partialOrderMin: nil, passThreshold: Fraction(num: 5, den: 6), masteryGapDays: 1)
        return try sortIntoGroups(block: block, placed: placed, held: held, actions: actions, rules: rules).get()
    }

    /// Decision 8: holding card A, a tap on card B already in a basket says `locked.B`; A is still held.
    @Test func tapOnPlacedCardKeepsTheHeldCard() throws {
        let state = try run([
            .pick("sort_cat"), .basket("sort_walk"),
            .pick("sort_parakeet"), .pick("sort_cat"),
        ])
        #expect(state.message == .locked(item: "sort_cat"))
        #expect(state.held == "sort_parakeet")
        #expect(state.placed == [SortPlacement(item: "sort_cat", group: "sort_walk")])
        // …and the held card still goes in with a basket tap.
        let next = try run([
            .pick("sort_cat"), .basket("sort_walk"),
            .pick("sort_parakeet"), .pick("sort_cat"), .basket("sort_fly"),
        ])
        #expect(next.message == .right(group: "sort_fly"))
        #expect(next.held == nil)
    }

    /// Decision 8, the drag road: dragging a placed card B while A is held changes nothing.
    @Test func dragOfPlacedCardKeepsTheHeldCard() throws {
        let state = try run([.pick("sort_parakeet"), .drag("sort_dog", to: "sort_swim")],
                            placed: [SortPlacement(item: "sort_dog", group: "sort_walk")])
        #expect(state.message == .locked(item: "sort_dog"))
        #expect(state.held == "sort_parakeet")
        #expect(state.placed.count == 1)
        #expect(state.wrongCounts.isEmpty)
    }

    /// Direction 1 of the screen: every move is a drag (mini basket, drop, VoiceOver).
    @Test func screenMovesAreDrags() throws {
        let state = try run([
            .drag("sort_cat", to: "sort_fly"), .drag("sort_cat", to: "sort_fly"), .drag("sort_cat", to: nil),
        ])
        #expect(state.wrongCount(of: "sort_cat") == 2)
        #expect(state.hinted == ["sort_cat"])
        #expect(state.message == .shelf(item: "sort_cat"))
        #expect(state.held == nil)
        let done = try run([
            .drag("sort_cat", to: "sort_walk"), .drag("sort_dog", to: "sort_walk"),
            .drag("sort_parakeet", to: "sort_fly"), .drag("sort_goldfish", to: "sort_swim"),
        ])
        #expect(done.done)
        #expect(done.message == .done)
        #expect(done.placed.map(\.item) == ["sort_cat", "sort_dog", "sort_parakeet", "sort_goldfish"])
    }

    /// `wrongCounts` follows the block's order, not the order of the mistakes.
    @Test func wrongCountsInBlockOrder() throws {
        let state = try run([.drag("sort_goldfish", to: "sort_fly"), .drag("sort_dog", to: "sort_swim")])
        #expect(state.wrongCounts.map(\.item) == ["sort_dog", "sort_goldfish"])
    }

    @Test func messageCodes() {
        #expect(SortMessage.pickFirst.code == "pick_first")
        #expect(SortMessage.right(group: "g").code == "right.g")
        #expect(SortMessage.wrong(item: "i").code == "wrong.i")
        #expect(SortMessage.shelf(item: "i").code == "shelf.i")
        #expect(SortMessage.locked(item: "i").code == "locked.i")
        #expect(SortMessage.pick(item: "i").code == "pick.i")
    }
}

/// SK-071 step 2: one basket at a time, what the vector cases 028–034 leave out.
@Suite struct SortOneGroupAtATimeExtra {
    let block = SortIntoGroupsExtra().block

    func run(_ actions: [SortAction], placed: [SortPlacement] = [], held: String? = nil) throws -> SortState {
        let rules = Rules(maxTries: 2, partialOrderMin: nil, passThreshold: Fraction(num: 5, den: 6), masteryGapDays: 1,
                          playMode: .oneGroupAtATime)
        return try sortIntoGroups(block: block, placed: placed, held: held, actions: actions, rules: rules).get()
    }

    /// `play_mode`: only `one_group_at_a_time` turns it on; missing, `free`, `all_at_once` or a
    /// value an older app does not know are every basket at once.
    @Test func playModeFromRules() throws {
        func mode(_ json: String) throws -> SortPlayMode {
            let text = #"{"max_tries": 2, "pass_threshold": {"num": 5, "den": 6}, "mastery_gap_days": 1"# + json + "}"
            return try JSONDecoder().decode(Rules.self, from: Data(text.utf8)).playMode
        }
        #expect(try mode("") == .allAtOnce)
        #expect(try mode(#", "play_mode": "free""#) == .allAtOnce)
        #expect(try mode(#", "play_mode": "all_at_once""#) == .allAtOnce)
        #expect(try mode(#", "play_mode": "two_at_a_time""#) == .allAtOnce)
        #expect(try mode(#", "play_mode": "one_group_at_a_time""#) == .oneGroupAtATime)
    }

    /// T8: a drag onto the open basket is a tap; onto a basket not open, or outside: home, not a
    /// mistake; a basket tapped: `pick_first`; a card in a basket: `locked`.
    @Test func dragsAndTaps() throws {
        #expect(try run([.drag("sort_dog", to: "sort_walk")]).message == .placed(item: "sort_dog"))
        let notOpen = try run([.drag("sort_parakeet", to: "sort_fly"), .drag("sort_parakeet", to: nil)])
        #expect(notOpen.message == .shelf(item: "sort_parakeet"))
        #expect(notOpen.wrongCounts.isEmpty && notOpen.placed.isEmpty)
        #expect(try run([.basket("sort_walk")]).message == .pickFirst)
        let locked = try run([.pick("sort_dog"), .pick("sort_dog"), .drag("sort_dog", to: "sort_walk")])
        #expect(locked.message == .locked(item: "sort_dog"))
        #expect(locked.placed.count == 1)
        // A card dropped on a closed basket (walk is full) goes home.
        let closed = try run([.pick("sort_dog"), .pick("sort_cat"), .drag("sort_parakeet", to: "sort_walk")])
        #expect(closed.message == .shelf(item: "sort_parakeet"))
        #expect(closed.currentGroup == "sort_fly")
    }

    /// README "Chưa phủ, cố ý": a held card in the input means nothing here; ignored, `held` nil.
    @Test func heldIsIgnored() throws {
        let state = try run([], held: "sort_parakeet")
        #expect(state.held == nil)
        #expect(state.currentGroup == "sort_walk")
        #expect(state.message == .start)
    }

    /// The lit cards stay lit while the child keeps tapping in the same basket, and leave
    /// `hinted` as they go in.
    @Test func hintedShrinksAsCardsGoIn() throws {
        let state = try run([.pick("sort_parakeet"), .pick("sort_goldfish"), .pick("sort_dog")])
        #expect(state.hinted == ["sort_cat"])
        #expect(state.message == .placed(item: "sort_dog"))
        #expect(SortMessage.placed(item: "i").code == "placed.i")
        #expect(SortMessage.groupDone(group: "g").code == "group_done.g")
    }
}
