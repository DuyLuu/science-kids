import XCTest

/// SK-054 (phương án A): on the first warmup question of a lesson whose choices all have pictures,
/// the question's own picture (the "bamboo fence" stand-in of the Explorer lessons) is not drawn,
/// so no accessibility element carries its `alt`; an Explorer choice says its picture's `alt`
/// before the answer, never its `label`. Lessons of the built pack (`content/.build/pack`), read
/// through `#filePath` like the other UI tests; the app must embed the same pack.
///
/// - Explorer: `con-vat-nuoi-trong-nha` (Explorer #1 bài 1, `goi-ten-va-nhom-dong-vat/01`), w1;
/// - Discoverer: `dat-va-nuoc-tren-trai-dat`, w1.
@MainActor
final class SK054ChoiceVoiceOverUITests: XCTestCase {
    override func setUp() {
        continueAfterFailure = false
    }

    struct Question {
        let lessonID: String
        let pictureAlt: (en: String, vi: String)
        let options: [(key: String, label: String, alt: String)]
    }

    /// The first warmup question of the pack lesson `slug`.
    static func firstQuestion(_ slug: String, file: String = #filePath) throws -> Question {
        let root = URL(fileURLWithPath: file).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
            .deletingLastPathComponent().appendingPathComponent("content/.build/pack/topics")
        let files = FileManager.default.enumerator(at: root, includingPropertiesForKeys: nil)?
            .compactMap { $0 as? URL }.filter { $0.lastPathComponent == "pack.json" } ?? []
        for url in files {
            let object = try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any]
            for lesson in object?["lessons"] as? [[String: Any]] ?? [] where lesson["slug"] as? String == slug {
                let item = try XCTUnwrap((lesson["warmup"] as? [[String: Any]])?.first, "\(slug) has no warmup")
                let alt = try XCTUnwrap((item["image"] as? [String: Any])?["alt"] as? [String: String], "\(slug) w1 has no picture")
                let options = (item["options"] as? [[String: Any]] ?? []).map { option in
                    (key: option["key"] as? String ?? "",
                     label: (option["label"] as? [String: Any])?["en"] as? String ?? "",
                     alt: ((option["image"] as? [String: Any])?["alt"] as? [String: String])?["en"] ?? "")
                }
                return Question(lessonID: (lesson["id"] as? String ?? "").lowercased(), pictureAlt: (alt["en"] ?? "", alt["vi"] ?? ""), options: options)
            }
        }
        throw XCTSkip("\(slug) is not in the built pack at \(root.path)")
    }

    private func open(_ question: Question) -> XCUIApplication {
        let app = XCUIApplication()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES", "-SKReduceMotion", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKOpenLesson", question.lessonID]
            + PlayDrag.noHint + LearnGate.off
        app.launch()
        let first = app.buttons["lesson.choice.\(question.options.first?.key ?? "")"].firstMatch
        XCTAssertTrue(first.waitForExistence(timeout: 15), "w1 did not open; \(A2Lesson.screenNow(app))")
        return app
    }

    private func assertNoQuestionPicture(_ app: XCUIApplication, _ question: Question, file: StaticString = #filePath, line: UInt = #line) {
        for alt in [question.pictureAlt.en, question.pictureAlt.vi] where !alt.isEmpty {
            let readers = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS %@", alt))
            XCTAssertEqual(readers.count, 0, "no element says the question picture's alt \"\(alt)\"", file: file, line: line)
        }
    }

    func testExplorerQuestionPictureHiddenAndChoicesSayTheirAlt() throws {
        let question = try Self.firstQuestion("con-vat-nuoi-trong-nha")
        let app = open(question)
        assertNoQuestionPicture(app, question)
        for option in question.options where !option.alt.isEmpty {
            let label = app.buttons["lesson.choice.\(option.key)"].firstMatch.label
            XCTAssertEqual(label, option.alt, "before the answer the card says its picture, not \"\(option.label)\"")
        }
    }

    func testDiscovererQuestionPictureHidden() throws {
        let question = try Self.firstQuestion("dat-va-nuoc-tren-trai-dat")
        let app = open(question)
        assertNoQuestionPicture(app, question)
    }
}
