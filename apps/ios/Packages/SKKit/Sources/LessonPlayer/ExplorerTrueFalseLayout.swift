import CoreGraphics

/// SK-084 (designer 29/11 "Ô `true_false` bị thanh mũi tên che"): once an Explorer true / false
/// is done, the arrow bar (`BottomBar`, in the bottom safe area inset) takes 95 of the page and
/// the bubble grows with the feedback and the explanation, so the thumbs up / down cells went under
/// the bar. The question's photo and the cells shrink so the cells stay whole above the bar.
///
/// `room` is what is left for the photo and the cells: the page above the bar, minus the fixed
/// parts of the column (`fixed`: top padding 18, top bar 72, three gaps of 12, the cells' bottom
/// padding 6, the column's bottom padding 22) and the bubble. Shrink order: the photo 250 → 160,
/// then the cells 168 → 136, then the photo 160 → 120; still too tall → 120 / 136 and the page
/// scrolls to the right cell (`needsScroll`). The cells' glyph is the cell − 36.
/// Only while the bar shows; an open question keeps 250 / 168. iPhone only (iPad has the room).
public struct ExplorerTrueFalseLayout: Equatable, Sendable {
    public var photo: CGFloat
    public var cell: CGFloat
    /// The cells do not fit even at the least sizes: scroll to the right one (designer §3).
    public var needsScroll: Bool

    public static let photoMost: CGFloat = 250
    public static let photoFirstStop: CGFloat = 160
    public static let photoLeast: CGFloat = 120
    public static let cellMost: CGFloat = 168
    public static let cellLeast: CGFloat = 136
    public static let glyphInset: CGFloat = 36
    /// 18 + 72 + 12 + 12 + 12 + 6 + 22.
    public static let fixed: CGFloat = 154
    /// The cells' bottom stays this far above the bar (padding 6 + 22): room for the lower layer
    /// (7 × 1.10) and the bounce.
    public static let barGap: CGFloat = 28
    /// The resize runs with the bar's `rise`: 220 ms, curve (.2, .8, .2, 1); bậc 2 starts after it.
    public static let resizeDuration: Double = 0.22
    /// The scroll of §3: 280 ms, the same curve, before the lift and the bounce.
    public static let scrollDuration: Double = 0.28

    public static let open = ExplorerTrueFalseLayout(photo: photoMost, cell: cellMost, needsScroll: false)

    public var glyph: CGFloat { cell - Self.glyphInset }

    /// `visible`: the page's height above the bar; `bubble`: the bubble's height once done.
    public static func room(visible: CGFloat, bubble: CGFloat) -> CGFloat {
        visible - fixed - bubble
    }

    public static func of(room: CGFloat) -> ExplorerTrueFalseLayout {
        var layout = open
        if layout.photo + layout.cell <= room { return layout }
        layout.photo = max(photoFirstStop, room - layout.cell)
        layout.cell = min(cellMost, max(cellLeast, room - layout.photo))
        layout.photo = min(layout.photo, max(photoLeast, room - layout.cell))
        layout.needsScroll = layout.photo + layout.cell > room + 0.5
        return layout
    }
}
