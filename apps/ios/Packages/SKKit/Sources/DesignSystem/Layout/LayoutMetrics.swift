import Foundation
import SwiftUI

/// Sizes a screen needs for its width (technical-plan B7.10, SK-008), all from `Tokens.Layout`.
///
/// - **Compact** (iPhone, iPad Split View 1/3, Slide Over): the phone layout. The frame is the
///   whole width minus the screen margins (390 → 350); content fills it.
/// - **Regular** (iPad portrait and landscape, Split View 1/2): Học, Chơi, Quiz sit in a paper
///   frame at most `layout.paper_frame_max` (600) wide, centred, with its own padding (600 → 544).
///   Grids keep the phone's column count with bigger cells.
///
/// The width class follows the size class the system reports, never the device or orientation.
/// Touch targets follow the age group and never shrink on iPad.
public struct LayoutMetrics: Sendable, Equatable {
    public enum WidthClass: Sendable, Equatable {
        case compact
        case regular
    }

    public let widthClass: WidthClass
    /// Width of the container the screen is laid out in, pt.
    public let containerWidth: CGFloat
    public let ageGroup: Tokens.AgeGroup
    /// Height of the container, pt; 0 when unknown (then an iPad screen is laid out portrait).
    public let containerHeight: CGFloat
    /// SK-112: the width of the iPad zone the view is in (`inZone(width:)`); `contentWidth` is
    /// then that width, so grids and word cells size themselves to the zone.
    public private(set) var zoneWidth: CGFloat?

    /// `horizontalSizeClass` from the environment; `nil` (unknown) is treated as compact.
    public init(
        horizontalSizeClass: UserInterfaceSizeClass?,
        containerWidth: CGFloat,
        containerHeight: CGFloat = 0,
        ageGroup: Tokens.AgeGroup = .discoverer
    ) {
        self.init(
            widthClass: horizontalSizeClass == .regular ? .regular : .compact,
            containerWidth: containerWidth,
            containerHeight: containerHeight,
            ageGroup: ageGroup
        )
    }

    public init(widthClass: WidthClass, containerWidth: CGFloat, containerHeight: CGFloat = 0, ageGroup: Tokens.AgeGroup = .discoverer) {
        self.widthClass = widthClass
        self.containerWidth = max(containerWidth, 0)
        self.containerHeight = max(containerHeight, 0)
        self.ageGroup = ageGroup
    }

    /// The same layout inside an iPad zone `width` wide (SK-112).
    public func inZone(width: CGFloat) -> LayoutMetrics {
        var zoned = self
        zoned.zoneWidth = max(width, 0)
        return zoned
    }

    /// The same layout for another age group (Explorer screens inside the app's Discoverer world).
    public func with(ageGroup: Tokens.AgeGroup) -> LayoutMetrics {
        var other = LayoutMetrics(widthClass: widthClass, containerWidth: containerWidth, containerHeight: containerHeight, ageGroup: ageGroup)
        other.zoneWidth = zoneWidth
        return other
    }

    /// The phone design frame (`layout.frame_width`), used until a real width is known.
    public static let phone = LayoutMetrics(widthClass: .compact, containerWidth: Tokens.Layout.frameWidth)

    public var isRegular: Bool { widthClass == .regular }

    // MARK: - Frame

    /// Compact: container minus the screen margins. Regular: the paper frame, at most 600.
    public var frameWidth: CGFloat {
        switch widthClass {
        case .compact: max(containerWidth - 2 * Tokens.Layout.screenPaddingX, 0)
        case .regular: min(Tokens.Layout.paperFrameMax, containerWidth)
        }
    }

    /// Left edge of the frame in the container (the frame is centred in regular width).
    public var frameMinX: CGFloat {
        switch widthClass {
        case .compact: Tokens.Layout.screenPaddingX
        case .regular: (containerWidth - frameWidth) / 2
        }
    }

    /// Whether the screen draws the paper frame (with its side shadows) behind the content.
    public var drawsPaperFrame: Bool { isRegular }

    /// Width left for content inside the frame: 350 on a 390 phone, 544 in the 600 frame.
    public var contentWidth: CGFloat {
        if let zoneWidth { return zoneWidth }
        switch widthClass {
        case .compact: return frameWidth
        case .regular: return max(frameWidth - 2 * Tokens.Layout.paperFramePaddingX, 0)
        }
    }

    /// Padding from the frame edge to the content (compact: the screen margins).
    public var contentInsets: EdgeInsets {
        switch widthClass {
        case .compact:
            EdgeInsets(
                top: Tokens.Layout.screenPaddingTop,
                leading: Tokens.Layout.screenPaddingX,
                bottom: Tokens.Layout.screenPaddingBottom,
                trailing: Tokens.Layout.screenPaddingX
            )
        case .regular:
            EdgeInsets(
                top: Tokens.Layout.paperFramePaddingY,
                leading: Tokens.Layout.paperFramePaddingX,
                bottom: Tokens.Layout.paperFramePaddingY,
                trailing: Tokens.Layout.paperFramePaddingX
            )
        }
    }

    /// Gap between the main blocks of a screen.
    public var sectionGap: CGFloat {
        isRegular ? Tokens.Layout.paperFrameSectionGap : Tokens.Layout.sectionGap
    }

    // MARK: - Grids

    public var quizGrid: Tokens.GridSpec { isRegular ? Tokens.Layout.Grid.Quiz.regular : Tokens.Layout.Grid.Quiz.compact }
    public var playGrid: Tokens.GridSpec { isRegular ? Tokens.Layout.Grid.Play.regular : Tokens.Layout.Grid.Play.compact }
    public var foodGroupGrid: Tokens.GridSpec {
        isRegular ? Tokens.Layout.Grid.FoodGroup.regular : Tokens.Layout.Grid.FoodGroup.compact
    }

    /// Room a grid keeps on its trailing edge for the offset ring of a selected cell
    /// (canvas `padding-right: 5px` = x of `shadow.offset_accent`).
    public var gridTrailingInset: CGFloat {
        Tokens.Shadow.offsetAccent.layers.map(\.x).max() ?? 0
    }

    /// Width of one cell of `grid` in `contentWidth`.
    public func cellWidth(for grid: Tokens.GridSpec) -> CGFloat {
        let columns = CGFloat(max(grid.columns, 1))
        let gaps = (columns - 1) * grid.columnGap
        return max((contentWidth - gridTrailingInset - gaps) / columns, 0)
    }

    /// `LazyVGrid` columns for `grid`; pair with `spacing: grid.rowGap` and
    /// `.padding(.trailing, gridTrailingInset)`.
    public func gridColumns(for grid: Tokens.GridSpec) -> [GridItem] {
        Array(
            repeating: GridItem(.flexible(), spacing: grid.columnGap, alignment: .top),
            count: max(grid.columns, 1)
        )
    }

    // MARK: - Tray (Chơi)

    public var trayWidth: CGFloat { isRegular ? Tokens.Layout.Tray.widthRegular : Tokens.Layout.Tray.widthCompact }
    public var trayHeight: CGFloat { isRegular ? Tokens.Layout.Tray.heightRegular : Tokens.Layout.Tray.heightCompact }
    public var traySlot: CGFloat { isRegular ? Tokens.Layout.Tray.slotRegular : Tokens.Layout.Tray.slotCompact }

    // MARK: - Age group

    /// Minimum touch target of the age group (72 / 56 / 48), the same in every width.
    public var touchTarget: CGFloat { ageGroup.touchTarget }
    /// Corner radius of the age group's paper pieces.
    public var radius: CGFloat { ageGroup.radius }

    /// Largest scale for illustrations: 1 on the phone, `layout.illustration_max_scale` in the frame.
    public var illustrationMaxScale: CGFloat { isRegular ? Tokens.Layout.illustrationMaxScale : 1 }

    /// Size of a picture drawn `phoneSize` on the phone: `illustrationMaxScale` times bigger in
    /// the frame (SK-013: Học, Chơi, Quiz art).
    public func illustration(_ phoneSize: CGFloat) -> CGFloat {
        phoneSize * illustrationMaxScale
    }

    // MARK: - iPad zones (SK-112, `layout.ipad.*`)

    /// How a screen with its own iPad layout splits (SK-112 nguyên tắc 1, designer 01/12).
    public enum IPadZones: Sendable, Equatable {
        /// The words zone as a strip on top, the content under it.
        case portrait
        /// The words zone as a column on the left, the content on the right.
        case landscape
    }

    /// Smallest width that takes the landscape zones; a regular window narrower than this (Split
    /// View 1/2 on a 13 inch iPad) takes the portrait zones (PM 01/12).
    public static let ipadLandscapeMinWidth: CGFloat = 700

    /// `nil` in compact width (the phone layout: iPhone, Split View 1/3, Slide Over). Regular:
    /// landscape when the window is wider than high and at least 700 wide, else portrait.
    public var ipadZones: IPadZones? {
        guard isRegular else { return nil }
        if containerHeight > 0, containerWidth > containerHeight, containerWidth >= Self.ipadLandscapeMinWidth {
            return .landscape
        }
        return .portrait
    }

    /// Width of the words column in landscape: `lead_width_ratio` of the window, kept in
    /// [`lead_width_min`, `lead_width_max`] (1180 → 372).
    public var ipadLeadWidth: CGFloat {
        let raw = (containerWidth * CGFloat(Tokens.Layout.Ipad.leadWidthRatio)).rounded()
        return min(max(raw, Tokens.Layout.Ipad.leadWidthMin), Tokens.Layout.Ipad.leadWidthMax)
    }

    /// Width of the content zone: beside the words column in landscape, the whole width between
    /// the margins in portrait. 0 in compact.
    public var ipadContentWidth: CGFloat {
        guard let zones = ipadZones else { return 0 }
        let inner = max(containerWidth - 2 * Tokens.Layout.Ipad.marginX, 0)
        switch zones {
        case .portrait: return inner
        case .landscape: return max(inner - ipadLeadWidth - Tokens.Layout.Ipad.zoneGapLandscape, 0)
        }
    }

    // MARK: - Home (SK-013, SK-112 A)

    /// SK-112 A (canvas `iPad-Home-Landscape`, designer quyết định 9): iPad landscape puts Trang
    /// chủ's navigation on a sidebar `layout.ipad.sidebar_width` (300) wide. `nil` otherwise:
    /// iPad portrait has the tab strip at the bottom (`layout.ipad.tab_strip_width`), compact the
    /// phone Home with its bottom strip. Replaces layout A of SK-013 (sidebar 340 + column 600).
    public var homeSidebarWidth: CGFloat? {
        ipadZones == .landscape ? Tokens.Layout.Ipad.sidebarWidth : nil
    }

    /// Width of Trang chủ's content column (beside the sidebar in iPad landscape, the whole width
    /// otherwise).
    public var homeColumnWidth: CGFloat {
        containerWidth - (homeSidebarWidth ?? 0)
    }
}

extension EnvironmentValues {
    /// Layout of the current screen. Set once near the root with `.layoutMetricsFromContainer()`.
    public var layoutMetrics: LayoutMetrics {
        get { self[LayoutMetricsKey.self] }
        set { self[LayoutMetricsKey.self] = newValue }
    }

    /// Age group of the child using the app (default Discoverer, the pilot).
    public var ageGroup: Tokens.AgeGroup {
        get { self[AgeGroupKey.self] }
        set { self[AgeGroupKey.self] = newValue }
    }
}

private struct LayoutMetricsKey: EnvironmentKey {
    static let defaultValue = LayoutMetrics.phone
}

private struct AgeGroupKey: EnvironmentKey {
    static let defaultValue = Tokens.AgeGroup.discoverer
}

extension View {
    /// Measures the width this view gets, reads `horizontalSizeClass` and `ageGroup`, and puts a
    /// `LayoutMetrics` in the environment for everything inside. Use once per window, at the root.
    public func layoutMetricsFromContainer() -> some View {
        modifier(LayoutMetricsReader())
    }
}

private struct LayoutMetricsReader: ViewModifier {
    @Environment(\.horizontalSizeClass) private var sizeClass
    @Environment(\.ageGroup) private var ageGroup

    func body(content: Content) -> some View {
        GeometryReader { proxy in
            content
                .frame(width: proxy.size.width, height: proxy.size.height)
                .environment(
                    \.layoutMetrics,
                    LayoutMetrics(horizontalSizeClass: sizeClass, containerWidth: proxy.size.width, containerHeight: proxy.size.height, ageGroup: ageGroup)
                )
        }
    }
}
