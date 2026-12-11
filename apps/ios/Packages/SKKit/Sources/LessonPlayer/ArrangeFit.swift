import CoreGraphics
import Foundation

/// SK-080 (designer 29/11 chiều, spec A): the sizes of the arrange screen (Chơi `arrange_board`)
/// from the height the page has, so a board fits one iPhone screen (iPhone 16 ≈ 719) without
/// scrolling. Like `DiscovererSortLayout`: a pure struct, unit-tested; the canvas sizes are the
/// most and shrink in the designer's order, stopping as soon as everything fits. Touch targets
/// never go under the age group's (Explorer 72, Discoverer 56): the floors below keep them.
///
/// - Discoverer `cycle` / `stack` (A1, canvas 5 : 6): fixed header 56 + 4 gaps of 10 + check 66.
///   (1) bank cell 104 → 96, (2) board → × 6/7 (420 → 360), (3) message row 118 → 100,
///   (4) board → × 5/7 (300). Still over: `fits` false, the page scrolls.
/// - Explorer `cycle` / `stack` (A2): fixed header 72 + 3 gaps of 12. (1) bank cell 108 → 100
///   (4 cards or more: 100 → 88), (2) message row, (3) board → × 0.8.
/// - `row` / `axis` never shrink the board (A3: 5–6 places make a two-row snake that fits);
///   the bank and message row steps still apply when over.
///
/// SK-116 (designer 04/12 S6, S7): Discoverer banks of 5–6 cards are one horizontal strip
/// (cards 96 × 104, `stripFrom`), so the bank is always one row. The message row is at least the
/// measured height of the longest line the screen can show (`messageNeed`, measured once), so no
/// line is ever cut: the rows' 118 / 100 (Explorer 112) are floors under it. Still over after the
/// board's shrink steps: the page scrolls. `stack` shrinks its tiers' height only (the board keeps
/// its width, `ArrangeBoardGeometry` `heightScale`).
///
/// The Explorer message row is the `PlayBubbleRow`, whose speaker column (72 + 4 + 36) and
/// bubble (least 112) make it 112 high whatever the line (two lines EN + two VI = 105): the
/// designer's 122 → 108 cannot happen in that component, so the sums use its real 112 (ios-dev
/// 29/11 tối; iPhone 16 `cycle` 4 board 399 instead of the designer's 403).
public struct ArrangeFit: Equatable, Sendable {
    public var messageRow: CGFloat
    /// The board's height on the page.
    public var board: CGFloat
    /// The board against its canvas height (1: canvas size). Only `cycle` / `stack` go under 1.
    public var boardScale: CGFloat
    public var bankCell: CGFloat
    public var bankColumns: Int
    public var bankRows: Int
    /// Everything fits the page at these sizes (else the page scrolls).
    public var fits: Bool

    public static let fitTolerance: CGFloat = 1
    public static let bankGap: CGFloat = 10

    public enum Explorer {
        public static let header: CGFloat = 72
        public static let gap: CGFloat = 12
        /// header + 3 gaps (header–message, message–board, board–bank).
        public static let fixed: CGFloat = header + 3 * gap
        public static let messageRow: CGFloat = 112
        public static let bankMostFew: CGFloat = 108
        public static let bankLeastFew: CGFloat = 100
        public static let bankMostMany: CGFloat = 100
        public static let bankLeastMany: CGFloat = 88
        public static let boardLeastScale: CGFloat = 0.8
    }

    public enum Discoverer {
        public static let header: CGFloat = 56
        public static let gap: CGFloat = 10
        public static let check: CGFloat = 66
        /// header + 4 gaps (… board–bank, bank–check) + the check button.
        public static let fixed: CGFloat = header + 4 * gap + check
        public static let messageRowMost: CGFloat = 118
        public static let messageRowLeast: CGFloat = 100
        public static let bankMost: CGFloat = 104
        /// The bank cell when the page is short (SK-116: also the strip of 5–6 cards; the two-row
        /// bank of six that started at 96 is gone).
        public static let bankLeast: CGFloat = 96
        public static let boardFirstScale: CGFloat = 360.0 / 420.0
        public static let boardLeastScale: CGFloat = 300.0 / 420.0
    }

    public static func gap(isExplorer: Bool) -> CGFloat { isExplorer ? Explorer.gap : Discoverer.gap }

    /// SK-116 S6: a Discoverer bank of this many cards or more is a horizontal strip on iPhone.
    public static let stripFrom = 5
    /// SK-116 S6: a card of the strip (its height is `bankCell`, 104 → 96).
    public static let stripCardWidth: CGFloat = 96

    /// SK-166: the strip's trailing room so that its last scroll stop is a card stop. The strip
    /// rests on card edges (view aligned); with a fixed trailing room of 20 its end stop fell
    /// between two cards and the first card in view was cut by the screen's left edge
    /// (`sk151-l6-02-play`, 5 cards in 373 pt). The room is what is left of the view after the
    /// cards that fit whole, so the end stop shows the last of them whole from the page margin.
    /// A strip that does not scroll keeps `least`.
    public static func stripTrailingRoom(view: CGFloat, count: Int, gap: CGFloat,
                                         card: CGFloat = stripCardWidth, least: CGFloat) -> CGFloat {
        let pitch = card + gap
        let fit = max(Int(((view + gap) / pitch).rounded(.down)), 1)
        guard count > fit else { return least }
        return max(view - (CGFloat(fit) * card + CGFloat(fit - 1) * gap), 0)
    }

    /// The bank's columns: Explorer one row up to 4 cards, else 3; Discoverer one row up to 5.
    public static func bankColumns(count: Int, isExplorer: Bool) -> Int {
        if isExplorer { return count <= 4 ? max(count, 1) : 3 }
        return count <= 5 ? max(count, 1) : 3
    }

    public var bankHeight: CGFloat {
        CGFloat(bankRows) * bankCell + CGFloat(max(bankRows - 1, 0)) * Self.bankGap
    }

    /// The whole column for these sizes.
    public func height(isExplorer: Bool) -> CGFloat {
        (isExplorer ? Explorer.fixed : Discoverer.fixed) + messageRow + board + bankHeight
    }

    /// The canvas height of a board (350 wide).
    public static func canvasBoardHeight(layout: String, slotCount: Int, isExplorer: Bool, named: Bool = false, ticks: Bool = false) -> CGFloat {
        ArrangeBoardGeometry.of(layout: layout, count: slotCount, width: ArrangeBoardGeometry.canvasWidth, isExplorer: isExplorer,
                                isRegular: false, named: named, ticks: ticks).size.height
    }

    /// `height`: the page's height for the content (`nil` before it is measured, and on iPad:
    /// canvas sizes). `bankCount`: the cards in the bank (fixed places have none).
    /// `messageNeed`: the measured height of the message row's longest line (SK-116 S7; `nil`
    /// before it is measured).
    public static func of(height: CGFloat?, layout: String, slotCount: Int, bankCount: Int, isExplorer: Bool,
                          named: Bool = false, ticks: Bool = false, messageNeed: CGFloat? = nil) -> ArrangeFit {
        let canvas = canvasBoardHeight(layout: layout, slotCount: slotCount, isExplorer: isExplorer, named: named, ticks: ticks)
        let strip = !isExplorer && bankCount >= stripFrom
        let columns = strip ? bankCount : bankColumns(count: bankCount, isExplorer: isExplorer)
        let rows = max(1, Int((Double(bankCount) / Double(columns)).rounded(.up)))
        let many = isExplorer ? bankCount > 3 : false
        let bankMost = isExplorer ? (many ? Explorer.bankMostMany : Explorer.bankMostFew) : Discoverer.bankMost
        let bankLeast = isExplorer ? (many ? Explorer.bankLeastMany : Explorer.bankLeastFew) : Discoverer.bankLeast
        let need = (messageNeed ?? 0).rounded(.up)
        let messageLeast = max(Discoverer.messageRowLeast, need)
        var fit = ArrangeFit(messageRow: isExplorer ? max(Explorer.messageRow, need) : max(Discoverer.messageRowMost, need), board: canvas,
                             boardScale: 1, bankCell: bankMost, bankColumns: columns, bankRows: rows, fits: true)
        guard let height, height > 0 else { return fit }
        let shrinks = layout == "cycle" || layout == "stack"
        func over() -> CGFloat { fit.height(isExplorer: isExplorer) - height }
        func shrinkBoard(to least: CGFloat) {
            guard shrinks, over() > 0 else { return }
            // The floor to the hundredth, so 420 × 6/7 is 360, not 359.99….
            let floor = (canvas * least * 100).rounded() / 100
            fit.board = max(floor, (fit.board - over()).rounded(.down))
            fit.boardScale = fit.board / canvas
        }
        if over() > 0 { fit.bankCell = max(bankLeast, (fit.bankCell - over() / CGFloat(rows)).rounded(.down)) }
        if isExplorer {
            shrinkBoard(to: Explorer.boardLeastScale)
        } else {
            shrinkBoard(to: Discoverer.boardFirstScale)
            if over() > 0 { fit.messageRow = max(messageLeast, (fit.messageRow - over()).rounded(.down)) }
            shrinkBoard(to: Discoverer.boardLeastScale)
        }
        fit.fits = over() <= fitTolerance
        return fit
    }
}
