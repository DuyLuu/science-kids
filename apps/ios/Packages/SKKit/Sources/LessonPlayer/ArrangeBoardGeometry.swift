import CoreGraphics

/// SK-080 (designer đợt 0 §2, canvas `Explorer-Arrange-*`, `Discoverer-Arrange-*`): where the
/// places of a board sit, without SwiftUI (unit-tested). The canvas board is 350 wide; the app
/// scales it to the board's width (iPhone 1, iPad up to 1.55), touch targets never below the age
/// group's.
///
/// | Layout | Explorer (one place at a time) | Discoverer (place, then check) |
/// | --- | --- | --- |
/// | `row` | places 96 × 100, arrow room 31 (18 from 4 places) | places 70 × 120, arrow room 23 |
/// | `axis` | as `row`, a paper wedge under them, small and big dots at the ends | as `row`, the wedge, the two end words under it |
/// | `cycle` | board 440, places 100 × 100 round from the top, clockwise | board 420, places 100 × 122, four corners, from the bottom left, clockwise |
/// | `stack` | board 450, tiers of 150, a place 110 in the middle of each | board 420, tiers of 105, a place 120 × 96 at the right, the tier's word at the left |
///
/// Designer 29/11 chiều A3 (5 places or more; a single row would make places of ≈ 55, under the
/// touch target): `row` folds into a two-row snake (`snake`), top row left → right, an arrow
/// straight down in the last column, bottom row right → left (Explorer places 96 × 100, columns
/// 0 · 127 · 254, rows 44 apart, board 260; Discoverer 92 × 112, columns 0 · 129 · 258, rows 40
/// apart (48 with named arrows), board 280). `axis` never folds. `cycle` 5 (Explorer and
/// Discoverer) and 6 (Explorer) use the designer's centres instead of an even ellipse.
public struct ArrangeBoardGeometry: Equatable, Sendable {
    /// Frames of the places, in `slots[]` order, in the board's coordinates.
    public var slots: [CGRect]
    public var size: CGSize
    /// Arrows between places: indices into `slots` (row: each to the next; cycle: and the last to
    /// the first). Axis and stack have none.
    public var arrows: [Arrow]
    /// `axis`: the wedge under the places.
    public var wedge: CGRect?
    /// `stack`: each tier's band (for the word at its left).
    public var tiers: [CGRect]
    public var scale: CGFloat
    /// `row` with 5 places or more: two rows (the snake), the places in `slots[]` order along it.
    public var snake: Bool = false
    /// SK-116 S4: the snake's columns (3; Discoverer `row` 4 on iPhone folds 2 × 2).
    public var columns: Int = 0
    /// SK-116 S5 (Discoverer `axis` 5–6 on iPhone): places on two staggered rows either side of
    /// the wedge, each joined to it by a paper foot (`feet`, filled, no stroke).
    public var staggered: Bool = false
    public var feet: [CGRect] = []
    /// `axis`: the top of the line under the board for the ticks and the two end words.
    public var axisFoot: CGFloat? = nil

    public struct Arrow: Equatable, Sendable {
        public var from: Int
        public var to: Int
        /// `cycle`: the arrow bows out from the board's centre.
        public var curved: Bool
    }

    public static let canvasWidth: CGFloat = 350
    public static let regularScaleMost: CGFloat = 1.55

    /// Below the row of places: room for the named arrows' tags (row) or the wedge and the end
    /// words (axis).
    public static let arrowTagRoom: CGFloat = 30
    public static let wedgeHeight: CGFloat = 14
    public static let wedgeGap: CGFloat = 12
    public static let endWordsRoom: CGFloat = 34
    public static let tickRoom: CGFloat = 26

    /// `width`: the board's width; `count`: the places; `named`: the board has named arrows
    /// (row: a line of tags under the places); `ticks`: axis marks.
    ///
    /// SK-116 S4 (designer 04/12): on iPhone (`!isRegular`) the Discoverer boards give every card
    /// face a name column ≥ 66 pt: `row` 4 folds 2 × 2, `axis` 4 places 80 × 112, `axis` 5–6
    /// staggered on two rows, `cycle` 5 places 100 × 112, `stack` places 150 wide (a landscape
    /// face). `heightScale` (Discoverer `stack` on iPhone): the fit shrinks only the tiers' height,
    /// the board keeps its width. iPad and Explorer keep their SK-080 / SK-112 sizes.
    public static func of(layout: String, count: Int, width: CGFloat, isExplorer: Bool, isRegular: Bool,
                          named: Bool = false, ticks: Bool = false, heightScale: CGFloat = 1) -> ArrangeBoardGeometry {
        of(layout: layout, count: count, width: width, isExplorer: isExplorer, scaleMost: isRegular ? regularScaleMost : 1,
           named: named, ticks: ticks, phone: !isRegular, heightScale: heightScale)
    }

    /// SK-116 S8 (iPad): a shrunk Discoverer board never gives a card face a name narrower than
    /// this (the name column 70); short of room, the board's zone scrolls.
    public static let leastNamedSlotWidth: CGFloat = 80

    /// The narrowest place of the board.
    public var narrowestSlot: CGFloat { slots.map(\.width).min() ?? 0 }

    /// SK-112 T5 (iPad): the board kept within `height` (its zone), as wide as `width`. The
    /// scale goes down until the board fits (never under 0.5); `nil`: no limit.
    public static func of(layout: String, count: Int, width: CGFloat, isExplorer: Bool, isRegular: Bool,
                          named: Bool = false, ticks: Bool = false, heightScale: CGFloat = 1, heightLimit: CGFloat?) -> ArrangeBoardGeometry {
        var most: CGFloat = isRegular ? regularScaleMost : 1
        func make() -> ArrangeBoardGeometry {
            of(layout: layout, count: count, width: width, isExplorer: isExplorer, scaleMost: most, named: named, ticks: ticks,
               phone: !isRegular, heightScale: heightScale)
        }
        var geometry = make()
        guard let heightLimit, heightLimit > 0 else { return geometry }
        // The height follows the scale (stack, cycle, snake) or nearly (a row narrowed by its
        // width), so a few passes settle it.
        for _ in 0..<4 where geometry.size.height > heightLimit + 0.5 && geometry.scale > 0.5 {
            most = max(geometry.scale * heightLimit / geometry.size.height, 0.5)
            // SK-116 S8: names stay readable (a place ≥ 80); the zone scrolls instead.
            if !isExplorer, geometry.narrowestSlot > 0 {
                most = max(most, geometry.scale * leastNamedSlotWidth / geometry.narrowestSlot)
            }
            guard most < geometry.scale - 0.001 else { break }
            geometry = make()
        }
        return geometry
    }

    private static func of(layout: String, count: Int, width: CGFloat, isExplorer: Bool, scaleMost: CGFloat,
                           named: Bool, ticks: Bool, phone: Bool, heightScale: CGFloat) -> ArrangeBoardGeometry {
        let count = max(count, 1)
        let scale = min(scaleMost, max(width / canvasWidth, 0.5))
        // SK-116 S4: the wider Discoverer faces on iPhone.
        let wide = phone && !isExplorer
        switch layout {
        case "cycle": return cycle(count: count, width: width, scale: scale, isExplorer: isExplorer, wide: wide)
        case "stack": return stack(count: count, width: width, scale: scale, isExplorer: isExplorer, wide: wide,
                                   heightScale: wide ? min(max(heightScale, 0.5), 1) : 1)
        default:
            if layout != "axis", count >= snakeFrom {
                return snake(count: count, width: width, scale: scale, isExplorer: isExplorer, named: named)
            }
            if wide, layout != "axis", count == 4 {
                return snake(count: count, width: width, scale: scale, isExplorer: false, named: named, columns: 2,
                             cellSize: CGSize(width: 132, height: 112))
            }
            if wide, layout == "axis", count >= 5 {
                return staggeredAxis(count: count, width: width, scale: scale, ticks: ticks)
            }
            return row(count: count, width: width, scale: scale, isExplorer: isExplorer,
                       axis: layout == "axis", named: named, ticks: ticks, wide: wide)
        }
    }

    /// A `row` of this many places or more folds into two rows.
    public static let snakeFrom = 5
    static let snakeColumns = 3

    /// Designer A3: three columns, rows going back and forth; the canvas sizes scaled to the width.
    /// SK-116 S4: `columns` 2 and a cell of 132 × 112 for the Discoverer `row` 4 on iPhone
    /// (columns 86 apart, the turn straight down in the right column).
    private static func snake(count: Int, width: CGFloat, scale: CGFloat, isExplorer: Bool, named: Bool,
                              columns snakeColumns: Int = snakeColumns, cellSize: CGSize? = nil) -> ArrangeBoardGeometry {
        let base = cellSize ?? CGSize(width: isExplorer ? 96 : 92, height: isExplorer ? 100 : 112)
        let cell = CGSize(width: base.width * scale, height: base.height * scale)
        let columnGap = (canvasWidth * scale - CGFloat(snakeColumns) * cell.width) / CGFloat(snakeColumns - 1)
        let rowGap = (isExplorer ? 44 : (named ? 48 : 40)) * scale
        let top = 8 * scale
        let rowWidth = CGFloat(snakeColumns) * cell.width + CGFloat(snakeColumns - 1) * columnGap
        let left = (width - rowWidth) / 2
        let rows = Int((Double(count) / Double(snakeColumns)).rounded(.up))
        let slots = (0..<count).map { index -> CGRect in
            let row = index / snakeColumns
            let step = index % snakeColumns
            let column = row.isMultiple(of: 2) ? step : snakeColumns - 1 - step
            return CGRect(x: left + CGFloat(column) * (cell.width + columnGap), y: top + CGFloat(row) * (cell.height + rowGap),
                          width: cell.width, height: cell.height)
        }
        var height = top + CGFloat(rows) * cell.height + CGFloat(rows - 1) * rowGap + top
        // Named arrows of the last row: their tags under it, as on a plain row.
        if named { height += arrowTagRoom * scale }
        let arrows = (0..<(count - 1)).map { Arrow(from: $0, to: $0 + 1, curved: false) }
        return ArrangeBoardGeometry(slots: slots, size: CGSize(width: width, height: height), arrows: arrows, wedge: nil, tiers: [],
                                    scale: scale, snake: true, columns: snakeColumns)
    }

    /// SK-116 S5 (canvas `Discoverer-Arrange-LongLabels`, state 1–2): `axis` 5–6 on iPhone. Places
    /// 104 × 108 (5) / 92 × 108 (6), centres spread evenly across the canvas width; places 1, 3,
    /// 5 (reading order) on the top row (y 8), 2, 4, 6 on the bottom row (y 150); the wedge between
    /// them (y 126, 14 high, the whole width); a paper foot 6 wide joins each place to the wedge;
    /// the end words under the bottom row. Board 300 (326 with ticks).
    private static func staggeredAxis(count: Int, width: CGFloat, scale: CGFloat, ticks: Bool) -> ArrangeBoardGeometry {
        let cell = CGSize(width: (count == 5 ? 104 : 92) * scale, height: 108 * scale)
        let rowWidth = canvasWidth * scale
        let left = (width - rowWidth) / 2
        let step = count > 1 ? (rowWidth - cell.width) / CGFloat(count - 1) : 0
        let wedge = CGRect(x: left, y: 126 * scale, width: rowWidth, height: wedgeHeight * scale)
        let foot = CGSize(width: 6 * scale, height: 12 * scale)
        var slots: [CGRect] = []
        var feet: [CGRect] = []
        for index in 0..<count {
            let top = index.isMultiple(of: 2)
            let slot = CGRect(x: left + CGFloat(index) * step, y: (top ? 8 : 150) * scale, width: cell.width, height: cell.height)
            slots.append(slot)
            // The foot overlaps the wedge by 2, so the two read as one piece of paper.
            feet.append(CGRect(x: slot.midX - foot.width / 2, y: top ? slot.maxY : wedge.maxY - 2 * scale,
                               width: foot.width, height: foot.height))
        }
        let height = (300 + (ticks ? tickRoom : 0)) * scale
        return ArrangeBoardGeometry(slots: slots, size: CGSize(width: width, height: height), arrows: [], wedge: wedge, tiers: [],
                                    scale: scale, staggered: true, feet: feet, axisFoot: 266 * scale)
    }

    private static func row(count: Int, width: CGFloat, scale: CGFloat, isExplorer: Bool, axis: Bool, named: Bool, ticks: Bool,
                            wide: Bool) -> ArrangeBoardGeometry {
        // Explorer with 4 places or more: the arrow room narrows (31 → 18) so a place stays ≥ 72.
        // Designer 29/11 chiều A3: `axis` has no arrows, its gap is 12 (Explorer) / 10.
        // SK-116 S4: the Discoverer `axis` 4 on iPhone: places 80 × 112, 6 apart.
        let axisFour = wide && axis && count == 4
        let arrowGap: CGFloat = isExplorer ? (count >= 4 ? 18 : 31) : 23
        let gap = (axis ? (isExplorer ? 12 : (axisFour ? 6 : 10)) : arrowGap) * scale
        let most = axisFour ? CGSize(width: 80 * scale, height: 112 * scale)
            : CGSize(width: (isExplorer ? 96 : 70) * scale, height: (isExplorer ? 100 : 120) * scale)
        let w = min(most.width * (count <= 3 ? 1.15 : 1), (width - CGFloat(count - 1) * gap) / CGFloat(count))
        let h = axisFour ? most.height : max(w * most.height / most.width, w)
        let rowWidth = CGFloat(count) * w + CGFloat(count - 1) * gap
        let left = (width - rowWidth) / 2
        let top = 8 * scale
        let slots = (0..<count).map { CGRect(x: left + CGFloat($0) * (w + gap), y: top, width: w, height: h) }
        var height = top + h + 8 * scale
        var wedge: CGRect?
        if axis {
            wedge = CGRect(x: left, y: top + h + wedgeGap * scale, width: rowWidth, height: wedgeHeight * scale)
            height = top + h + (wedgeGap + wedgeHeight) * scale + (ticks ? tickRoom * scale : 0) + endWordsRoom * scale
        } else if named {
            height += arrowTagRoom * scale
        }
        let arrows = axis ? [] : (0..<(count - 1)).map { Arrow(from: $0, to: $0 + 1, curved: false) }
        return ArrangeBoardGeometry(slots: slots, size: CGSize(width: width, height: height), arrows: arrows, wedge: wedge, tiers: [], scale: scale,
                                    axisFoot: wedge.map { $0.maxY + 10 * scale })
    }

    private static func cycle(count: Int, width: CGFloat, scale: CGFloat, isExplorer: Bool, wide: Bool) -> ArrangeBoardGeometry {
        let height = (isExplorer ? 440 : 420) * scale
        let slot = CGSize(width: 100 * scale, height: (isExplorer ? 100 : 122) * scale)
        let inset = 14 * scale
        let center = CGPoint(x: width / 2, y: height / 2)
        var centres: [CGPoint]
        if let preset = cyclePreset(count: count, isExplorer: isExplorer, wide: wide) {
            // Designer A3: centres in the 350-wide canvas, scaled and centred across the width.
            let left = (width - canvasWidth * scale) / 2
            let side = CGSize(width: preset.side.width * scale, height: preset.side.height * scale)
            let slots = preset.centres.map { CGRect(x: left + $0.x * scale - side.width / 2, y: $0.y * scale - side.height / 2,
                                                   width: side.width, height: side.height) }
            let arrows = (0..<count).map { Arrow(from: $0, to: ($0 + 1) % count, curved: true) }
            return ArrangeBoardGeometry(slots: slots, size: CGSize(width: width, height: height), arrows: arrows,
                                        wedge: nil, tiers: [], scale: scale)
        }
        if !isExplorer, count == 4 {
            // Four corners from the bottom left, clockwise (the sea, then up, across, down).
            let l = inset + slot.width / 2, r = width - inset - slot.width / 2
            let t = inset + slot.height / 2, b = height - inset - slot.height / 2
            centres = [CGPoint(x: l, y: b), CGPoint(x: l, y: t), CGPoint(x: r, y: t), CGPoint(x: r, y: b)]
        } else {
            let rx = width / 2 - inset - slot.width / 2
            let ry = height / 2 - inset - slot.height / 2
            centres = (0..<count).map { index in
                let angle = -CGFloat.pi / 2 + 2 * .pi * CGFloat(index) / CGFloat(count)
                return CGPoint(x: center.x + rx * cos(angle), y: center.y + ry * sin(angle))
            }
        }
        let slots = centres.map { CGRect(x: $0.x - slot.width / 2, y: $0.y - slot.height / 2, width: slot.width, height: slot.height) }
        let arrows = (0..<count).map { Arrow(from: $0, to: ($0 + 1) % count, curved: true) }
        return ArrangeBoardGeometry(slots: slots, size: CGSize(width: width, height: height), arrows: count > 1 ? arrows : [],
                                    wedge: nil, tiers: [], scale: scale)
    }

    /// Designer 29/11 chiều A3: `cycle` 5 (Explorer 92, Discoverer 88 × 108) and 6 (Explorer 84)
    /// places, centres in the canvas (Explorer 350 × 440, Discoverer 350 × 420), from the top,
    /// clockwise.
    /// SK-116 S4 (`wide`, Discoverer on iPhone): `cycle` 5 places 100 × 112 round the same centres;
    /// `cycle` 6 a hexagon of 100 × 112.
    static func cyclePreset(count: Int, isExplorer: Bool, wide: Bool = false) -> (side: CGSize, centres: [CGPoint])? {
        switch (isExplorer, count) {
        case (true, 5):
            return (CGSize(width: 92, height: 92), [CGPoint(x: 175, y: 60), CGPoint(x: 300, y: 196), CGPoint(x: 250, y: 374),
                                                    CGPoint(x: 100, y: 374), CGPoint(x: 50, y: 196)])
        case (true, 6):
            return (CGSize(width: 84, height: 84), [CGPoint(x: 175, y: 50), CGPoint(x: 296, y: 150), CGPoint(x: 296, y: 290),
                                                    CGPoint(x: 175, y: 390), CGPoint(x: 54, y: 290), CGPoint(x: 54, y: 150)])
        case (false, 5):
            return (wide ? CGSize(width: 100, height: 112) : CGSize(width: 88, height: 108), [CGPoint(x: 175, y: 62), CGPoint(x: 296, y: 186), CGPoint(x: 250, y: 350),
                                                     CGPoint(x: 100, y: 350), CGPoint(x: 54, y: 186)])
        case (false, 6) where wide:
            // SK-116 (ios-dev 05/12): the even ellipse put places 1 and 2 of six 95 apart for a
            // place 100 wide (they overlapped); a hexagon like Explorer's, places 100 × 112.
            return (CGSize(width: 100, height: 112), [CGPoint(x: 175, y: 62), CGPoint(x: 296, y: 166), CGPoint(x: 296, y: 298),
                                                      CGPoint(x: 175, y: 358), CGPoint(x: 54, y: 298), CGPoint(x: 54, y: 166)])
        default: return nil
        }
    }

    /// SK-116 S4 (`wide`, Discoverer on iPhone): places 150 wide, 8 from the right edge, for a
    /// landscape face (picture left, name right); the fit shrinks the tiers' height only
    /// (`heightScale`), a place never under 56 high (the touch target, × `scale` on iPad, never
    /// shrunk under 56) while the tier allows.
    private static func stack(count: Int, width: CGFloat, scale: CGFloat, isExplorer: Bool, wide: Bool, heightScale: CGFloat) -> ArrangeBoardGeometry {
        let tier = (isExplorer ? (count <= 3 ? 150 : 112) : (count <= 4 ? 105 : 84)) * scale * heightScale
        let height = tier * CGFloat(count)
        var slots: [CGRect] = []
        var tiers: [CGRect] = []
        for index in 0..<count {
            let band = CGRect(x: 0, y: CGFloat(index) * tier, width: width, height: tier)
            tiers.append(band)
            if isExplorer {
                let side = min(110 * scale, tier - 16 * scale)
                slots.append(CGRect(x: band.midX - side / 2, y: band.midY - side / 2, width: side, height: side))
            } else if wide {
                let size = CGSize(width: 150 * scale, height: max(min(96 * scale, tier - 9 * scale), min(max(56, 56 * scale), tier)))
                slots.append(CGRect(x: width - size.width - 8 * scale, y: band.midY - size.height / 2, width: size.width, height: size.height))
            } else {
                let size = CGSize(width: 120 * scale, height: min(96 * scale, tier - 9 * scale))
                slots.append(CGRect(x: width - size.width - 8 * scale, y: band.midY - size.height / 2, width: size.width, height: size.height))
            }
        }
        return ArrangeBoardGeometry(slots: slots, size: CGSize(width: width, height: height), arrows: [], wedge: nil, tiers: tiers, scale: scale)
    }

    /// Where an arrow starts and ends (on the places' edges) and its bend (the control point of a
    /// quadratic curve; for a straight arrow the middle).
    public func arrowPath(_ arrow: Arrow) -> (start: CGPoint, control: CGPoint, end: CGPoint)? {
        guard slots.indices.contains(arrow.from), slots.indices.contains(arrow.to) else { return nil }
        let a = slots[arrow.from], b = slots[arrow.to]
        if !arrow.curved {
            let pad = 4 * scale
            let start: CGPoint, end: CGPoint
            if abs(a.midX - b.midX) < 1 {
                // The snake's turn: straight down (or up) in the column.
                let down = b.midY > a.midY
                start = CGPoint(x: a.midX, y: down ? a.maxY + pad : a.minY - pad)
                end = CGPoint(x: b.midX, y: down ? b.minY - pad : b.maxY + pad)
            } else {
                let right = b.midX > a.midX
                let y = a.midY
                start = CGPoint(x: right ? a.maxX + pad : a.minX - pad, y: y)
                end = CGPoint(x: right ? b.minX - pad : b.maxX + pad, y: y)
            }
            return (start, CGPoint(x: (start.x + end.x) / 2, y: (start.y + end.y) / 2), end)
        }
        let centre = CGPoint(x: size.width / 2, y: size.height / 2)
        let start = Self.edgePoint(of: a, toward: CGPoint(x: b.midX, y: b.midY), pad: 6 * scale)
        let end = Self.edgePoint(of: b, toward: CGPoint(x: a.midX, y: a.midY), pad: 10 * scale)
        let middle = CGPoint(x: (start.x + end.x) / 2, y: (start.y + end.y) / 2)
        var out = CGPoint(x: middle.x - centre.x, y: middle.y - centre.y)
        let length = max(hypot(out.x, out.y), 1)
        let bend = hypot(end.x - start.x, end.y - start.y) * 0.18
        out = CGPoint(x: out.x / length * bend, y: out.y / length * bend)
        return (start, CGPoint(x: middle.x + out.x, y: middle.y + out.y), end)
    }

    /// The point on `rect`'s edge on the way to `target`, `pad` outside it.
    static func edgePoint(of rect: CGRect, toward target: CGPoint, pad: CGFloat) -> CGPoint {
        let centre = CGPoint(x: rect.midX, y: rect.midY)
        let dx = target.x - centre.x, dy = target.y - centre.y
        guard dx != 0 || dy != 0 else { return centre }
        let sx = dx == 0 ? CGFloat.infinity : (rect.width / 2) / abs(dx)
        let sy = dy == 0 ? CGFloat.infinity : (rect.height / 2) / abs(dy)
        let s = min(sx, sy)
        let length = hypot(dx, dy)
        return CGPoint(x: centre.x + dx * s + dx / length * pad, y: centre.y + dy * s + dy / length * pad)
    }
}
