import CoreGraphics
import Testing
@testable import LessonPlayer

/// SK-166 (`sk151-l6-02-play`): the strip of 5–6 cards (96 wide, gap 10) rests on card edges and
/// its end stop is a card stop, so no card in view is cut by the screen's left edge. iPhone 16:
/// the strip's view is 348 + 5 + 20 = 373 pt; iPhone 16e (375 wide) 355; Pro Max (440) 420.
@Suite struct StripStopsTests {
    static let gap: CGFloat = 10
    static let pitch: CGFloat = ArrangeFit.stripCardWidth + gap

    /// The farthest scroll offset with this trailing room.
    static func endOffset(view: CGFloat, count: Int, room: CGFloat) -> CGFloat {
        CGFloat(count) * ArrangeFit.stripCardWidth + CGFloat(count - 1) * gap + room - view
    }

    @Test(arguments: [(CGFloat(373), 5), (373, 6), (355, 5), (355, 6), (420, 5), (420, 6)])
    func endStopIsACardStop(view: CGFloat, count: Int) {
        let room = ArrangeFit.stripTrailingRoom(view: view, count: count, gap: Self.gap, least: 20)
        let end = Self.endOffset(view: view, count: count, room: room)
        #expect(end > 0, "the strip scrolls")
        let stops = end / Self.pitch
        #expect(abs(stops - stops.rounded()) < 0.001, "end offset \(end) is \(stops) cards")
        // At the end stop the last card ends inside the view.
        let lastEnd = CGFloat(count) * Self.pitch - Self.gap - end
        #expect(lastEnd <= view + 0.001)
    }

    @Test func iPhone16RoomAndPeek() {
        // 3 cards fit whole (308): room 65; at the start the fourth card still peeks 55 pt.
        #expect(ArrangeFit.stripTrailingRoom(view: 373, count: 5, gap: Self.gap, least: 20) == 65)
    }

    @Test func aStripThatDoesNotScrollKeepsLeast() {
        #expect(ArrangeFit.stripTrailingRoom(view: 600, count: 5, gap: Self.gap, least: 20) == 20)
    }
}
