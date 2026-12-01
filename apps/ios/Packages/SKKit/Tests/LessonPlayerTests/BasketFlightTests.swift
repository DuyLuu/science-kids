import CoreGraphics
import Foundation
import Testing
@testable import LessonPlayer

/// Duy 30/11 (iPhone 13 Pro Max, 0.3.0): a tapped card "jumped to the left, then into the
/// basket". The flight is now one arc into the slot where its disc will sit, and the discs make
/// room for it before it lands, so nothing moves sideways after the landing.
@MainActor @Suite struct BasketFlightTests {
    @Test func arcStartsAtTheCardAndEndsInTheSlot() {
        let from = CGPoint(x: 330, y: 640), to = CGPoint(x: 196, y: 240)
        #expect(FlightPath.point(at: 0, from: from, to: to) == from)
        #expect(FlightPath.point(at: 1, from: from, to: to) == to)
    }

    /// Every step of the arc goes towards the basket sideways (never away from it, no "left
    /// then right"), and no frame jumps more than a fair share of the way.
    @Test func arcNeverTurnsBackSideways() {
        for from in [CGPoint(x: 60, y: 640), CGPoint(x: 196, y: 700), CGPoint(x: 330, y: 640)] {
            let to = CGPoint(x: 196, y: 240)
            var last = from
            let steps = 30
            for step in 1...steps {
                let point = FlightPath.point(at: CGFloat(step) / CGFloat(steps), from: from, to: to)
                let towards = (to.x - from.x).sign == .minus ? point.x <= last.x + 0.001 : point.x >= last.x - 0.001
                #expect(towards, "from \(from): step \(step) goes back sideways")
                #expect(hypot(point.x - last.x, point.y - last.y) < 60, "from \(from): step \(step) jumps")
                last = point
            }
        }
    }

    /// The arc rises above the basket's mouth a little, at most `flightArcMost`.
    @Test func arcRisesALittle() {
        let from = CGPoint(x: 330, y: 640), to = CGPoint(x: 196, y: 240)
        let control = FlightPath.control(from: from, to: to)
        #expect(control.y < to.y)
        #expect(to.y - control.y <= PlayDragMetrics.flightArcMost)
    }

    /// One-basket screen: the slots are the row the basket drew before (centred, 54 across,
    /// overlapping 14 for two or three, 22 from four), and the first n slots of n + 1 hold the
    /// discs already in, so the new disc lands in the last one.
    @Test func oneBasketSlotsMatchTheRow() {
        let sheet = OneBasketLayout.sheet.width
        #expect(abs(OneBasketFace.discCenter(index: 0, count: 1).x - sheet / 2) < 0.001)
        let two = (0..<2).map { OneBasketFace.discCenter(index: $0, count: 2).x }
        #expect(abs(two[1] - two[0] - 40) < 0.001)
        #expect(abs((two[0] + two[1]) / 2 - sheet / 2) < 0.001)
        let four = (0..<4).map { OneBasketFace.discCenter(index: $0, count: 4).x }
        #expect(abs(four[1] - four[0] - 32) < 0.001)
        #expect(abs((four[0] + four[3]) / 2 - sheet / 2) < 0.001)
    }

    /// Row-of-baskets screen: the slots stay inside the basket and centred.
    @Test func rowBasketSlotsFitTheBasket() {
        let look = SortBasketLook.screen(groupCount: 3, isRegular: false)
        let width: CGFloat = 109
        for count in 1...6 {
            let xs = (0..<count).map { SortBasketFace.discCenter(index: $0, count: count, width: width, look: look).x }
            #expect(abs((xs.first! + xs.last!) / 2 - width / 2) < 0.001, "count \(count) centred")
            #expect(xs.first! - look.disc / 2 >= -0.001, "count \(count) inside")
        }
    }

    /// SK-090 (1, designer 01/12): a tap flies 420 ms on regular width (iPad), 340 ms compact;
    /// a drop flies 260 ms on every size.
    @Test func tapFlightIsLongerOnRegularWidth() {
        #expect(PlayDragMetrics.flight(isRegular: false) == 0.34)
        #expect(PlayDragMetrics.flight(isRegular: true) == 0.42)
        #expect(PlayDragMetrics.flightFromDrop == 0.26)
    }
}
