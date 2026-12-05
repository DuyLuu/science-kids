import CoreGraphics
import Foundation
import Testing
@testable import LessonPlayer

/// SK-116 (designer 04/12, spec S3–S8, canvas `Discoverer-Arrange-LongLabels`): on iPhone 16 (the
/// board 348 wide) every Discoverer card face has a name column of at least 66 pt, no two places
/// overlap, `axis` 5–6 is staggered, `row` 4 folds 2 × 2, the bank of 5–6 cards is a strip, the
/// `stack` faces are landscape with the picture whole, and the message row is as high as its
/// longest line. iPad keeps SK-112.
@Suite struct ArrangeLongLabelsTests {
    static let board: CGFloat = 348
    static let leastName: CGFloat = 66

    static func discoverer(_ layout: String, _ count: Int, width: CGFloat = board, named: Bool = false, ticks: Bool = false,
                           heightScale: CGFloat = 1) -> ArrangeBoardGeometry {
        ArrangeBoardGeometry.of(layout: layout, count: count, width: width, isExplorer: false, isRegular: false, named: named, ticks: ticks,
                                heightScale: heightScale)
    }

    /// The name column of a place: landscape on `stack`, else the face's width less its padding.
    static func nameWidth(_ geometry: ArrangeBoardGeometry, layout: String, scale: CGFloat = 1) -> CGFloat {
        geometry.slots.map { frame in
            let size = CGSize(width: frame.width * scale, height: frame.height * scale)
            return ArrangeCardFace.nameWidth(size: size, landscape: layout == "stack")
        }.min() ?? 0
    }

    @Test func everyDiscovererFaceHasANameColumnOfSixtySix() {
        for layout in ["row", "axis", "cycle", "stack"] {
            for count in 3...6 {
                for named in [false, true] {
                    let geometry = Self.discoverer(layout, count, named: named)
                    let name = "\(layout) \(count)\(named ? " named" : "")"
                    #expect(Self.nameWidth(geometry, layout: layout) >= Self.leastName - 0.01, "\(name): \(geometry.slots.map(\.width))")
                    ArrangeFitTests.expectTouchTargets(geometry, isExplorer: false, name)
                    for i in geometry.slots.indices {
                        for j in geometry.slots.indices where j > i {
                            #expect(!geometry.slots[i].intersects(geometry.slots[j]), "\(name): places \(i) and \(j) overlap")
                        }
                    }
                }
            }
        }
        // `cycle` shrunk by the fit (× 6/7, designer table: 76).
        for count in 4...6 {
            let shrunk = Self.discoverer("cycle", count, width: ArrangeBoardGeometry.canvasWidth * ArrangeFit.Discoverer.boardFirstScale)
            #expect(Self.nameWidth(shrunk, layout: "cycle") >= Self.leastName, "cycle \(count) × 6/7")
        }
        // The bank: 3 · 4 cards in one row of the grid (99 · 69.5), 5 · 6 the strip (86).
        for cards in [3, 4] {
            let cell = (Self.board - CGFloat(cards - 1) * ArrangeFit.bankGap) / CGFloat(cards)
            #expect(ArrangeCardFace.nameWidth(size: CGSize(width: cell, height: 104), landscape: false) >= Self.leastName, "bank \(cards)")
        }
        #expect(ArrangeCardFace.nameWidth(size: CGSize(width: ArrangeFit.stripCardWidth, height: 104), landscape: false) == 86)
    }

    @Test func rowOfFourFoldsTwoByTwo() throws {
        let geometry = Self.discoverer("row", 4, width: 350)
        #expect(geometry.snake && geometry.columns == 2)
        #expect(geometry.slots.allSatisfy { $0.width == 132 && $0.height == 112 })
        #expect(geometry.slots.map(\.minX) == [0, 218, 218, 0], "columns 86 apart; the bottom row right → left")
        #expect(geometry.slots.map(\.minY) == [8, 8, 160, 160])
        #expect(geometry.size.height == 280)
        #expect(Self.discoverer("row", 4, width: 350, named: true).size.height == CGFloat(280 + 8 + 30), "a named row: the arrows' names under (CGFloat, not AnyHashable)")
        let turn = try #require(geometry.arrowPath(geometry.arrows[1]))
        #expect(turn.start.x == turn.end.x && turn.start.x == 284, "straight down in the right column")
        // Explorer and iPad keep the one row.
        #expect(!ArrangeBoardGeometry.of(layout: "row", count: 4, width: 350, isExplorer: true, isRegular: false).snake)
        #expect(!ArrangeBoardGeometry.of(layout: "row", count: 4, width: 544, isExplorer: false, isRegular: true).snake)
    }

    @Test func axisOfFourIsEightyWide() {
        let geometry = Self.discoverer("axis", 4, width: 350)
        #expect(geometry.slots.allSatisfy { $0.width == 80 && $0.height == 112 })
        #expect(abs(geometry.slots[1].minX - geometry.slots[0].maxX - 6) < 0.01)
        #expect(!geometry.staggered)
    }

    @Test func axisOfFiveAndSixIsStaggered() throws {
        let five = Self.discoverer("axis", 5, width: 350)
        #expect(five.staggered && five.arrows.isEmpty)
        #expect(five.slots.allSatisfy { $0.width == 104 && $0.height == 108 })
        #expect(five.slots.map(\.minY) == [8, 150, 8, 150, 8])
        #expect(five.slots.map(\.midX) == [52, 113.5, 175, 236.5, 298], "centres 61.5 apart")
        #expect(abs(five.slots[2].minX - five.slots[0].maxX - 19) < 0.01, "two places of a row 19 apart")
        let wedge = try #require(five.wedge)
        #expect(wedge == CGRect(x: 0, y: 126, width: 350, height: 14))
        #expect(five.size.height == 300)
        #expect(Self.discoverer("axis", 5, width: 350, ticks: true).size.height == 326)
        // A foot per place, joining it to the wedge.
        #expect(five.feet.count == 5)
        for (slot, foot) in zip(five.slots, five.feet) {
            #expect(foot.width == 6 && foot.height == 12 && foot.midX == slot.midX)
            #expect(foot.intersects(wedge.insetBy(dx: 0, dy: -0.5)), "foot touches the wedge")
            #expect(abs(foot.minY - slot.maxY) < 0.01 || abs(foot.maxY - slot.minY) < 0.01, "foot touches its place")
        }
        // The end words under the bottom row.
        #expect(try #require(five.axisFoot) >= five.slots[1].maxY)
        let six = Self.discoverer("axis", 6, width: 350)
        #expect(six.slots.allSatisfy { $0.width == 92 }, "92 × 108")
        #expect(abs(six.slots[2].minX - six.slots[0].maxX - 11.2) < 0.01, "step (350 − 92) / 5")
        // Fits iPhone 16 with the longest message row of the spec (4 + 3 lines, 151).
        let fit = ArrangeFit.of(height: ArrangeFitTests.iPhone16, layout: "axis", slotCount: 5, bankCount: 5, isExplorer: false, messageNeed: 151)
        #expect(fit.messageRow == 151 && fit.board == 300 && fit.bankRows == 1 && fit.bankCell == 104)
        #expect(fit.fits && fit.height(isExplorer: false) == 717)
    }

    @Test func cycleOfFiveHasBiggerPlacesOnThePhone() {
        let phone = Self.discoverer("cycle", 5, width: 350)
        #expect(phone.slots.allSatisfy { $0.width == 100 && $0.height == 112 })
        #expect(phone.slots.map { CGPoint(x: $0.midX, y: $0.midY) } == [
            CGPoint(x: 175, y: 62), CGPoint(x: 296, y: 186), CGPoint(x: 250, y: 350), CGPoint(x: 100, y: 350), CGPoint(x: 54, y: 186),
        ])
        for frame in phone.slots { #expect(frame.minX >= 0 && frame.maxX <= 350 && frame.minY >= 0 && frame.maxY <= 420) }
        let ipad = ArrangeBoardGeometry.of(layout: "cycle", count: 5, width: 350, isExplorer: false, isRegular: true)
        #expect(ipad.slots.allSatisfy { abs($0.width - 88) < 0.01 }, "iPad keeps SK-112")
    }

    @Test func stackFacesAreLandscapeAndShrinkInHeightOnly() {
        let five = Self.discoverer("stack", 5, width: 350)
        #expect(five.slots.allSatisfy { $0.width == 150 && $0.maxX == 342 })
        #expect(five.slots.allSatisfy { $0.width <= 0.45 * five.size.width }, "a place ≤ 45 % of the board")
        #expect(five.slots.allSatisfy { $0.minX - 20 >= 170 }, "the tier's word keeps ≥ 170")
        // Shrunk by the fit: the tiers lower, the board as wide, the places still 56 high.
        let fit = ArrangeFit.of(height: ArrangeFitTests.iPhone16, layout: "stack", slotCount: 5, bankCount: 5, isExplorer: false, messageNeed: 131)
        #expect(fit.fits)
        let shrunk = ArrangeFitTests.geometry(fit, layout: "stack", count: 5, isExplorer: false, width: 350)
        #expect(shrunk.size.width == 350)
        #expect(abs(shrunk.size.height - fit.board) < 0.5)
        ArrangeFitTests.expectTouchTargets(shrunk, isExplorer: false, "stack 5 shrunk")
        // The picture of a landscape face shows whole: its side ≥ 0.6 × (height − 10).
        for frame in five.slots + shrunk.slots {
            let side = ArrangeCardFace.landscapePicture(height: frame.height)
            #expect(side >= 0.6 * (frame.height - 10), "\(frame)")
            #expect(ArrangeCardFace.nameWidth(size: frame.size, landscape: true) >= 78 - 0.01)
        }
    }

    @Test func theMessageRowIsAsHighAsItsLongestLine() {
        // Never under the old floors; a longer line sets the row and nothing cuts it.
        let short = ArrangeFit.of(height: ArrangeFitTests.iPhone16, layout: "row", slotCount: 3, bankCount: 3, isExplorer: false, messageNeed: 92)
        #expect(short.messageRow == 118)
        let long = ArrangeFit.of(height: ArrangeFitTests.iPhone16, layout: "row", slotCount: 3, bankCount: 3, isExplorer: false, messageNeed: 169)
        #expect(long.messageRow == 169)
        // A short page: the row never goes under its line; the page scrolls instead.
        let tight = ArrangeFit.of(height: 600, layout: "cycle", slotCount: 4, bankCount: 4, isExplorer: false, messageNeed: 169)
        #expect(tight.messageRow == 169 && !tight.fits)
        let explorer = ArrangeFit.of(height: ArrangeFitTests.iPhone16, layout: "cycle", slotCount: 4, bankCount: 3, isExplorer: true, messageNeed: 140)
        #expect(explorer.messageRow == 140)
    }

    @Test func iPadKeepsNamedPlacesReadable() {
        // A short zone: the board stops shrinking before a named place is under 80 (S8).
        let board = ArrangeBoardGeometry.of(layout: "stack", count: 5, width: 544, isExplorer: false, isRegular: true, heightLimit: 200)
        #expect(board.narrowestSlot >= ArrangeBoardGeometry.leastNamedSlotWidth - 0.01)
        #expect(board.narrowestSlot < 81 && board.size.height > 200, "shrunk to the floor; the zone scrolls")
        let roomy = ArrangeBoardGeometry.of(layout: "stack", count: 5, width: 544, isExplorer: false, isRegular: true, heightLimit: 2000)
        #expect(roomy.scale > 1.5, "iPad SK-112 sizes when the zone has room")
    }
}
