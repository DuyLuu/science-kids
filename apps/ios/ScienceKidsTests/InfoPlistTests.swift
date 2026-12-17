import LessonPlayer
import Testing
import UIKit
@testable import ScienceKids

/// SK-005: what the installed bundle declares, read at run time on the simulator.
@MainActor
@Suite struct InfoPlistTests {
    private let info = Bundle.main.infoDictionary ?? [:]

    @Test func versionAndBuild() {
        let appInfo = AppInfo(bundle: .main)
        #expect(appInfo.version == "0.4.0", "SK-101: 0.4.0 renders read_passage, home_experiment, open_response (SK-080: 0.3.0 arrange_board)")
        #expect(appInfo.build == "2", "E5 30/11: build 2 for the device install")
        #expect(appInfo.versionLine.hasSuffix(" · \(appInfo.bundleID)"))
    }

    /// CFBundle resolves `~ipad` keys for the current device, so the same key
    /// gives the iPhone list on iPhone and the iPad list on iPad.
    @Test func orientationsFollowDevice() throws {
        let orientations = try #require(info["UISupportedInterfaceOrientations"] as? [String])
        if UIDevice.current.userInterfaceIdiom == .pad {
            #expect(Set(orientations) == [
                "UIInterfaceOrientationPortrait",
                "UIInterfaceOrientationPortraitUpsideDown",
                "UIInterfaceOrientationLandscapeLeft",
                "UIInterfaceOrientationLandscapeRight",
            ])
        } else {
            #expect(orientations == ["UIInterfaceOrientationPortrait"])
        }
    }

    /// Split View and Slide Over need the app not to require full screen.
    @Test func doesNotRequireFullScreen() {
        #expect(info["UIRequiresFullScreen"] == nil)
    }

    @Test func fontsDeclaredAndBundled() throws {
        let fonts = try #require(info["UIAppFonts"] as? [String])
        #expect(fonts.count == 4)
        for path in fonts {
            #expect(Bundle.main.url(forResource: path, withExtension: nil) != nil, "missing \(path)")
        }
        #expect(Bundle.main.url(forResource: "Phudu/OFL", withExtension: "txt") != nil)
        #expect(Bundle.main.url(forResource: "BeVietnamPro/OFL", withExtension: "txt") != nil)
    }

    @Test func privacyManifestBundled() throws {
        let url = try #require(Bundle.main.url(forResource: "PrivacyInfo", withExtension: "xcprivacy"))
        // SK-022: no tracking; what goes to the server is declared, for the app's function only.
        let plist = try #require(try PropertyListSerialization.propertyList(from: Data(contentsOf: url), format: nil) as? [String: Any])
        #expect(plist["NSPrivacyTracking"] as? Bool == false)
        let collected = plist["NSPrivacyCollectedDataTypes"] as? [[String: Any]] ?? []
        #expect(Set(collected.compactMap { $0["NSPrivacyCollectedDataType"] as? String }) == [
            "NSPrivacyCollectedDataTypeUserID", "NSPrivacyCollectedDataTypeName",
            "NSPrivacyCollectedDataTypeProductInteraction", "NSPrivacyCollectedDataTypeOtherDataTypes",
            "NSPrivacyCollectedDataTypeEmailAddress", // SK-182: the parent account
        ])
        #expect(collected.allSatisfy { $0["NSPrivacyCollectedDataTypeTracking"] as? Bool == false })
        #expect(collected.allSatisfy { ($0["NSPrivacyCollectedDataTypePurposes"] as? [String]) == ["NSPrivacyCollectedDataTypePurposeAppFunctionality"] })
    }

    /// SK-171: the required-reason APIs the app calls are declared with their reason: disk space
    /// (TopicDownloader, SK-124) and system boot time (`systemUptime` in the Play step's tap gate).
    @Test func privacyManifestDeclaresRequiredReasonAPIs() throws {
        let url = try #require(Bundle.main.url(forResource: "PrivacyInfo", withExtension: "xcprivacy"))
        let plist = try #require(try PropertyListSerialization.propertyList(from: Data(contentsOf: url), format: nil) as? [String: Any])
        let accessed = plist["NSPrivacyAccessedAPITypes"] as? [[String: Any]] ?? []
        var reasons: [String: [String]] = [:]
        for entry in accessed {
            if let type = entry["NSPrivacyAccessedAPIType"] as? String {
                reasons[type] = entry["NSPrivacyAccessedAPITypeReasons"] as? [String] ?? []
            }
        }
        #expect(reasons == [
            "NSPrivacyAccessedAPICategoryDiskSpace": ["E174.1"],
            "NSPrivacyAccessedAPICategorySystemBootTime": ["35F9.1"],
        ])
    }

    /// SK-171: ITSAppUsesNonExemptEncryption is the export-compliance answer, Duy's to give (SK-171,
    /// open question); the app does not set it yet. Flip this test when the key goes in.
    @Test func exportComplianceLeftToDuy() {
        #expect(info["ITSAppUsesNonExemptEncryption"] == nil)
    }

    /// SK-022: Info.plist carries the Supabase settings of the build (values never printed here).
    @Test func supabaseSettingsAreWired() {
        #expect(Bundle.main.object(forInfoDictionaryKey: "SKSupabaseURL") is String)
        #expect(Bundle.main.object(forInfoDictionaryKey: "SKSupabasePublishableKey") is String)
    }

    @Test func shipsEnglishAndVietnamese() {
        #expect(Set(Bundle.main.localizations).isSuperset(of: ["en", "vi"]))
    }

    /// The string catalog compiles to en.lproj and vi.lproj (SK-011 replaced the SK-005
    /// placeholder keys with the onboarding, Home and Topic strings).
    @Test(arguments: [
        ("en", "Next", "Start the journey", "Bilingual"),
        ("vi", "Tiếp", "Bắt đầu hành trình", "Song ngữ"),
    ])
    func interfaceStringsLocalized(language: String, next: String, start: String, bilingual: String) throws {
        let bundle = try Self.bundle(language)
        #expect(bundle.localizedString(forKey: "welcome.next", value: nil, table: nil) == next)
        #expect(bundle.localizedString(forKey: "profile.start", value: nil, table: nil) == start)
        #expect(bundle.localizedString(forKey: "welcome.mode.bilingual", value: nil, table: nil) == bilingual)
    }

    /// Every interface string exists in both languages, with a non-empty value
    /// (plural keys live in the English .stringsdict).
    @Test func everyKeyInBothLanguages() throws {
        let en = try Self.keys("en")
        let vi = try Self.keys("vi")
        #expect(en.count > 80, "\(en.count) keys")
        #expect(en == vi, "only en: \(en.subtracting(vi).sorted()), only vi: \(vi.subtracting(en).sorted())")
        let viBundle = try Self.bundle("vi")
        for key in vi {
            let value = viBundle.localizedString(forKey: key, value: "<missing>", table: nil)
            #expect(!value.isEmpty && value != "<missing>", "vi \(key)")
        }
    }

    @Test func formatsFillIn() throws {
        let en = try Self.bundle("en")
        let vi = try Self.bundle("vi")
        func format(_ bundle: Bundle, _ key: String, _ args: any CVarArg...) -> String {
            String(format: bundle.localizedString(forKey: key, value: nil, table: nil), arguments: args)
        }
        #expect(format(vi, "home.greeting %@", "Minh") == "Chào Minh!")
        #expect(format(en, "home.greeting %@", "Minh") == "Hi Minh!")
        #expect(format(vi, "topic.lesson.soon_a11y %lld %@", 3, "Fats in food") == "Bài 3: Fats in food. Chưa có nội dung")
        #expect(format(en, "home.journey.title_group %@", "Scientist") == "Scientist journey")
        // SK-030: nothing is locked any more.
        #expect(vi.localizedString(forKey: "topic.lesson.locked %lld", value: "<missing>", table: nil) == "<missing>")
        #expect(format(vi, "home.continue.lesson %lld %lld %@", 1, 5, "Thức ăn cho ta những gì?") == "Bài 1/5 · Thức ăn cho ta những gì?")
        // 10/11: no more "easy → hard" (the syllabus follows Oak's order); progress on the journey.
        #expect(format(en, "home.journey.count %lld", 1) == "1 topic")
        #expect(format(en, "home.journey.count %lld", 17) == "17 topics")
        #expect(format(vi, "home.journey.count %lld", 17) == "17 chủ đề")
        #expect(format(vi, "home.journey.count_started %lld", 3) == "3 đã bắt đầu")
        #expect(format(en, "home.journey.count_started %lld", 3) == "3 started")
        #expect(format(vi, "home.journey.done %lld %lld", 5, 5) == "Đã xong · 5/5 bài")
        #expect(format(en, "home.journey.done %lld %lld", 5, 5) == "Done · 5/5 lessons")
        #expect(format(vi, "home.journey.learning %lld %lld", 2, 5) == "Đang học · 2/5 bài")
        #expect(format(vi, "home.journey.level %lld %lld %lld", 3, 0, 2) == "Mức 3 · 0/2 bài")
        #expect(format(vi, "home.journey.soon") == "Sắp có")
        #expect(format(en, "home.journey.soon") == "Coming soon")
        #expect(format(vi, "topic.lesson.done_a11y %lld %@ %lld", 2, "Khủng long", 3) == "Bài 2: Khủng long. Đã xong, tốt nhất 3 trên 3 sao")
        #expect(format(vi, "progress.lessons_a11y %lld %lld", 1, 5) == "Đã xong 1 trên 5 bài")
    }

    /// SK-034: the strings of the journey map (spec 12; Duy 10/11: "Chặng n", no Year; SK-035
    /// content-editor 10/11: "đã xong" before the numbers read by VoiceOver).
    @Test func roadmapStringsFillIn() throws {
        let en = try Self.bundle("en")
        let vi = try Self.bundle("vi")
        func format(_ bundle: Bundle, _ key: String, _ args: any CVarArg...) -> String {
            String(format: bundle.localizedString(forKey: key, value: nil, table: nil), arguments: args)
        }
        #expect(format(vi, "home.journey.segment %lld", 2) == "Chặng 2")
        #expect(format(en, "home.journey.segment %lld", 2) == "Stage 2")
        #expect(format(vi, "home.journey.segment_done %lld %lld", 1, 5) == "1/5 xong")
        #expect(format(en, "home.journey.segment_done %lld %lld", 1, 5) == "1/5 done")
        #expect(format(vi, "home.journey.segment_a11y %lld %lld %lld", 2, 0, 6) == "Chặng 2, đã xong 0 trên 6 chủ đề")
        #expect(format(en, "home.journey.segment_a11y %lld %lld %lld", 2, 0, 6) == "Stage 2, 0 of 6 topics done")
        #expect(format(vi, "home.journey.finish") == "Về đích")
        #expect(format(en, "home.journey.finish") == "Finish")
        #expect(format(vi, "home.journey.finish_done %lld", 1) == "1 đã xong")
        #expect(format(en, "home.journey.finish_done %lld", 1) == "1 done")
        #expect(format(vi, "home.journey.stars_a11y %lld", 3) == "3 sao")
        #expect(format(en, "home.journey.stars_a11y %lld", 1) == "1 star")
        #expect(format(en, "home.journey.stars_a11y %lld", 3) == "3 stars")
        #expect(format(vi, "home.journey.done_a11y %lld %lld", 5, 5) == "Đã xong, 5 trên 5 bài")
        #expect(format(en, "home.journey.done_a11y %lld %lld", 5, 5) == "Done, 5 of 5 lessons")
        #expect(format(vi, "home.journey.learning_a11y %lld %lld", 3, 5) == "Đang học, đã xong 3 trên 5 bài")
        #expect(format(vi, "home.journey.level_a11y %lld %lld %lld", 2, 0, 2) == "Mức 2, đã xong 0 trên 2 bài")
        #expect(format(vi, "home.journey.new_a11y %lld %lld", 0, 5) == "Chủ đề mới, đã xong 0 trên 5 bài")
        for key in ["home.journey.segment_year_done %lld %lld %lld"] {
            #expect(vi.localizedString(forKey: key, value: "<missing>", table: nil) == "<missing>", "no Year on the stages")
        }
    }

    /// SK-031: the Play words fit every game (SK-078: the baskets; the tray and its strings are
    /// gone), so none names a tray, a dish or a balance; what the pictures are comes from the content.
    @Test(arguments: ["en", "vi"])
    func playStringsAreGeneric(language: String) throws {
        let bundle = try Self.bundle(language)
        let keys = ["lesson.play.mascot", "lesson.play.a11y.pick", "lesson.play.a11y.picked", "lesson.play.a11y.shelf_hint",
                    "lesson.play.back", "lesson.explorer.play.next"]
        for key in keys {
            let value = bundle.localizedString(forKey: key, value: "<missing>", table: nil)
            #expect(value != "<missing>", "\(language) \(key)")
            for word in ["mâm", "món", "tray", "food", "balanced", "cân bằng", "thức ăn"] {
                #expect(!value.lowercased().contains(word), "\(language) \(key): \(value)")
            }
        }
        // SK-078: the strings only the tray used are out of the catalog.
        for key in ["lesson.play.done", "lesson.play.tray_label", "lesson.play.remove %@", "lesson.play.tray_a11y %lld %lld",
                    "lesson.play.meter_ok", "lesson.play.meter_missing", "lesson.play.need %@", "lesson.play.a11y.unpick"] {
            #expect(bundle.localizedString(forKey: key, value: "<missing>", table: nil) == "<missing>", "\(language) \(key)")
        }
    }

    /// SK-031: the card names its set (`collectible.set.<set>`); a set the app has no name for yet
    /// shows the generic "Cards" · "Thẻ", never the raw key. SK-032 (Duy 9/11) adds `dinosaurs`,
    /// SK-053 (Explorer #8 "Lớn lên") `life_cycles`, SK-058 (Explorer #9 "Núi, sông và biển") `landforms`,
    /// SK-061 (Explorer #10 "Bầu trời ngày và đêm") `sky`, SK-065 (Discoverer #7 "Hệ Mặt Trời") `solar_system`,
    /// SK-066 (Discoverer #8 "Đại dương") `ocean`, SK-067 (Discoverer #9 "Nước đổi dạng") `water_states`,
    /// SK-068 (Discoverer #10 "Sông, hồ và vòng tuần hoàn nước") `rivers_lakes`,
    /// SK-095 (Discoverer #11 "Cây sống thế nào") `plant_life`, SK-096 (Discoverer #12 "Ánh sáng, bóng và cầu vồng") `light_colour`,
    /// SK-103 (Scientist #2 "Các vì sao và vũ trụ") `universe`, SK-104 (Scientist #3 "Trái Đất chuyển động")
    /// `moving_earth`, SK-097 (Discoverer #13 "Âm thanh quanh ta") `nature_sounds`; locked ahead of their
    /// packs (lượt 7, 03/12): SK-105 (Scientist #4 "Khí hậu trên Trái Đất") `climates`, SK-098
    /// (Discoverer #14 "Bảo vệ thiên nhiên") `nature_keepers`; lượt 7 tiếp (04/12): SK-106 (Scientist #5
    /// "Vòng đời và sinh sản") `new_life`; SK-107 (Scientist #8 "Đa dạng sự sống") `variety_of_life`.
    @Test(arguments: [
        ("en", "Earth cards", "Food cards", "Dinosaur cards", "Life cycle cards", "Landform cards", "Sky cards", "Solar System cards", "Ocean cards", "Water and ice cards", "River and lake cards", "Plant life cards", "Light and colour cards", "Universe cards", "Moving Earth cards", "Nature sounds cards", "Climate cards", "Nature keepers cards", "New life cards", "Variety of life cards", "Cards"),
        ("vi", "Thẻ Trái Đất", "Thẻ thực phẩm", "Thẻ khủng long", "Thẻ vòng đời", "Thẻ núi sông", "Thẻ bầu trời", "Thẻ hệ Mặt Trời", "Thẻ đại dương", "Thẻ nước và băng", "Thẻ sông và hồ", "Thẻ sự sống của cây", "Thẻ ánh sáng và màu sắc", "Thẻ vũ trụ", "Thẻ Trái Đất chuyển động", "Thẻ âm thanh thiên nhiên", "Thẻ khí hậu", "Thẻ loài giữ thiên nhiên", "Thẻ sự sống mới", "Thẻ đa dạng sự sống", "Thẻ"),
    ])
    func collectibleSetNames(language: String, earth: String, food: String, dinosaurs: String, lifeCycles: String, landforms: String, sky: String, solarSystem: String, ocean: String, waterStates: String, riversLakes: String, plantLife: String, lightColour: String, universe: String, movingEarth: String, natureSounds: String, climates: String, natureKeepers: String, newLife: String, varietyOfLife: String, generic: String) throws {
        let bundle = try Self.bundle(language)
        func name(_ set: String) -> String {
            bundle.localizedString(forKey: CollectibleSetName.key(for: set, in: bundle), value: "<missing>", table: nil)
        }
        #expect(CollectibleSetName.key(for: "earth", in: bundle) == "collectible.set.earth")
        #expect(name("earth") == earth)
        #expect(name("food") == food)
        #expect(CollectibleSetName.key(for: "dinosaurs", in: bundle) == "collectible.set.dinosaurs")
        #expect(name("dinosaurs") == dinosaurs)
        #expect(CollectibleSetName.key(for: "life_cycles", in: bundle) == "collectible.set.life_cycles")
        #expect(name("life_cycles") == lifeCycles)
        #expect(CollectibleSetName.key(for: "landforms", in: bundle) == "collectible.set.landforms")
        #expect(name("landforms") == landforms)
        #expect(CollectibleSetName.key(for: "sky", in: bundle) == "collectible.set.sky")
        #expect(name("sky") == sky)
        #expect(CollectibleSetName.key(for: "solar_system", in: bundle) == "collectible.set.solar_system")
        #expect(name("solar_system") == solarSystem)
        #expect(CollectibleSetName.key(for: "ocean", in: bundle) == "collectible.set.ocean")
        #expect(name("ocean") == ocean)
        #expect(CollectibleSetName.key(for: "water_states", in: bundle) == "collectible.set.water_states")
        #expect(name("water_states") == waterStates)
        #expect(CollectibleSetName.key(for: "rivers_lakes", in: bundle) == "collectible.set.rivers_lakes")
        #expect(name("rivers_lakes") == riversLakes)
        #expect(CollectibleSetName.key(for: "plant_life", in: bundle) == "collectible.set.plant_life")
        #expect(name("plant_life") == plantLife)
        #expect(CollectibleSetName.key(for: "light_colour", in: bundle) == "collectible.set.light_colour")
        #expect(name("light_colour") == lightColour)
        #expect(CollectibleSetName.key(for: "universe", in: bundle) == "collectible.set.universe")
        #expect(name("universe") == universe)
        #expect(CollectibleSetName.key(for: "moving_earth", in: bundle) == "collectible.set.moving_earth")
        #expect(name("moving_earth") == movingEarth)
        #expect(CollectibleSetName.key(for: "nature_sounds", in: bundle) == "collectible.set.nature_sounds")
        #expect(name("nature_sounds") == natureSounds)
        #expect(CollectibleSetName.key(for: "climates", in: bundle) == "collectible.set.climates")
        #expect(name("climates") == climates)
        #expect(CollectibleSetName.key(for: "nature_keepers", in: bundle) == "collectible.set.nature_keepers")
        #expect(name("nature_keepers") == natureKeepers)
        #expect(CollectibleSetName.key(for: "new_life", in: bundle) == "collectible.set.new_life")
        #expect(name("new_life") == newLife)
        #expect(CollectibleSetName.key(for: "variety_of_life", in: bundle) == "collectible.set.variety_of_life")
        #expect(name("variety_of_life") == varietyOfLife)
        #expect(CollectibleSetName.key(for: "volcanoes", in: bundle) == CollectibleSetName.genericKey)
        #expect(name("volcanoes") == generic)
        #expect(name("") == generic)
    }

    /// SK-108 (Scientist #5 "Lịch sử Trái Đất và sự sống") `earth_history`; locked ahead of its pack
    /// (lượt 9, 05/12): SK-109 (Scientist #6 "Di truyền và thích nghi") `adaptations`, SK-110
    /// `green_planet`.
    @Test(arguments: [
        ("en", "earth_history", "Earth history cards"), ("vi", "earth_history", "Thẻ lịch sử Trái Đất"),
        ("en", "adaptations", "Adaptation cards"), ("vi", "adaptations", "Thẻ thích nghi"),
        ("en", "green_planet", "Green planet cards"), ("vi", "green_planet", "Thẻ hành tinh xanh"),
    ])
    func collectibleSetNamesScientistLate(language: String, set: String, expected: String) throws {
        let bundle = try Self.bundle(language)
        #expect(CollectibleSetName.key(for: set, in: bundle) == "collectible.set.\(set)")
        #expect(bundle.localizedString(forKey: CollectibleSetName.key(for: set, in: bundle), value: "<missing>", table: nil) == expected)
    }

    static func bundle(_ language: String) throws -> Bundle {
        let path = try #require(Bundle.main.path(forResource: language, ofType: "lproj"))
        return try #require(Bundle(path: path))
    }

    /// Keys of a language: Localizable.strings plus Localizable.stringsdict.
    static func keys(_ language: String) throws -> Set<String> {
        let bundle = try bundle(language)
        var keys = Set<String>()
        for ext in ["strings", "stringsdict"] {
            if let url = bundle.url(forResource: "Localizable", withExtension: ext),
               let dict = NSDictionary(contentsOf: url) as? [String: Any] {
                keys.formUnion(dict.keys)
            }
        }
        return keys
    }
}
