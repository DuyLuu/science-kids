import ContentModel
import Foundation
import Profiles
import Testing
@testable import LessonPlayer

/// SK-093: the lesson's own words follow the profile's language mode (Tiếng Việt → VI; English
/// and Cả hai → EN, rule A2); the reward's VoiceOver labels say one language, or EN then VI in
/// Cả hai. The strings are the app catalog's (`Localizable.xcstrings`), put in a bundle of
/// `en.lproj` / `vi.lproj` like the app's compiled one (the test runner has no app bundle).
@Suite struct LessonChromeTests {
    static let catalogPath = "apps/ios/ScienceKids/Resources/Localizable.xcstrings"
    static let keys = [LessonChrome.stickerKey, LessonChrome.newCardKey, "lesson.arrange.a11y.place_n %lld"]

    static func catalog() throws -> [String: [String: Any]] {
        let data = try Data(contentsOf: Repo.find(catalogPath))
        let json = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
        return try #require(json["strings"] as? [String: [String: Any]])
    }

    static func value(_ key: String, _ language: String, in catalog: [String: [String: Any]]) -> String? {
        let localizations = catalog[key]?["localizations"] as? [String: [String: Any]]
        return (localizations?[language]?["stringUnit"] as? [String: Any])?["value"] as? String
    }

    /// A bundle folder with the catalog's `keys` in `en.lproj` and `vi.lproj`.
    static func bundle() throws -> Bundle {
        let catalog = try catalog()
        let root = FileManager.default.temporaryDirectory.appendingPathComponent("sk093-\(UUID().uuidString)")
        for language in ["en", "vi"] {
            let folder = root.appendingPathComponent("\(language).lproj")
            try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            var table: [String: String] = [:]
            for key in keys { table[key] = try #require(value(key, language, in: catalog), "\(key) \(language)") }
            let data = try PropertyListSerialization.data(fromPropertyList: table, format: .xml, options: 0)
            try data.write(to: folder.appendingPathComponent("Localizable.strings"))
        }
        return try #require(Bundle(path: root.path))
    }

    static let sunrise = Spoken(en: "Sunrise", vi: "Bình minh")
    static let fact = Spoken(en: "The Sun comes up in the east.", vi: "Mặt Trời mọc ở phía đông.")

    @Test func chromeLanguageFollowsTheMode() {
        #expect(LessonChrome.language(for: .viFirst) == .vi)
        #expect(LessonChrome.language(for: .enFirst) == .en)
        #expect(LessonChrome.language(for: .bilingual) == .en, "Cả hai prints English (A2)")
        #expect(LessonChrome.locale(for: .viFirst).identifier == "vi")
        #expect(LessonChrome.locale(for: .bilingual).identifier == "en")
        #expect(LessonChrome.spokenLanguages(for: .bilingual) == [.en, .vi])
        #expect(LessonChrome.spokenLanguages(for: .viFirst) == [.vi])
        #expect(LessonChrome.spokenLanguages(for: .enFirst) == [.en])
    }

    @Test func stickerLabelIsOneLanguageOrEnglishThenVietnamese() throws {
        let bundle = try Self.bundle()
        #expect(LessonChrome.stickerLabel(Self.sunrise, mode: .viFirst, bundle: bundle)
                == "Sticker mới: Bình minh. Chạm để dán vào sổ.")
        #expect(LessonChrome.stickerLabel(Self.sunrise, mode: .enFirst, bundle: bundle)
                == "New sticker: Sunrise. Tap to stick it in.")
        #expect(LessonChrome.stickerLabel(Self.sunrise, mode: .bilingual, bundle: bundle)
                == "New sticker: Sunrise. Tap to stick it in. Sticker mới: Bình minh. Chạm để dán vào sổ.")
    }

    @Test func newCardLabelIsOneLanguageOrEnglishThenVietnamese() throws {
        let bundle = try Self.bundle()
        let vi = LessonChrome.newCardLabel(name: Self.sunrise, fact: Self.fact, mode: .viFirst, bundle: bundle)
        let en = LessonChrome.newCardLabel(name: Self.sunrise, fact: Self.fact, mode: .enFirst, bundle: bundle)
        #expect(vi == "Thẻ mới: Bình minh. Mặt Trời mọc ở phía đông.")
        #expect(en == "New card: Sunrise. The Sun comes up in the east.")
        #expect(LessonChrome.newCardLabel(name: Self.sunrise, fact: Self.fact, mode: .bilingual, bundle: bundle) == en + " " + vi)
        // Never the Vietnamese frame around the English name (SK-061, SK-058 n7).
        #expect(!vi.contains("Sunrise") && !en.contains("Bình minh"))
    }

    @Test func formatPicksTheLanguageWhateverTheDevice() throws {
        let bundle = try Self.bundle()
        #expect(LessonChrome.format("lesson.arrange.a11y.place_n %lld", language: .vi, bundle: bundle, 2) == "ô 2")
        #expect(LessonChrome.format("lesson.arrange.a11y.place_n %lld", language: .en, bundle: bundle, 2) == "place 2")
    }

    /// The new string (SK-093) is in the catalog in both languages with the same placeholders.
    @Test func newStringsHaveBothLanguages() throws {
        let catalog = try Self.catalog()
        for key in [LessonChrome.newCardKey, LessonChrome.stickerKey] {
            let en = try #require(Self.value(key, "en", in: catalog), "\(key) en")
            let vi = try #require(Self.value(key, "vi", in: catalog), "\(key) vi")
            let placeholders = { (text: String) in text.components(separatedBy: "%").count }
            #expect(placeholders(en) == placeholders(vi), "\(key): \(en) / \(vi)")
        }
    }
}
