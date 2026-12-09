import CoreGraphics
import Foundation
import Testing
@testable import LessonPlayer

/// Duy 30/11 (iPhone 13 Pro Max, 0.3.0): a tapped card "jumped to the left, then into the
/// basket". The flight is now one arc into the slot where its disc will sit, and the discs make
/// room for it before it lands, so nothing moves sideways after the landing. Duy 07/12 (same
/// phone, still "sometimes"): the arc's progress now runs on the drawn frames (`FlightClock`).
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

    // MARK: Duy 07/12: the flight's clock runs on drawn frames (`FlightClock`)

    /// The first frame drawn is the card where it was: progress 0, whenever that frame comes
    /// (before, a `withAnimation` 16 ms after the insert could reach SwiftUI with the insert and
    /// show the card already in the basket).
    @Test func firstFrameIsTheCardWhereItWas() {
        let clock = FlightClock(duration: PlayDragMetrics.flightCompact)
        let late = Date(timeIntervalSinceReferenceDate: 1_000)
        #expect(clock.progress(at: late) == 0)
        let from = CGPoint(x: 330, y: 640), to = CGPoint(x: 196, y: 240)
        #expect(FlightPath.point(at: clock.progress(at: late), from: from, to: to) == from)
        #expect(!clock.isDone)
    }

    /// A frame drawn late (a hitch, a ProMotion screen waking from 10 Hz) moves the clock on at
    /// most `flightFrameMost`: no stretch of the arc is skipped.
    @Test func lateFrameSkipsNoStretch() {
        let clock = FlightClock(duration: PlayDragMetrics.flightCompact)
        let start = Date(timeIntervalSinceReferenceDate: 1_000)
        _ = clock.progress(at: start)
        _ = clock.progress(at: start.addingTimeInterval(0.5))
        #expect(abs(clock.elapsed - PlayDragMetrics.flightFrameMost) < 1e-9)
        #expect(!clock.isDone)
    }

    /// The same frame twice (a body evaluated again) or an earlier date adds nothing.
    @Test func sameOrEarlierFrameAddsNothing() {
        let clock = FlightClock(duration: PlayDragMetrics.flightCompact)
        let start = Date(timeIntervalSinceReferenceDate: 1_000)
        _ = clock.progress(at: start)
        let first = clock.progress(at: start.addingTimeInterval(1.0 / 120))
        #expect(clock.progress(at: start.addingTimeInterval(1.0 / 120)) == first)
        #expect(clock.progress(at: start) == first)
    }

    /// At 120 Hz the flight takes its time (340 ms compact) and every frame goes forward along
    /// the arc, towards the basket sideways, in small steps (the fastest, mid-arc, ~37 pt of a
    /// ~430 pt path); it ends exactly at the slot.
    @Test func framesAt120HzFollowTheArcToTheSlot() {
        let duration = PlayDragMetrics.flightCompact
        let clock = FlightClock(duration: duration)
        let from = CGPoint(x: 330, y: 640), to = CGPoint(x: 196, y: 240)
        let start = Date(timeIntervalSinceReferenceDate: 1_000)
        var last = clock.progress(at: start)
        var lastPoint = from
        var frames = 0
        while !clock.isDone, frames < 1_000 {
            frames += 1
            let progress = clock.progress(at: start.addingTimeInterval(Double(frames) / 120))
            #expect(progress >= last, "frame \(frames) goes back")
            let point = FlightPath.point(at: progress, from: from, to: to)
            #expect(point.x <= lastPoint.x + 0.001, "frame \(frames) goes back sideways")
            #expect(hypot(point.x - lastPoint.x, point.y - lastPoint.y) < 45, "frame \(frames) jumps")
            last = progress
            lastPoint = point
        }
        #expect(abs(Double(frames) - duration * 120) <= 1)
        #expect(last == 1)
        #expect(lastPoint == to)
    }

    /// On a screen drawing 10 frames a second the flight is stretched, not skipped: at least
    /// `duration / flightFrameMost` frames.
    @Test func slowScreenStretchesTheFlight() {
        let duration = PlayDragMetrics.flightCompact
        let clock = FlightClock(duration: duration)
        let start = Date(timeIntervalSinceReferenceDate: 1_000)
        _ = clock.progress(at: start)
        var frames = 0
        while !clock.isDone, frames < 1_000 {
            frames += 1
            _ = clock.progress(at: start.addingTimeInterval(Double(frames) * 0.1))
        }
        #expect(Double(frames) >= duration / PlayDragMetrics.flightFrameMost - 0.001)
    }

    /// The easing keeps the old curve's shape: 0 at the start, 1 at the end, a soft start and
    /// a settled end, never backwards.
    @Test func easingIsTheFlightCurve() {
        #expect(FlightClock.eased(0) == 0)
        #expect(FlightClock.eased(1) == 1)
        #expect(FlightClock.eased(0.1) < 0.1)
        #expect(FlightClock.eased(0.9) > 0.9)
        var last: CGFloat = 0
        for step in 1...100 {
            let value = FlightClock.eased(Double(step) / 100)
            #expect(value >= last - 1e-9)
            last = value
        }
    }

    /// The card lands once: the last frame and the fallback timer both call `finish`.
    @Test func finishLandsOnce() {
        var landed = 0
        let clock = FlightClock(duration: 0.26) { landed += 1 }
        clock.finish()
        clock.finish()
        #expect(landed == 1)
    }

    /// The fallback lands a flight that drew no frames, after the flight could have ended.
    @Test func fallbackComesAfterTheFlight() {
        for duration in [PlayDragMetrics.flightCompact, PlayDragMetrics.flightRegular, PlayDragMetrics.flightFromDrop] {
            #expect(PlayDragMetrics.flightFallback(duration: duration) > duration + PlayDragMetrics.flightGrace)
        }
    }
}
