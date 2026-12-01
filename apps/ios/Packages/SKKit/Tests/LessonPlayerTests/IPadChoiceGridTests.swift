import CoreGraphics
import DesignSystem
import Testing
@testable import LessonPlayer

/// SK-112 D (designer quyết định 2, `layout.ipad.grid.choice_picture_*`): the iPad quiz grid.
/// iPad Air 11": content zone `756` portrait, `712` landscape (1180 − 2 × 32 − 372 − 32).
struct IPadChoiceGridTests {
    @Test(arguments: [(1, 1), (2, 2), (3, 3), (4, 4), (5, 3), (6, 3), (7, 4), (8, 4), (9, 4)])
    func columns(count: Int, columns: Int) {
        #expect(IPadChoiceGrid.columns(count: count) == columns)
    }

    @Test func discovererSixPicturesIsThreeByTwoAtTheTokenSize() {
        let portrait = IPadChoiceGrid.pictures(count: 6, zones: .portrait, zoneWidth: 756, explorer: false)
        #expect(portrait.columns == 3)
        #expect(portrait.cell == CGSize(width: 232, height: 200))
        #expect(portrait.columnGap == 16 && portrait.rowGap == 16)
        let landscape = IPadChoiceGrid.pictures(count: 6, zones: .landscape, zoneWidth: 712, explorer: false)
        #expect(landscape.cell == CGSize(width: 216, height: 196))
    }

    /// Four choices stand in one row: the cells shrink to the zone (`(712 − 48) / 4 = 166`,
    /// `(756 − 48) / 4 = 177`), never blown up.
    @Test func fourChoicesInOneRow() {
        let landscape = IPadChoiceGrid.pictures(count: 4, zones: .landscape, zoneWidth: 712, explorer: false)
        #expect(landscape.columns == 4)
        #expect(landscape.cell.width == 166)
        let portrait = IPadChoiceGrid.pictures(count: 4, zones: .portrait, zoneWidth: 756, explorer: false)
        #expect(portrait.cell.width == 177)
        let two = IPadChoiceGrid.pictures(count: 2, zones: .portrait, zoneWidth: 756, explorer: false)
        #expect(two.cell.width == 232, "two choices keep the token's cell, not half the zone")
    }

    @Test func explorerThreePictures() {
        let portrait = IPadChoiceGrid.pictures(count: 3, zones: .portrait, zoneWidth: 756, explorer: true)
        #expect(portrait.columns == 3)
        #expect(portrait.cell == CGSize(width: 220, height: 270))
        #expect(portrait.columnGap == 20)
        let landscape = IPadChoiceGrid.pictures(count: 3, zones: .landscape, zoneWidth: 712, explorer: true)
        #expect(landscape.cell == CGSize(width: 200, height: 260))
    }

    /// A narrow regular window (Split View 1/2 on 13", portrait zones) shrinks the cells.
    /// (tester 01/12, vòng 1 mục D: the expectation was `(600 - 32) / 3`, read as whole numbers,
    /// so it was `189` for the grid's `568 / 3 = 189.33`. The grid is right; the number is now a
    /// `CGFloat` division.)
    @Test func narrowZoneShrinksCells() {
        let grid = IPadChoiceGrid.pictures(count: 3, zones: .portrait, zoneWidth: 600, explorer: false)
        #expect(grid.cell.width == CGFloat(600 - 2 * 16) / 3)
    }

    @Test func textChoicesInTwoColumns() {
        let grid = IPadChoiceGrid.texts(count: 4, zoneWidth: 712)
        #expect(grid.columns == 2)
        #expect(grid.cell == CGSize(width: 348, height: IPadQuizMetrics.textChoiceHeight))
        #expect(IPadChoiceGrid.texts(count: 1, zoneWidth: 712).columns == 1)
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
