import XCTest

/// SK-094: "Nguồn hình" shows the real author and licence of every source picture of a composed
/// picture (CC BY asks to credit each author; the composed picture itself says "Science Kids").
///
/// Two composed pictures of the pack with CC BY parts, opened alone with `-SKOpenCredits` (they
/// sit 500+ cards down the full list of ~4,700):
/// - `0b53f4ef8e59` "A few different minerals": 3 parts, CC BY 2.0 · 2.5 · 4.0;
/// - `277d54fb8beb` "Two food chains with rice and a mouse": 4 parts, all CC BY 2.0.
///
/// Screens go to `SK_SHOT_DIR` (`TEST_RUNNER_SK_SHOT_DIR=build/sk094-shots` for xcodebuild).
@MainActor
final class SK094CreditsUITests: XCTestCase {
    private struct Example {
        let sha: String
        let shot: String
        let authors: [String]
    }

    private let examples = [
        Example(sha: "0b53f4ef8e59", shot: "sk094-minerals", authors: ["James St. John", "Ra'ike", "W.carter"]),
        Example(sha: "277d54fb8beb", shot: "sk094-food-chains", authors: ["IRRI Images", "Andrey Gulivanov", "Mike Prince", "Toshihiro Gamo"]),
    ]

    override func setUp() async throws {
        continueAfterFailure = true
        XCUIDevice.shared.orientation = .portrait
    }

    func testComposedCreditsVietnamese() throws {
        try shootExamples(language: "vi", locale: "vi_VN")
    }

    func testComposedCreditsEnglish() throws {
        try shootExamples(language: "en", locale: "en_GB")
    }

    private func shootExamples(language: String, locale: String) throws {
        let app = SKApp.make()
        app.launchArguments = [
            "-AppleLanguages", "(\(language))", "-AppleLocale", locale,
            "-SKResetProfile", "YES", "-SKTestProfile", "YES", "-SKReduceMotion", "YES", "-SKSyncOff", "YES",
            "-SKOpenCredits", examples.map(\.sha).joined(separator: ","),
        ]
        app.launch()
        let title = app.descendants(matching: .any)["credits.title"].firstMatch
        XCTAssertTrue(title.waitForExistence(timeout: 20), "Nguồn hình did not open")

        for example in examples {
            let card = app.descendants(matching: .any)["credits.item.\(example.sha)"].firstMatch
            var swipes = 0
            while !(card.exists && card.isHittable) && swipes < 6 {
                app.swipeUp()
                swipes += 1
            }
            XCTAssertTrue(card.exists, "\(example.sha): no card")
            // Show the card's bottom too (its parts well), then shoot.
            if card.exists, card.frame.maxY > app.windows.firstMatch.frame.maxY - 40 {
                app.swipeUp()
            }
            let text = card.exists ? allText(of: card) : ""
            for author in example.authors {
                XCTAssertTrue(text.contains(author), "\(example.sha): author \(author) not shown")
            }
            XCTAssertTrue(text.contains("CC BY"), "\(example.sha): no CC BY licence line")
            try shot("\(example.shot)-\(language)")
        }
    }

    /// Labels of the card's parts (each part is one combined accessibility element).
    private func allText(of card: XCUIElement) -> String {
        let parts = card.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH 'credits.part.'"))
        return parts.allElementsBoundByIndex.map(\.label).joined(separator: "\n")
    }

    private func shot(_ name: String) throws {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else { return }
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}
