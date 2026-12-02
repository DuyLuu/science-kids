import SwiftUI
import Testing
@testable import DesignSystem

/// SK-008: `LayoutMetrics` from size class and real width (technical-plan B7.10).
@MainActor
struct LayoutMetricsTests {
    @Test("Compact 390: frame = width minus the screen margins, phone grids")
    func compactPhone() {
        let m = LayoutMetrics(horizontalSizeClass: .compact, containerWidth: 390)
        #expect(m.widthClass == .compact)
        #expect(m.frameWidth == 390 - 2 * Tokens.Layout.screenPaddingX)
        #expect(m.frameWidth == 350)
        #expect(m.frameMinX == 20)
        #expect(m.contentWidth == 350)
        #expect(m.contentWidth == Tokens.Layout.Tray.widthCompact)
        #expect(!m.drawsPaperFrame)
        #expect(m.contentInsets == EdgeInsets(top: 18, leading: 20, bottom: 22, trailing: 20))
        #expect(m.sectionGap == Tokens.Layout.sectionGap)
        #expect(m.quizGrid == Tokens.Layout.Grid.Quiz.compact)
        #expect(m.playGrid == Tokens.Layout.Grid.Play.compact)
        #expect(m.foodGroupGrid == Tokens.Layout.Grid.FoodGroup.compact)
        #expect(m.traySlot == Tokens.Layout.Tray.slotCompact)
        #expect(m.illustrationMaxScale == 1)
    }

    @Test("Regular 834 and 1194: frame 600, centred", arguments: [834.0, 1194.0])
    func regularIPad(width: Double) {
        let m = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: CGFloat(width))
        #expect(m.widthClass == .regular)
        #expect(m.frameWidth == 600)
        #expect(m.frameWidth == Tokens.Layout.paperFrameMax)
        #expect(m.frameMinX == (CGFloat(width) - 600) / 2)
        #expect(m.frameMinX + m.frameWidth / 2 == CGFloat(width) / 2, "centred")
        #expect(m.contentWidth == 600 - 2 * Tokens.Layout.paperFramePaddingX)
        #expect(m.contentWidth == Tokens.Layout.Tray.widthRegular)
        #expect(m.drawsPaperFrame)
        #expect(m.contentInsets == EdgeInsets(top: 32, leading: 28, bottom: 32, trailing: 28))
        #expect(m.sectionGap == Tokens.Layout.paperFrameSectionGap)
        #expect(m.quizGrid == Tokens.Layout.Grid.Quiz.regular)
        #expect(m.quizGrid.columns == 3)
        #expect(m.quizGrid.cellHeight == 150)
        #expect(m.playGrid == Tokens.Layout.Grid.Play.regular)
        #expect(m.playGrid.columns == 4)
        #expect(m.traySlot == Tokens.Layout.Tray.slotRegular)
        #expect(m.illustrationMaxScale == Tokens.Layout.illustrationMaxScale)
    }

    @Test("Compact 320 (Split View 1/3, Slide Over): phone layout")
    func compactSplitView() {
        let m = LayoutMetrics(horizontalSizeClass: .compact, containerWidth: 320)
        #expect(m.widthClass == .compact)
        #expect(!m.drawsPaperFrame)
        #expect(m.frameWidth == 280)
        #expect(m.contentWidth == 280)
        #expect(m.quizGrid == Tokens.Layout.Grid.Quiz.compact)
        #expect(m.playGrid == Tokens.Layout.Grid.Play.compact)
        #expect(m.contentInsets == LayoutMetrics(horizontalSizeClass: .compact, containerWidth: 390).contentInsets)
    }

    @Test("The size class decides, not the width: wide compact stays phone, unknown is compact")
    func sizeClassDecides() {
        let wideCompact = LayoutMetrics(horizontalSizeClass: .compact, containerWidth: 1194)
        #expect(wideCompact.widthClass == .compact)
        #expect(wideCompact.frameWidth == CGFloat(1194 - 40))
        let unknown = LayoutMetrics(horizontalSizeClass: nil, containerWidth: 834)
        #expect(unknown.widthClass == .compact)
        // iPad mini portrait (SK-013) and a narrow regular window keep the frame inside the width.
        #expect(LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 744).frameWidth == 600)
        #expect(LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 560).frameWidth == 560)
    }

    @Test(
        "Touch target per age group, the same at every width",
        arguments: [(Tokens.AgeGroup.discoverer, 56.0), (.explorer, 72.0), (.scientist, 48.0)]
    )
    func touchTarget(group: Tokens.AgeGroup, expected: Double) {
        for (sizeClass, width) in [(UserInterfaceSizeClass.compact, 320.0), (.compact, 390), (.regular, 834), (.regular, 1194)] {
            let m = LayoutMetrics(horizontalSizeClass: sizeClass, containerWidth: CGFloat(width), ageGroup: group)
            #expect(m.touchTarget == CGFloat(expected), "\(group) at \(width)")
            #expect(m.radius == group.radius)
        }
    }

    @Test("Grid cell width leaves room for the selected ring on the trailing edge")
    func cellWidth() {
        let phone = LayoutMetrics(horizontalSizeClass: .compact, containerWidth: 390)
        #expect(phone.gridTrailingInset == 5)
        // (350 − 5 − 2 × 10) / 3
        #expect(abs(phone.cellWidth(for: phone.quizGrid) - 325.0 / 3) < 0.001)
        #expect(phone.gridColumns(for: phone.quizGrid).count == 3)
        #expect(phone.gridColumns(for: phone.playGrid).count == 4)
        let pad = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 834)
        // (544 − 5 − 2 × 12) / 3
        #expect(abs(pad.cellWidth(for: pad.quizGrid) - 515.0 / 3) < 0.001)
        // Cells never get narrower than the touch target in either width.
        #expect(phone.cellWidth(for: phone.playGrid) >= phone.touchTarget)
        #expect(pad.cellWidth(for: pad.playGrid) >= pad.touchTarget)
    }

    /// SK-013 acceptance: the four widths of the ticket. Heights do not change the layout (the size
    /// class and the width decide), so 834 × 1194 and 1194 × 834 differ only by width.
    @Test(
        "SK-013 widths: frame, columns, cells, tray, sidebar",
        arguments: [
            (UserInterfaceSizeClass.regular, 834.0, "iPad Pro 11 portrait 834×1194"),
            (.regular, 1194.0, "iPad Pro 11 landscape 1194×834"),
            (.regular, 744.0, "iPad mini portrait 744×1133"),
            (.compact, 320.0, "Split View 1/3 or Slide Over 320"),
        ]
    )
    func ticketWidths(sizeClass: UserInterfaceSizeClass, width: Double, name: String) {
        let m = LayoutMetrics(horizontalSizeClass: sizeClass, containerWidth: CGFloat(width))
        if sizeClass == .regular {
            #expect(m.frameWidth == 600, "\(name): paper frame ≤ 600")
            #expect(m.frameMinX == (CGFloat(width) - 600) / 2, "\(name): centred")
            #expect(m.contentWidth == 544, "\(name)")
            #expect(m.drawsPaperFrame)
            #expect(m.quizGrid.columns == 3 && m.quizGrid.cellHeight == 150, "\(name): Quiz 3 × 2, cell 104 → 150")
            #expect(m.playGrid.columns == 4 && m.playGrid.cellHeight == 124, "\(name): Chơi 4 × 2, cell 96 → 124")
            #expect(m.foodGroupGrid.columns == 2, "\(name): nhóm chất 2 × 2")
            #expect(m.trayWidth == 544, "\(name): mâm 544")
            #expect(m.traySlot == 96, "\(name): chỗ trong mâm 70 → 96")
            #expect(m.illustration(76) == 76 * 1.5, "\(name): pictures at most 1.5×")
            // SK-112 A: height unknown → portrait zones → the tab strip, no sidebar.
            #expect(m.homeSidebarWidth == nil, "\(name): height unknown, iPad portrait Home")
            // Cells as wide as the frame allows: (544 − 5 − gaps) / columns.
            #expect(abs(m.cellWidth(for: m.quizGrid) - (544 - 5 - 2 * 12) / 3) < 0.001)
            #expect(abs(m.cellWidth(for: m.playGrid) - (544 - 5 - 3 * 12) / 4) < 0.001)
        } else {
            #expect(m.frameWidth == 280, "\(name): phone layout, 320 − 2 × 20")
            #expect(!m.drawsPaperFrame)
            #expect(m.quizGrid.columns == 3 && m.quizGrid.cellHeight == 104, "\(name)")
            #expect(m.playGrid.columns == 4 && m.playGrid.cellHeight == 96, "\(name)")
            #expect(m.traySlot == 70, "\(name)")
            #expect(m.illustration(76) == 76, "\(name): phone pictures")
            #expect(m.homeSidebarWidth == nil, "\(name): Trang chủ with the bottom strip")
            #expect(m.homeColumnWidth == CGFloat(width))
        }
        #expect(m.touchTarget == 56, "\(name): never smaller than 56")
        #expect(m.cellWidth(for: m.playGrid) >= m.touchTarget, "\(name)")
    }

    @Test("Environment default is the phone design frame")
    func environmentDefault() {
        #expect(EnvironmentValues().layoutMetrics == .phone)
        #expect(LayoutMetrics.phone.containerWidth == Tokens.Layout.frameWidth)
        #expect(EnvironmentValues().ageGroup == .discoverer)
    }

    // MARK: SK-112 iPad zones (`layout.ipad.*`)

    @Test("SK-112: compact (iPhone, Split View 1/3) has no iPad zones", arguments: [(375.0, 667.0), (390.0, 844.0), (320.0, 1180.0)])
    func compactHasNoZones(size: (Double, Double)) {
        let m = LayoutMetrics(horizontalSizeClass: .compact, containerWidth: CGFloat(size.0), containerHeight: CGFloat(size.1))
        #expect(m.ipadZones == nil)
        #expect(m.ipadContentWidth == 0)
    }

    @Test("SK-112: iPad Air 11 portrait 820 × 1180: words strip on top, content 756")
    func ipadPortrait() {
        let m = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 820, containerHeight: 1180)
        #expect(m.ipadZones == .portrait)
        #expect(m.ipadContentWidth == 820 - 2 * Tokens.Layout.Ipad.marginX)
        #expect(m.ipadContentWidth == 756)
    }

    @Test("SK-112: iPad Air 11 landscape 1180 × 820: words column 372, content 712")
    func ipadLandscape() {
        let m = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 1180, containerHeight: 820)
        #expect(m.ipadZones == .landscape)
        #expect(m.ipadLeadWidth == 372)
        #expect(m.ipadContentWidth == 712)
    }

    @Test("SK-112: the words column is kept in [340, 420]", arguments: [(1024.0, 340.0), (1194.0, 376.0), (1366.0, 420.0)])
    func leadWidthClamp(pair: (Double, Double)) {
        let m = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: CGFloat(pair.0), containerHeight: 700)
        #expect(m.ipadLeadWidth == CGFloat(pair.1))
    }

    @Test("SK-112 (PM 01/12): regular narrower than 700 (Split View 1/2 on 13 inch) takes the portrait zones")
    func narrowRegularIsPortrait() {
        let half = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 683, containerHeight: 1024)
        #expect(half.ipadZones == .portrait)
        let wideButShort = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 690, containerHeight: 600)
        #expect(wideButShort.ipadZones == .portrait, "under 700 wide: portrait even when wider than high")
        let unknownHeight = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 1180)
        #expect(unknownHeight.ipadZones == .portrait, "height unknown: portrait")
    }

    @Test("SK-112: inZone sizes contentWidth to the zone and keeps the rest")
    func inZone() {
        let m = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: 1180, containerHeight: 820, ageGroup: .explorer)
        let zoned = m.inZone(width: 712)
        #expect(zoned.contentWidth == 712)
        #expect(zoned.ipadZones == .landscape)
        #expect(zoned.touchTarget == m.touchTarget)
        #expect(zoned.with(ageGroup: .discoverer).contentWidth == 712)
        #expect(m.contentWidth == 544, "without a zone: the paper frame's content, as before")
    }

    @Test("SK-112 A: Trang chủ sidebar 300 only in iPad landscape; portrait and compact have a strip",
          arguments: [(1180.0, 820.0, true), (1194.0, 834.0, true), (820.0, 1180.0, false), (690.0, 600.0, false)])
    func homeSidebar(width: Double, height: Double, landscape: Bool) {
        let m = LayoutMetrics(horizontalSizeClass: .regular, containerWidth: CGFloat(width), containerHeight: CGFloat(height))
        if landscape {
            #expect(m.homeSidebarWidth == 300)
            #expect(m.homeColumnWidth == CGFloat(width) - 300)
        } else {
            #expect(m.homeSidebarWidth == nil)
            #expect(m.homeColumnWidth == CGFloat(width))
        }
        let phone = LayoutMetrics(horizontalSizeClass: .compact, containerWidth: 390, containerHeight: 844)
        #expect(phone.homeSidebarWidth == nil)
    }
}
