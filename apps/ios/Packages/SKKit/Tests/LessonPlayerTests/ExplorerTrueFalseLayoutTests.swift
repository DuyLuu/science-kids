import CoreGraphics
import Testing
@testable import LessonPlayer

/// SK-084 (designer 29/11 §4): the true / false photo and cells once the arrow bar shows.
@Suite struct ExplorerTrueFalseLayoutTests {
    /// iPhone 16: 664 above the bar; the bubble 186 (`sk084-04`) leaves 324.
    @Test func roomOfIPhone16() {
        #expect(ExplorerTrueFalseLayout.room(visible: 664, bubble: 186) == 324)
        #expect(ExplorerTrueFalseLayout.room(visible: 664, bubble: 228) == 282)
    }

    @Test func photoFirst() {
        let layout = ExplorerTrueFalseLayout.of(room: 324)
        #expect(layout.photo == 160 && layout.cell == 164 && !layout.needsScroll)
        #expect(layout.glyph == 128)
    }

    @Test func thenTheCellsThenThePhotoAgain() {
        let layout = ExplorerTrueFalseLayout.of(room: 282)
        #expect(layout.photo == 146 && layout.cell == 136 && !layout.needsScroll)
    }

    @Test func tooSmallScrolls() {
        let layout = ExplorerTrueFalseLayout.of(room: 200)
        #expect(layout.photo == 120 && layout.cell == 136 && layout.needsScroll)
        #expect(layout.glyph == 100)
    }

    @Test func roomEnoughKeepsTheOpenSizes() {
        #expect(ExplorerTrueFalseLayout.of(room: 418) == .open)
        #expect(ExplorerTrueFalseLayout.of(room: 600) == .open)
    }
}
