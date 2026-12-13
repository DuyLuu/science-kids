import ContentModel
import Foundation
import Profiles

/// SK-093 (phương án B, PM 01/12): the lesson's own words around the content (step names, "Did
/// you know?", Right / Not yet, buttons, VoiceOver labels) follow the profile's language mode
/// from Khởi động to Thưởng, like the app lines of Chơi (SK-059); outside the lesson the screens
/// keep the device language.
///
/// `LessonPlayerView` sets `\.locale` to `locale(for:)`, so every `Text("key")` of the lesson
/// screens is looked up in that language's `.lproj`. Words built as a `String` (VoiceOver labels
/// that are not a `Text`) go through `string(_:language:)` / `format(_:language:_:)`.
public enum LessonChrome {
    /// The language of the lesson's own words: Vietnamese in Tiếng Việt, English in English and in
    /// Cả hai (rule A2: "Cả hai" prints English, the voice says both).
    public static func language(for mode: LanguageMode) -> ContentLanguage {
        mode == .viFirst ? .vi : .en
    }

    /// The languages a VoiceOver label of the lesson says, in order: the chrome language, or
    /// English then Vietnamese in Cả hai (SK-093: the reward's card and sticker).
    public static func spokenLanguages(for mode: LanguageMode) -> [ContentLanguage] {
        mode == .bilingual ? [.en, .vi] : [language(for: mode)]
    }

    /// The locale the lesson screens run in (`\.locale`): string lookups and number formats.
    public static func locale(for mode: LanguageMode) -> Locale {
        Locale(identifier: language(for: mode).rawValue)
    }

    /// The catalog string of `key` in `language`, whatever the device language.
    public static func string(_ key: String, language: ContentLanguage, bundle: Bundle = .main) -> String {
        PlayHintText.text(key, language: language.rawValue, bundle: bundle)
    }

    /// A catalog format (`"lesson.arrange.a11y.place_n %lld"`) in `language`, filled with `arguments`.
    public static func format(_ key: String, language: ContentLanguage, bundle: Bundle = .main, _ arguments: CVarArg...) -> String {
        String(format: string(key, language: language, bundle: bundle), locale: Locale(identifier: language.rawValue), arguments: arguments)
    }

    /// One VoiceOver label in the languages of `mode` (`spokenLanguages(for:)`), each sentence
    /// whole in its own language, never a Vietnamese frame around an English name.
    public static func spokenLabel(mode: LanguageMode, _ sentence: (ContentLanguage) -> String) -> String {
        spokenLanguages(for: mode).map(sentence).joined(separator: " ")
    }
}

extension LessonChrome {
    /// Catalog keys of the reward's labels (SK-093).
    static let stickerKey = "lesson.explorer.reward.sticker_a11y %@"
    static let newCardKey = "lesson.reward.new_card_a11y %@ %@"

    /// VoiceOver label of Explorer's new sticker: "New sticker: Sunrise. Tap to stick it in." in
    /// one language; Cả hai says it in English, then in Vietnamese.
    public static func stickerLabel(_ name: Spoken, mode: LanguageMode, bundle: Bundle = .main) -> String {
        spokenLabel(mode: mode) { language in
            format(stickerKey, language: language, bundle: bundle, name.text(in: language))
        }
    }

    /// VoiceOver label of Discoverer's new card (its tag, name and fact): "New card: Sunrise. The
    /// Sun rises in the east." in one language; Cả hai says it in English, then in Vietnamese.
    public static func newCardLabel(name: Spoken, fact: Spoken, mode: LanguageMode, bundle: Bundle = .main) -> String {
        spokenLabel(mode: mode) { language in
            format(newCardKey, language: language, bundle: bundle, name.text(in: language), fact.text(in: language))
        }
    }
}
