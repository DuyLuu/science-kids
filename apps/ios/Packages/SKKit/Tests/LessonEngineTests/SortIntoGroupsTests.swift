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
