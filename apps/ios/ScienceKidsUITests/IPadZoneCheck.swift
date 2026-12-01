import XCTest

/// SK-112 B: where the two iPad zones put a screen's pieces. The zone containers' own frames are
/// not used: XCUITest reports a container as the union of its children, and a cropped picture
/// reaches past its clip. So the check reads two anchors: a piece of the words zone (`lead`) and
/// the main button at the bottom right of the content zone (`button`).
@MainActor
enum IPadZoneCheck {
    /// `buttonInLeadWhenLandscape`: Thưởng Discoverer keeps its buttons at the foot of the words
    /// column in landscape (canvas `iPad-Reward-Landscape`, column 470): the button ends there.
    static func check(_ app: XCUIApplication, lead: String, button: String, _ screen: String,
                      buttonInLeadWhenLandscape: Bool = false,
                      file: StaticString = #filePath, line: UInt = #line) {
        let window = app.windows.firstMatch.frame
        let leadElement = app.descendants(matching: .any)[lead].firstMatch
        let buttonElement = app.buttons[button].firstMatch
        XCTAssertTrue(leadElement.waitForExistence(timeout: 5), "\(screen): no \(lead)", file: file, line: line)
        XCTAssertTrue(buttonElement.waitForExistence(timeout: 5), "\(screen): no \(button)", file: file, line: line)
        let l = leadElement.frame, b = buttonElement.frame
        let landscape = window.width > window.height
        print("SK-112 \(screen) \(landscape ? "landscape" : "portrait"): window \(window.size), \(lead) \(l), \(button) \(b)")
        // The main button: 200 wide at the bottom right of the content zone (quyết định 3), not
        // across a 600 frame.
        let buttonEnd = landscape && buttonInLeadWhenLandscape ? 32 + 470 : window.width - 32
        XCTAssertEqual(b.maxX, buttonEnd, accuracy: 4, "\(screen): main button at the right of its zone \(b)", file: file, line: line)
        XCTAssertEqual(b.width, 200, accuracy: 4, "\(screen): main button 200 wide \(b)", file: file, line: line)
        XCTAssertGreaterThan(b.minY, window.height * 0.75, "\(screen): main button at the bottom \(b)", file: file, line: line)
        XCTAssertGreaterThanOrEqual(l.minX, 30, "\(screen): words zone from the left margin \(l)", file: file, line: line)
        if landscape {
            XCTAssertLessThanOrEqual(l.maxX, 32 + 471, "\(screen) landscape: \(lead) in the words column \(l)", file: file, line: line)
        } else {
            XCTAssertLessThan(l.maxY, window.height * 0.4, "\(screen) portrait: \(lead) in the strip on top \(l)", file: file, line: line)
        }
    }
}
