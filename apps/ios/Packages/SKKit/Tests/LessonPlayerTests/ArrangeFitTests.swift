import ContentKit
import ContentModel
import CoreGraphics
import Foundation
import Testing
@testable import LessonPlayer

/// SK-080 E1d (designer 29/11 chiều, spec A): the arrange screen fits iPhone 16 (page 719) in the
/// designer's order, the floors keep touch targets, 5–6 places on a `row` fold into a two-row
/// snake, `cycle` 5 / 6 use the designer's centres.
@Suite struct ArrangeFitTests {
    static let iPhone16: CGFloat = 719
    static let iPhoneSE: CGFloat = 607

    /// The board as `ArrangeBoardView` draws it on a compact page `width` wide with this fit.
    /// SK-116 S4: the Discoverer `stack` shrinks its tiers' height only, at the page's width.
    static func geometry(_ fit: ArrangeFit, layout: String, count: Int, isExplorer: Bool, width: CGFloat = 361, named: Bool = false) -> ArrangeBoardGeometry {
        let heightOnly = layout == "stack" && !isExplorer
        let shrinks = fit.boardScale < 1 && (layout == "cycle" || layout == "stack") && !heightOnly
        let boardWidth = shrinks ? min(width, ArrangeBoardGeometry.canvasWidth * fit.boardScale) : width
        return ArrangeBoardGeometry.of(layout: layout, count: count, width: boardWidth, isExplorer: isExplorer, isRegular: false, named: named,
                                       heightScale: heightOnly ? fit.boardScale : 1)
    }

    static func expectTouchTargets(_ geometry: ArrangeBoardGeometry, isExplorer: Bool, _ name: String) {
        for frame in geometry.slots {
            #expect(min(frame.width, frame.height) >= (isExplorer ? 72 : 56) - 0.01, "touch target \(name): \(frame)")
            #expect(frame.minX >= -0.5 && frame.maxX <= geometry.size.width + 0.5, "\(name): \(frame)")
            #expect(frame.minY >= -0.5 && frame.maxY <= geometry.size.height + 0.5, "\(name): \(frame)")
        }
    }

    // MARK: A1 Discoverer cycle / stack

    @Test func discovererCycleFitsIPhone16InTheDesignersOrder() {
        let fit = ArrangeFit.of(height: Self.iPhone16, layout: "cycle", slotCount: 4, bankCount: 3, isExplorer: false)
        // Designer table: bank 96 (−8), board 360 (−60), message row 101 (−17): 719.
        #expect(fit.bankCell == 96)
        #expect(fit.board == 360)
        #expect(fit.messageRow == 101)
        #expect(fit.fits)
        #expect(fit.height(isExplorer: false) == 719)
        let geometry = Self.geometry(fit, layout: "cycle", count: 4, isExplorer: false)
        #expect(abs(geometry.size.height - 360) < 0.5)
        #expect(abs(geometry.size.width - 300) < 0.5, "5 : 6, centred")
        Self.expectTouchTargets(geometry, isExplorer: false, "discoverer cycle 719")
    }

    @Test func discovererStackOnTheSmallPhoneStopsAtTheFloorAndScrolls() {
        let fit = ArrangeFit.of(height: Self.iPhoneSE, layout: "stack", slotCount: 4, bankCount: 4, isExplorer: false)
        #expect(fit.bankCell == 96)
        #expect(fit.messageRow == 100)
        #expect(abs(fit.board - 300) < 0.5)
        #expect(!fit.fits, "the page scrolls")
        let geometry = Self.geometry(fit, layout: "stack", count: 4, isExplorer: false, width: 343)
        Self.expectTouchTargets(geometry, isExplorer: false, "discoverer stack SE")
    }

    @Test func canvasSizesBeforeTheHeightIsKnown() {
        let fit = ArrangeFit.of(height: nil, layout: "cycle", slotCount: 4, bankCount: 3, isExplorer: false)
        #expect(fit.board == 420 && fit.boardScale == 1 && fit.messageRow == 118 && fit.bankCell == 104 && fit.fits)
        let tall = ArrangeFit.of(height: 1000, layout: "cycle", slotCount: 4, bankCount: 3, isExplorer: true)
        #expect(tall.board == 440 && tall.bankCell == 108 && tall.fits, "nothing shrinks when it fits")
    }

    // MARK: A2 Explorer cycle / stack

    @Test func explorerCycleAndStackFitIPhone16() {
        // cycle 4, 3 cards: bank 108 → 100, then the board (the message row is the real 112).
        let cycle = ArrangeFit.of(height: Self.iPhone16, layout: "cycle", slotCount: 4, bankCount: 3, isExplorer: true)
        #expect(cycle.bankCell == 100 && cycle.messageRow == 112)
        #expect(cycle.board == 399 && cycle.fits)
        Self.expectTouchTargets(Self.geometry(cycle, layout: "cycle", count: 4, isExplorer: true), isExplorer: true, "explorer cycle 4")
        // stack 3 tiers (canvas 450).
        let stack = ArrangeFit.of(height: Self.iPhone16, layout: "stack", slotCount: 3, bankCount: 3, isExplorer: true)
        #expect(stack.bankCell == 100 && stack.board == 399 && stack.fits)
        Self.expectTouchTargets(Self.geometry(stack, layout: "stack", count: 3, isExplorer: true), isExplorer: true, "explorer stack 3")
        // cycle 5, 4 cards (Lớn lên 5): bank 100 → 88, board 411.
        let five = ArrangeFit.of(height: Self.iPhone16, layout: "cycle", slotCount: 5, bankCount: 4, isExplorer: true)
        #expect(five.bankCell == 88 && five.board == 411 && five.fits)
        let geometry = Self.geometry(five, layout: "cycle", count: 5, isExplorer: true)
        Self.expectTouchTargets(geometry, isExplorer: true, "explorer cycle 5")
    }

    @Test func explorerBoardNeverShrinksUnderEightTenths() {
        for (layout, count) in [("cycle", 4), ("cycle", 5), ("stack", 3), ("stack", 4)] {
            let fit = ArrangeFit.of(height: 400, layout: layout, slotCount: count, bankCount: count - 1, isExplorer: true)
            #expect(abs(fit.boardScale - 0.8) < 0.001, "\(layout) \(count)")
            #expect(!fit.fits)
            #expect(fit.bankCell >= 88)
            Self.expectTouchTargets(Self.geometry(fit, layout: layout, count: count, isExplorer: true), isExplorer: true, "floor \(layout) \(count)")
        }
        for layout in ["cycle", "stack"] {
            let fit = ArrangeFit.of(height: 400, layout: layout, slotCount: 4, bankCount: 3, isExplorer: false)
            #expect(abs(fit.boardScale - 300.0 / 420.0) < 0.001, "\(layout)")
            Self.expectTouchTargets(Self.geometry(fit, layout: layout, count: 4, isExplorer: false), isExplorer: false, "floor \(layout)")
        }
    }

    // MARK: A3 five places or more

    @Test func explorerRowOfFiveIsATwoRowSnake() throws {
        let geometry = ArrangeBoardGeometry.of(layout: "row", count: 5, width: 350, isExplorer: true, isRegular: false)
        #expect(geometry.snake)
        #expect(geometry.size.height == 260)
        #expect(geometry.slots.map(\.minX) == [0, 127, 254, 254, 127])
        #expect(geometry.slots.map(\.minY) == [8, 8, 8, 152, 152])
        #expect(geometry.slots.allSatisfy { $0.width == 96 && $0.height == 100 })
        // The turn goes straight down in the last column; the bottom row goes right → left.
        let turn = try #require(geometry.arrowPath(geometry.arrows[2]))
        #expect(turn.start.x == turn.end.x && turn.end.y > turn.start.y)
        #expect(abs((turn.end.y - turn.start.y) - 36) < 0.01, "arrow 36 long")
        let back = try #require(geometry.arrowPath(geometry.arrows[3]))
        #expect(back.end.x < back.start.x)
        // Fits iPhone 16 without shrinking: 108 + 112 + 260 + 210.
        let fit = ArrangeFit.of(height: Self.iPhone16, layout: "row", slotCount: 5, bankCount: 5, isExplorer: true)
        #expect(fit.board == 260 && fit.boardScale == 1 && fit.bankColumns == 3 && fit.bankRows == 2 && fit.bankCell == 100)
        #expect(fit.fits && fit.height(isExplorer: true) == 108 + 112 + 260 + 210)
        // Six places: the bottom row is full.
        let six = ArrangeBoardGeometry.of(layout: "row", count: 6, width: 350, isExplorer: true, isRegular: false)
        #expect(six.slots.last?.minX == 0 && six.slots.last?.minY == 152)
    }

    @Test func discovererRowOfFiveIsATwoRowSnake() {
        let geometry = ArrangeBoardGeometry.of(layout: "row", count: 5, width: 350, isExplorer: false, isRegular: false)
        #expect(geometry.snake && geometry.size.height == 280)
        #expect(geometry.slots.map(\.minX) == [0, 129, 258, 258, 129])
        #expect(geometry.slots.map(\.minY) == [8, 8, 8, 160, 160])
        let named = ArrangeBoardGeometry.of(layout: "row", count: 5, width: 350, isExplorer: false, isRegular: false, named: true)
        #expect(named.slots[3].minY == 168, "named arrows: rows 48 apart")
        // Sông hồ 3 (2 fixed, 3 cards): 162 + 118 + 280 + 104 = 664.
        let fit = ArrangeFit.of(height: Self.iPhone16, layout: "row", slotCount: 5, bankCount: 3, isExplorer: false)
        #expect(fit.fits && fit.height(isExplorer: false) == 664)
        // On a wider page the snake is centred, the places keep their size.
        let wide = ArrangeBoardGeometry.of(layout: "row", count: 5, width: 361, isExplorer: false, isRegular: false)
        #expect(abs(wide.slots[0].minX - 5.5) < 0.01 && wide.slots[0].width == 92)
    }

    @Test func axisNeverFoldsAndHasNoArrowRoom() {
        let axis = ArrangeBoardGeometry.of(layout: "axis", count: 4, width: 350, isExplorer: true, isRegular: false)
        #expect(!axis.snake && axis.arrows.isEmpty)
        #expect(abs(axis.slots[0].width - 78.5) < 0.01, "(350 − 3 × 12) / 4")
        #expect(!ArrangeBoardGeometry.of(layout: "axis", count: 5, width: 350, isExplorer: true, isRegular: false).snake)
    }

    @Test func cycleOfFiveUsesTheDesignersCentres() {
        let explorer = ArrangeBoardGeometry.of(layout: "cycle", count: 5, width: 350, isExplorer: true, isRegular: false)
        #expect(explorer.slots.map { CGPoint(x: $0.midX, y: $0.midY) } == [
            CGPoint(x: 175, y: 60), CGPoint(x: 300, y: 196), CGPoint(x: 250, y: 374), CGPoint(x: 100, y: 374), CGPoint(x: 50, y: 196),
        ])
        #expect(explorer.slots.allSatisfy { $0.width == 92 && $0.height == 92 })
        #expect(explorer.arrows.map(\.to) == [1, 2, 3, 4, 0])
        // No two places touch (the old ellipse put places 1 and 2 ≈ 10 apart).
        for i in explorer.slots.indices {
            for j in explorer.slots.indices where j > i {
                #expect(!explorer.slots[i].insetBy(dx: -8, dy: -8).intersects(explorer.slots[j]), "\(i) and \(j)")
            }
        }
        let discoverer = ArrangeBoardGeometry.of(layout: "cycle", count: 5, width: 350, isExplorer: false, isRegular: false)
        #expect(discoverer.slots.allSatisfy { $0.width == 100 && $0.height == 112 }, "SK-116 S4: Discoverer cycle 5 on iPhone, 100 × 112")
        let six = ArrangeBoardGeometry.of(layout: "cycle", count: 6, width: 350, isExplorer: true, isRegular: false)
        #expect(six.slots.allSatisfy { $0.width == 84 })
    }

    @Test func fiveAndSixPlacesKeepTouchTargets() {
        for layout in ["row", "cycle", "stack"] {
            for count in [5, 6] {
                for explorer in [true, false] {
                    let geometry = ArrangeBoardGeometry.of(layout: layout, count: count, width: 353, isExplorer: explorer, isRegular: false)
                    Self.expectTouchTargets(geometry, isExplorer: explorer, "\(layout) \(count) \(explorer)")
                }
            }
        }
    }

    @MainActor @Test func wordsOnABoardNeverGoUnderTheFloor() {
        #expect(ArrangeWordTag.first(big: true, scale: 0.714).size == 13)
        #expect(ArrangeWordTag.first(big: false, scale: 0.8).size == 13)
        #expect(ArrangeWordTag.second(scale: 0.714).size == 11)
        #expect(ArrangeWordTag.first(big: true, scale: 1).size == 15)
    }
}

/// SK-080 E1d on the built pack (`content/.build/pack`; skipped when it is not built): every
/// board decodes, can be played, and on iPhone 16 fits the page with touch targets kept.
@MainActor
@Suite struct ArrangePackTests {
    @Test(.enabled(if: EmbeddedPack.isBuilt))
    func everyBoardOfThePackPlaysAndFitsIPhone16() async throws {
        let root = try #require(PackVoiceTests.builtPack)
        let pack = try await ContentPack.load(from: DirectoryPackSource(root: root), appVersion: MarketingVersion.current)
        #expect(pack.rejected.isEmpty, "the app (\(MarketingVersion.current)) opens every topic (SK-101 pack 2159434a3473, lượt 6 pack 3d5e5f925b61): \(pack.rejected)")
        var explorer: [String: Int] = [:]
        var found: [String] = []
        for topic in pack.library.topics {
            let isExplorer = topic.topic.ageGroup == .explorer
            for lesson in topic.lessons {
                guard case .arrangeBoard(let arrange)? = lesson.play else { continue }
                let board = arrange.board
                let name = "\(topic.topic.slug)/\(lesson.slug) \(board.layout.rawValue) \(board.slots.count)"
                found.append(name)
                #expect(board.isPlayable, "\(name) plays")
                if isExplorer { explorer[board.layout.rawValue, default: 0] += 1 }
                let fit = ArrangeFit.of(height: ArrangeFitTests.iPhone16, layout: board.layout.rawValue, slotCount: board.slots.count,
                                        bankCount: board.bankCards.count, isExplorer: isExplorer, named: !board.arrows.isEmpty,
                                        ticks: !(board.axis?.ticks ?? []).isEmpty)
                #expect(fit.fits, "\(name) fits iPhone 16: \(fit)")
                let geometry = ArrangeFitTests.geometry(fit, layout: board.layout.rawValue, count: board.slots.count,
                                                        isExplorer: isExplorer, named: !board.arrows.isEmpty)
                ArrangeFitTests.expectTouchTargets(geometry, isExplorer: isExplorer, name)
            }
        }
        print("ArrangePackTests: content_version \(pack.manifest.contentVersion), boards \(found)")
        // Pack 01df1e358c92 (29/11 tối): Explorer 7 boards, cycle 4 (one of 5 places), row 3.
        #expect(explorer.values.reduce(0, +) >= 7, "\(explorer)")
        #expect((explorer["cycle"] ?? 0) >= 4 && (explorer["row"] ?? 0) >= 3, "\(explorer)")
        #expect(found.contains { $0.hasPrefix("lon-len/vong-doi-cua-cay cycle 5") }, "Lớn lên 5: cycle of 5")
    }
}
