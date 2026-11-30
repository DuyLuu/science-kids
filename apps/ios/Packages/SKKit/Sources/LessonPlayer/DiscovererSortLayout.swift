import CoreGraphics
import Foundation

/// SK-079 B (designer 28–29/11, canvas `Discoverer-Play-Sort`): the sizes of the Discoverer basket
/// screen (every basket at once, words on the baskets and the cards), from the height the page
/// has, so three baskets and eight cards fit one screen without scrolling.
///
/// The canvas is 390 × 844 with no status bar or home indicator; an iPhone 16 page (safe area,
/// the screen's paddings) is about 719 high, so the canvas sizes are the most and shrink in this
/// order (ios-dev chốt qua đêm, Duy xem lại): the shelf cells first (140 or 118 → 100), then the
/// baskets (210 → 186), then the message row (118 → 100). Touch targets stay ≥ 56.
///
/// iPhone: header 56 · 10 · message row 118 · 10 · 8 (the discs above the mouths) + baskets 210 ·
/// 10 · shelf (3 columns always; 4–6 cards 2 rows of 140, 7–8 cards 3 rows of 118). iPad (§7):
/// baskets 280 (landscape 260), shelf 4 columns of 150 (landscape 130).
public struct DiscovererSortLayout: Equatable, Sendable {
    public var messageRow: CGFloat
    public var basket: CGFloat
    public var columns: Int
    public var cell: CGFloat
    /// Everything fits the page at these sizes (else the page scrolls and a drag needs a hold).
    public var fits: Bool

    public static let header: CGFloat = 56
    public static let gap: CGFloat = 10
    /// Above the baskets: the discs stand 8 above the mouths.
    public static let discRoom: CGFloat = 8
    public static let basketsToShelf: CGFloat = 10
    /// SK-079 (designer 29/11 §2.2): 112 → 118 so a one-language hint of five lines fits.
    public static let messageRowMost: CGFloat = 118
    public static let messageRowLeast: CGFloat = 100
    public static let basketMost: CGFloat = 210
    public static let basketLeast: CGFloat = 186
    public static let cellTwoRows: CGFloat = 140
    public static let cellThreeRows: CGFloat = 118
    public static let cellLeast: CGFloat = 100
    public static let regularBasketMost: CGFloat = 280
    public static let regularBasketLeast: CGFloat = 260
    public static let regularCellMost: CGFloat = 150
    public static let regularCellLeast: CGFloat = 130
    /// Under a cell's picture: its name (two lines of 13 pt), the gap and the cell's padding
    /// (canvas: cell 140 → picture 88, 118 → 68).
    public static let cellTextAndPadding: CGFloat = 50
    public static let fitTolerance: CGFloat = 1

    /// The picture's height in a shelf cell.
    public var picture: CGFloat { cell - Self.cellTextAndPadding }

    public func rows(itemCount: Int) -> Int {
        max(1, Int((Double(itemCount) / Double(max(columns, 1))).rounded(.up)))
    }

    public func shelfHeight(itemCount: Int) -> CGFloat {
        let rows = rows(itemCount: itemCount)
        return CGFloat(rows) * cell + CGFloat(rows - 1) * Self.gap
    }

    /// The whole column: header, message row, baskets, shelf.
    public func height(itemCount: Int) -> CGFloat {
        Self.header + Self.gap + messageRow + Self.gap + Self.discRoom + basket + Self.basketsToShelf + shelfHeight(itemCount: itemCount)
    }

    /// `height`: the page's height for the content (`nil` before it is measured: canvas sizes).
    public static func of(height: CGFloat?, itemCount: Int, isRegular: Bool) -> DiscovererSortLayout {
        let columns = isRegular ? 4 : 3
        let rows = max(1, Int((Double(itemCount) / Double(columns)).rounded(.up)))
        let cellMost = isRegular ? regularCellMost : (rows <= 2 ? cellTwoRows : cellThreeRows)
        var layout = DiscovererSortLayout(messageRow: messageRowMost, basket: isRegular ? regularBasketMost : basketMost,
                                          columns: columns, cell: cellMost, fits: true)
        guard let height, height > 0 else { return layout }
        func over() -> CGFloat { layout.height(itemCount: itemCount) - height }
        if over() > 0 { layout.cell = max(isRegular ? regularCellLeast : cellLeast, (layout.cell - over() / CGFloat(rows)).rounded(.down)) }
        if over() > 0 { layout.basket = max(isRegular ? regularBasketLeast : basketLeast, (layout.basket - over()).rounded(.down)) }
        if over() > 0, !isRegular { layout.messageRow = max(messageRowLeast, (layout.messageRow - over()).rounded(.down)) }
        layout.fits = over() <= fitTolerance
        return layout
    }

    /// The shelf grid for the drag mode (`PlayDragMode`).
    public var shelf: PlayShelfLayout.Shelf { PlayShelfLayout.Shelf(columns: columns, cell: cell) }
}
