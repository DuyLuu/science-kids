import CoreGraphics
import DesignSystem
import Testing
@testable import LessonPlayer

/// SK-112 D (designer quyết định 2, T18 `layout.ipad.grid.choice_picture.*`): the iPad quiz grid.
/// iPad Air 11": content zone `756` portrait, `712` landscape (1180 − 2 × 32 − 372 − 32).
struct IPadChoiceGridTests {
    @Test(arguments: [(1, 1), (2, 2), (3, 3), (4, 4), (5, 3), (6, 3), (7, 4), (8, 4), (9, 4)])
    func columns(count: Int, columns: Int) {
        #expect(IPadChoiceGrid.columns(count: count) == columns)
    }

    /// T18: Discoverer from four choices (4:5) in tall cells, 5–6 in 3 × 2.
    @Test func discovererSixPicturesIsThreeByTwoOfTallCells() {
        let portrait = IPadChoiceGrid.pictures(count: 6, zones: .portrait, zoneWidth: 756, explorer: false)
        #expect(portrait.columns == 3)
        #expect(portrait.cell == CGSize(width: 200, height: 250))
        #expect(portrait.columnGap == 16 && portrait.rowGap == 16)
        #expect(portrait.pictureBox == CGSize(width: 176, height: 226))
        let landscape = IPadChoiceGrid.pictures(count: 6, zones: .landscape, zoneWidth: 712, explorer: false)
        #expect(landscape.cell == CGSize(width: 184, height: 230))
        #expect(landscape.pictureBox == CGSize(width: 160, height: 206))
    }

    /// Four choices stand in one row: the tall cells shrink to the zone (`(712 − 48) / 4 = 166`,
    /// `(756 − 48) / 4 = 177`), their height kept; never blown up.
    @Test func discovererFourChoicesInOneRow() {
        let landscape = IPadChoiceGrid.pictures(count: 4, zones: .landscape, zoneWidth: 712, explorer: false)
        #expect(landscape.columns == 4)
        #expect(landscape.cell == CGSize(width: 166, height: 230))
        let portrait = IPadChoiceGrid.pictures(count: 4, zones: .portrait, zoneWidth: 756, explorer: false)
        #expect(portrait.cell == CGSize(width: 177, height: 250))
    }

    /// T18: Discoverer 2–3 choices (5:2) in one column of `424 × 184` / `334 × 148` cards.
    @Test(arguments: [2, 3])
    func discovererFewChoicesInOneColumn(count: Int) {
        let portrait = IPadChoiceGrid.pictures(count: count, zones: .portrait, zoneWidth: 756, explorer: false)
        #expect(portrait.columns == 1)
        #expect(portrait.cell == CGSize(width: 424, height: 184))
        #expect(portrait.rowGap == 20)
        #expect(portrait.pictureBox == CGSize(width: 400, height: 160))
        let landscape = IPadChoiceGrid.pictures(count: count, zones: .landscape, zoneWidth: 712, explorer: false)
        #expect(landscape.cell == CGSize(width: 334, height: 148))
        #expect(landscape.pictureBox == CGSize(width: 310, height: 124))
    }

    /// T18: Explorer three choices (5:2) one column of cards, as tall as the zone allows:
    /// `3 × 184 + 2 × 20 = 592` portrait, `3 × 148 + 40 = 484` landscape.
    @Test func explorerThreePicturesInOneColumn() {
        let portrait = IPadChoiceGrid.pictures(count: 3, zones: .portrait, zoneWidth: 756, explorer: true)
        #expect(portrait.columns == 1)
        #expect(portrait.cell == CGSize(width: 424, height: 184))
        #expect(portrait.rowGap == 20)
        #expect(3 * portrait.cell.height + 2 * portrait.rowGap == 592)
        let landscape = IPadChoiceGrid.pictures(count: 3, zones: .landscape, zoneWidth: 712, explorer: true)
        #expect(landscape.cell == CGSize(width: 334, height: 148))
        #expect(3 * landscape.cell.height + 2 * landscape.rowGap == 484)
    }

    /// T18: Explorer two choices (17:10) side by side `340 × 210`, both ways; photo `316 × 186`.
    @Test func explorerTwoPicturesAsAPair() {
        for (zones, width) in [(LayoutMetrics.IPadZones.portrait, CGFloat(756)), (.landscape, 712)] {
            let grid = IPadChoiceGrid.pictures(count: 2, zones: zones, zoneWidth: width, explorer: true)
            #expect(grid.columns == 2)
            #expect(grid.cell == CGSize(width: 340, height: 210))
            #expect(grid.columnGap == 20)
            #expect(grid.pictureBox == CGSize(width: 316, height: 186))
        }
    }

    /// T18: Explorer four choices (1:1) one row of squares `177` / `166`.
    @Test func explorerFourSquares() {
        let portrait = IPadChoiceGrid.pictures(count: 4, zones: .portrait, zoneWidth: 756, explorer: true)
        #expect(portrait.columns == 4)
        #expect(portrait.cell == CGSize(width: 177, height: 177))
        #expect(portrait.pictureBox == CGSize(width: 153, height: 153))
        let landscape = IPadChoiceGrid.pictures(count: 4, zones: .landscape, zoneWidth: 712, explorer: true)
        #expect(landscape.cell == CGSize(width: 166, height: 166))
        let six = IPadChoiceGrid.pictures(count: 6, zones: .portrait, zoneWidth: 756, explorer: true)
        #expect(six.columns == 3 && six.cell == CGSize(width: 177, height: 177))
    }

    /// A narrow regular window (Split View 1/2 on 13", portrait zones) shrinks the cells.
    /// (tester 01/12, vòng 1 mục D: the expectation was `(600 - 32) / 3`, read as whole numbers,
    /// so it was `189` for the grid's `568 / 3 = 189.33`. The grid is right; the number is now a
    /// `CGFloat` division.) T18: Discoverer 3 choices are a column now, so the grid case is six
    /// choices (three columns of tall cells, `200` at most).
    @Test func narrowZoneShrinksCells() {
        let grid = IPadChoiceGrid.pictures(count: 6, zones: .portrait, zoneWidth: 560, explorer: false)
        #expect(grid.cell.width == CGFloat(560 - 2 * 16) / 3)
        let column = IPadChoiceGrid.pictures(count: 3, zones: .portrait, zoneWidth: 400, explorer: true)
        #expect(column.cell.width == 400)
    }

    @Test func textChoicesInTwoColumns() {
        let grid = IPadChoiceGrid.texts(count: 4, zoneWidth: 712)
        #expect(grid.columns == 2)
        #expect(grid.cell == CGSize(width: 348, height: IPadQuizMetrics.textChoiceHeight))
        #expect(IPadChoiceGrid.texts(count: 1, zoneWidth: 712).columns == 1)
        #expect(IPadChoiceGrid.texts(count: 4, zoneWidth: 712).columnGap == Tokens.Layout.Ipad.Grid.ChoicePicture.squarePortrait.columnGap)
    }

    @Test func dockAndButtons() {
        #expect(Tokens.Layout.Ipad.resultDockHeight == 140)
        #expect(IPadQuizMetrics.nextWidth(explorer: false) == 300)
        #expect(IPadQuizMetrics.nextWidth(explorer: true) == 220)
    }

    /// T14 (canvas `fmt_tf`): the Explorer true / false card is `150`, the photo takes the room
    /// left (`flex: 1`) up to `440` portrait / `360` landscape, never under `120`.
    @Test func explorerTrueFalsePhotoFlexes() {
        #expect(IPadQuizMetrics.trueFalseHeight == 150)
        let roomy = IPadQuizMetrics.trueFalsePhoto(room: 900, zones: .portrait, cell: 150, gap: 16, below: 6)
        #expect(roomy == 440)
        #expect(IPadQuizMetrics.trueFalsePhoto(room: 900, zones: .landscape, cell: 150, gap: 16, below: 6) == 360)
        // iPad Air 11" portrait: ~616 above the dock → 444, kept at 440; a shorter zone shrinks it.
        #expect(IPadQuizMetrics.trueFalsePhoto(room: 500, zones: .portrait, cell: 150, gap: 16, below: 6) == 328)
        #expect(IPadQuizMetrics.trueFalsePhoto(room: 200, zones: .portrait, cell: 150, gap: 16, below: 6) == 120)
        #expect(IPadQuizMetrics.trueFalsePhoto(room: nil, zones: .landscape, cell: 150, gap: 16, below: 6) == 360)
    }
}
