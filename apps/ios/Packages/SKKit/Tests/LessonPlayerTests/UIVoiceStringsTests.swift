import Foundation
import Testing
@testable import LessonPlayer

/// The app lines that have a voice (`content/ui-voice/strings.json`, content-editor's words, from
/// which `content-cli ui-voice build` makes the clips) are the same, character for character, in
/// the app's string catalog: the bubble prints the catalog and the clip reads the JSON, so a
/// difference would print one thing and say another (SK-059, SK-071 tester đợt 2 mục 4).
@Suite struct UIVoiceStringsTests {
    static func json(_ relative: String) throws -> [String: Any] {
        let data = try Data(contentsOf: Repo.find(relative))
        return try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
    }

    @Test func everyVoicedLineIsTheCatalogLine() throws {
        let voiced = try #require(try Self.json("content/ui-voice/strings.json")["strings"] as? [String: [String: Any]])
        let catalog = try #require(try Self.json("apps/ios/ScienceKids/Resources/Localizable.xcstrings")["strings"] as? [String: [String: Any]])
        #expect(!voiced.isEmpty)
        for (key, line) in voiced {
            let localizations = catalog[key]?["localizations"] as? [String: [String: Any]]
            #expect(localizations != nil, "\(key) is not in Localizable.xcstrings")
            for language in ["en", "vi"] {
                let shown = (localizations?[language]?["stringUnit"] as? [String: Any])?["value"] as? String
                #expect(shown == line[language] as? String, "\(key) \(language)")
            }
        }
    }

    /// Every line the Chơi screens read through `UIVoiceCatalog` has words to make a clip from.
    @Test func everyKeyTheScreensReadHasWords() throws {
        let voiced = try #require(try Self.json("content/ui-voice/strings.json")["strings"] as? [String: Any])
        let keys = [SortAppLine.pickFirstKey, SortAppLine.hintKey(.first), SortAppLine.hintKey(.again),
                    SortAppLine.hintKey(.first, discoverer: true), SortAppLine.hintKey(.again, discoverer: true),
                    SortAppLine.pickGroupKey, SortAppLine.groupDoneKey,
                    // SK-080 E1d: the board's two mascot lines.
                    ArrangeAppLine.checkPartialKey, ArrangeAppLine.revealedKey,
                    // SK-084 E4b: the note under Explorer's first true / false (thumbs up / down).
                    LessonSession.trueFalseIntroKey]
        for key in keys {
            #expect(voiced[key] != nil, "\(key) has no line in content/ui-voice/strings.json")
        }
        // Every key the screens read is in the catalog in both languages.
        let catalog = try #require(try Self.json("apps/ios/ScienceKids/Resources/Localizable.xcstrings")["strings"] as? [String: [String: Any]])
        for key in keys {
            let localizations = catalog[key]?["localizations"] as? [String: Any]
            #expect(localizations?["en"] != nil && localizations?["vi"] != nil, "\(key) in both languages")
        }
    }
}
