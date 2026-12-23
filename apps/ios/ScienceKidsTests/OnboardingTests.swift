import AudioKit
import ContentKit
import ContentModel
import Foundation
import LessonPlayer
import Profiles
import Testing
import UIKit
@testable import ScienceKids

// SK-011: what the screens do with the profile and the content, without the UI.

@MainActor
@Suite struct OnboardingModelTests {
    /// B4.1: Song ngữ → cả hai, Tiếng Anh trước → chỉ EN, Tiếng Việt trước → cả hai.
    @Test func voiceFollowsTheLanguageMode() {
        let model = OnboardingModel()
        #expect(model.languageMode == .bilingual, "canvas default")
        #expect(model.voiceMode == .both)
        model.languageMode = .enFirst
        #expect(model.voiceMode == .en)
        model.languageMode = .viFirst
        #expect(model.voiceMode == .both)
        model.languageMode = .enFirst
        model.grade = 3
        #expect(model.voiceMode == .en, "Discoverer keeps the suggestion")
        model.grade = 1
        #expect(model.voiceMode == .both, "Explorer is always both (B4.1)")
    }

    /// Once the parent picks a voice, the mode and the grade no longer change it.
    @Test func parentChoiceSticks() {
        let model = OnboardingModel()
        model.languageMode = .enFirst
        model.chooseVoice(.vi)
        model.languageMode = .bilingual
        model.grade = 1
        #expect(model.voiceMode == .vi)
        #expect(model.parentChoseVoice)
    }

    @Test func needsNameAvatarAndGrade() throws {
        let model = OnboardingModel()
        #expect(!model.canCreate)
        model.name = "  "
        model.avatar = .ech
        model.grade = 3
        #expect(!model.canCreate, "blank name")
        model.name = "Minh"
        #expect(model.canCreate)
        model.avatar = nil
        #expect(!model.canCreate)
    }

    /// The acceptance path: Tiếng Anh trước, "Minh", ếch, lớp 3, voice kept.
    @Test func makesTheProfileOfTheTicket() throws {
        let model = OnboardingModel()
        model.languageMode = .enFirst
        model.name = "Minh"
        model.avatar = .ech
        model.grade = 3
        let tz = try #require(TimeZone(identifier: "Asia/Ho_Chi_Minh"))
        let profile = try model.makeProfile(now: Date(timeIntervalSince1970: 1_793_244_165), timeZone: tz)
        #expect(profile.displayName == "Minh")
        #expect(profile.avatar == "ech")
        #expect(profile.grade == 3)
        #expect(profile.ageGroup == .discoverer)
        #expect(profile.languageMode == .enFirst)
        #expect(profile.voiceMode == .en)
        #expect(profile.timezone == "Asia/Ho_Chi_Minh")
    }
}

@MainActor
@Suite struct AppModelTests {
    static func tempStore() -> (ProfileLibraryStore, URL) {
        let dir = FileManager.default.temporaryDirectory.appendingPathComponent("AppModelTests-\(UUID().uuidString)")
        return (ProfileLibraryStore(directory: dir), dir)
    }

    static func minh() throws -> ChildProfile {
        try ChildProfile.create(displayName: "Minh", avatar: "ech", grade: 3, languageMode: .enFirst, voiceMode: .en)
    }

    @Test func noFileMeansWelcome() {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        #expect(AppModel(store: store, library: .empty).profile == nil)
    }

    /// Create, then "relaunch" (a new model on the same file): the profile is back, Home opens.
    @Test func createdProfileSurvivesARelaunch() throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        let first = AppModel(store: store, library: .empty)
        let profile = try Self.minh()
        try first.createProfile(profile)
        #expect(first.profile == profile)
        #expect(FileManager.default.fileExists(atPath: store.fileURL.path))
        let relaunched = AppModel(store: store, library: .empty)
        #expect(relaunched.profile == profile)
    }

    /// SK-042: Cài đặt changes the language (and its voice) of the profile in use, saved at once,
    /// so a relaunch keeps it; the other fields stay.
    @Test func settingsLanguageIsSavedAndSurvivesARelaunch() throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        let model = AppModel(store: store, library: .empty)
        let profile = try Self.minh()
        try model.createProfile(profile)
        #expect(model.setLanguage(.viFirst))
        #expect(model.profile?.languageMode == .viFirst)
        #expect(model.profile?.voiceMode == .vi)
        let relaunched = AppModel(store: store, library: .empty)
        #expect(relaunched.profile?.languageMode == .viFirst)
        #expect(relaunched.profile?.voiceMode == .vi)
        #expect(relaunched.profile?.id == profile.id)
        #expect(relaunched.profile?.displayName == profile.displayName)
        #expect(model.speech.firstLanguageOnly == nil, "Tiếng Việt: one voice, nothing split")
        #expect(model.setLanguage(.bilingual))
        #expect(AppModel(store: store, library: .empty).profile?.voiceMode == .both)
        // Duy 13/11: Cả hai says English by itself, Vietnamese on the VI button.
        #expect(model.speech.firstLanguageOnly == "en")
        #expect(AppModel(store: store, library: .empty).speech.firstLanguageOnly == "en")
    }

    /// SK-212: the line under the voices says what "Cả hai" then plays: Song ngữ the English, with
    /// the Vietnamese on the VI button; the other modes both voices one after the other.
    @Test(arguments: LanguageMode.allCases)
    func voiceHintSaysWhatBothPlays(mode: LanguageMode) throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        let model = AppModel(store: store, library: .empty)
        try model.createProfile(ChildProfile.create(displayName: "Minh", avatar: "ech", grade: 3, languageMode: mode, voiceMode: .both))
        let line = Utterance(id: "line", clips: [
            .init(hash: "a", language: "en", text: "Look"), .init(hash: "b", language: "vi", text: "Nhìn này"),
        ])
        let heard = model.speech.firstVoice(of: line).clips.map(\.language)
        let onTheButton = model.speech.secondVoice(of: line)?.clips.map(\.language)
        switch mode {
        case .bilingual:
            #expect(heard == ["en"] && onTheButton == ["vi"])
            #expect(ProfileSetupScreen.voiceHint(for: mode) == "profile.voice.hint")
        case .enFirst, .viFirst:
            #expect(heard == ["en", "vi"] && onTheButton == nil)
            #expect(ProfileSetupScreen.voiceHint(for: mode) == "profile.voice.hint.joined")
        }
    }

    /// SK-215: in Cài đặt the row in use says what the child hears, for the nine pairs of words and
    /// voice; a tap on it gives the voice its line promises, and then the row's usual line. The
    /// two other rows never change.
    @Test(arguments: LanguageMode.allCases, VoiceMode.allCases)
    func settingsRowSaysWhatIsHeard(mode: LanguageMode, voice: VoiceMode) throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        let model = AppModel(store: store, library: .empty)
        try model.createProfile(ChildProfile.create(displayName: "Minh", avatar: "ech", grade: 3, languageMode: mode, voiceMode: voice))
        /// What the listen button plays, then the VI button; the clips a line has for the voice
        /// (`LessonSession.utterance`).
        func heard() throws -> [[String]?] {
            let clips: [Utterance.Clip] = switch try #require(model.profile?.voiceMode) {
            case .en: [.init(hash: "a", language: "en", text: "Look")]
            case .vi: [.init(hash: "b", language: "vi", text: "Nhìn này")]
            case .both: [.init(hash: "a", language: "en", text: "Look"), .init(hash: "b", language: "vi", text: "Nhìn này")]
            }
            let line = Utterance(id: "line", clips: clips)
            return [model.speech.firstVoice(of: line).clips.map(\.language), model.speech.secondVoice(of: line)?.clips.map(\.language)]
        }
        let usual: (key: String, heard: [[String]?]) = switch mode {
        case .enFirst: ("settings.language.en_detail", [["en"], nil])
        case .viFirst: ("settings.language.vi_detail", [["vi"], nil])
        case .bilingual: ("settings.language.both_detail", [["en"], ["vi"]])
        }
        let now: (key: String, heard: [[String]?]) = switch (mode, voice) {
        case (.enFirst, .vi): ("settings.language.en_detail.voice_vi", [["vi"], nil])
        case (.enFirst, .both): ("settings.language.en_detail.voice_both", [["en", "vi"], nil])
        case (.viFirst, .en): ("settings.language.vi_detail.voice_en", [["en"], nil])
        case (.viFirst, .both): ("settings.language.vi_detail.voice_both", [["en", "vi"], nil])
        case (.bilingual, .en): ("settings.language.both_detail.voice_en", [["en"], nil])
        case (.bilingual, .vi): ("settings.language.both_detail.voice_vi", [["vi"], nil])
        case (.enFirst, .en), (.viFirst, .vi), (.bilingual, .both): usual
        }
        #expect(SettingsScreen.detailKey(for: mode, selected: true, voice: voice) == now.key)
        #expect(try heard() == now.heard)
        // A row not in use says what it would give, whatever the voice.
        #expect(SettingsScreen.detailKey(for: mode, selected: false, voice: voice) == usual.key)
        // The app has the line in both languages.
        for language in ["en", "vi"] {
            let strings = try #require(Bundle.main.path(forResource: language, ofType: "lproj").flatMap(Bundle.init(path:)))
            #expect(strings.localizedString(forKey: now.key, value: "missing", table: nil) != "missing", "\(now.key), \(language)")
        }

        #expect(model.setLanguage(mode))
        #expect(model.profile?.voiceMode == .matching(mode))
        #expect(try heard() == usual.heard)
        #expect(SettingsScreen.detailKey(for: mode, selected: true, voice: .matching(mode)) == usual.key)
    }

    /// SK-047 (tester 16/11, `-SKTestProfile`): no profile → the test profile is saved (Lớp 3,
    /// Discoverer, the mode asked) and Home opens; a saved profile is never replaced.
    @Test func testProfileOnlyWhenThereIsNone() throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        let fresh = AppModel(store: store, library: .empty)
        #expect(fresh.makeTestProfileIfNone(languageMode: .bilingual))
        let made = try #require(fresh.profile)
        #expect(made.grade == 3)
        #expect(made.ageGroup == .discoverer)
        #expect(made.languageMode == .bilingual)
        #expect(made.voiceMode == .both)
        #expect(try store.load().active == made, "saved, so a relaunch opens Home")

        let relaunched = AppModel(store: store, library: .empty)
        #expect(!relaunched.makeTestProfileIfNone(languageMode: .enFirst))
        #expect(relaunched.profile == made)

        let (other, otherDir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: otherDir) }
        let minh = try Self.minh()
        try AppModel(store: other, library: .empty).createProfile(minh)
        let kept = AppModel(store: other, library: .empty)
        #expect(!kept.makeTestProfileIfNone(languageMode: .bilingual))
        #expect(kept.profile == minh)
    }

    @Test func settingsLanguageWithoutAFileChangesNothing() throws {
        let model = AppModel(store: nil, library: .empty)
        #expect(!model.setLanguage(.enFirst))
        #expect(model.profile == nil)
    }

    @Test func unreadableFileMeansWelcome() throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        try Data("not json".utf8).write(to: store.fileURL)
        #expect(AppModel(store: store, library: .empty).profile == nil)
    }

    @Test func noStoreCannotCreate() throws {
        let model = AppModel(store: nil, library: .empty)
        #expect(throws: (any Error).self) { try model.createProfile(try Self.minh()) }
        #expect(model.profile == nil)
    }

    /// SK-016: the content opens after launch (pack with its clips, or the fixtures), then Home shows it.
    @Test func contentLoadsAfterLaunch() async {
        let model = AppModel(store: nil, content: .loading)
        #expect(model.library == .empty)
        #expect(model.content.ready == nil)
        await model.loadContent()
        #expect(model.library.topic(id: BundledContentTests.sampleTopicID) != nil)
        #expect((model.speech.loader != nil) == BundledContentTests.hasPack, "clips only with the pack")
        await model.loadContent() // once open, stays open
        #expect(model.content.ready != nil)
    }

    @Test func navigation() {
        let model = AppModel(store: nil, library: .empty)
        let topic = UUID()
        let lesson = UUID()
        model.openTopic("rocks-and-soils")
        model.openLesson(topicID: topic, lessonID: lesson)
        #expect(model.path == [.topic("rocks-and-soils"), .lesson(topicID: topic, lessonID: lesson)])
        model.goBack()
        #expect(model.path == [.topic("rocks-and-soils")])
        model.showTab(.words)
        #expect(model.path.isEmpty)
        #expect(model.homeTab == .words)
    }

    /// SK-030: Home opens on the profile's own group; the chips show another one, kept while the
    /// child goes into a topic and back; a new profile starts on its own group again.
    @Test func journeyGroupDefaultsToTheProfile() async throws {
        let (store, dir) = Self.tempStore()
        defer { try? FileManager.default.removeItem(at: dir) }
        let content = BundledContentTests.fixturesOnTheSyllabus()
        let model = AppModel(store: store, library: content.library, syllabus: content.syllabus)
        let minh = try Self.minh() // Lớp 3: Discoverer
        try model.createProfile(minh)
        #expect(model.shownGroup(for: minh) == .discoverer)
        #expect(model.journey(for: .discoverer).count == 14, "SK-062")
        model.journeyGroup = .scientist
        #expect(model.shownGroup(for: minh) == .scientist)
        // SK-100: a Scientist topic with its id but no content yet (and, until the designer's
        // icon lands, the earth-and-sky strand icon).
        model.openTopic("new-moving-earth")
        #expect(model.journeyTopic(key: "new-moving-earth")?.ageGroup == .scientist)
        #expect(model.journeyTopic(key: "new-moving-earth")?.content == nil)
        model.goBack()
        #expect(model.shownGroup(for: minh) == .scientist)
        // SK-182: a second profile goes through the server (`addProfile`); here the device's only
        // profile leaves first (SK-183 `removeChildLocally`), then the new one is the first again.
        let an = try ChildProfile.create(displayName: "An", avatar: "ca", grade: 1, languageMode: .bilingual, voiceMode: .both)
        await model.removeChildLocally(minh.id)
        try model.createProfile(an)
        #expect(model.shownGroup(for: an) == .explorer)
        #expect(model.journey(for: .explorer).count == 10, "SK-061")
    }

    /// Every topic opens, written or not (SK-030); an unknown key finds nothing.
    @Test func everyTopicKeyOpens() {
        let model = AppModel(store: nil, library: BundledContent.loadFixtures(), syllabus: BundledContent.bundledSyllabus())
        for group in Topic.AgeGroup.known {
            for topic in model.journey(for: group) {
                #expect(model.journeyTopic(key: topic.key) == topic, "\(topic.key)")
            }
        }
        #expect(model.journeyTopic(key: "no-such-topic") == nil)
        #expect(AppModel(store: nil, content: .loading).journey(for: .discoverer).isEmpty)
    }
}

@Suite struct BundledContentTests {
    /// The schema fixture (`packages/content-schema/fixtures/valid`): lesson 1 of Ăn uống lành
    /// mạnh, the app's content when the build has no pack. SK-062: that topic left the syllabus and
    /// its content is archived (the pack's copy is never shown); the fixture stays a fixture.
    static let topicID = UUID(uuidString: "d3a514ef-02cd-4386-a358-f01e425a10f8")!
    static let lessonOne = UUID(uuidString: "4b11eb40-9a47-4e5e-b4b5-bea60264ded3")!
    /// SK-062: the sample lesson of the pack, Discoverer #1 lesson 1 *Đất và nước trên Trái Đất*
    /// (`content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md`), the lesson the UI
    /// tests play (`LessonFixture`).
    static let earthTopicID = UUID(uuidString: "505bb78f-0480-4213-9fe2-9d1604859e60")!
    static let earthLesson = UUID(uuidString: "87429abc-33e3-403c-a228-4d4510da6e53")!
    /// SK-062: Đá và đất lesson 7, the merged fossil lesson (lesson 8 before the new order).
    static let fossilLesson = UUID(uuidString: "89838997-a0a7-4e75-a862-a4f2136700df")!
    static let hasPack = Bundle.main.url(forResource: BundledContent.packFolderName, withExtension: nil) != nil
    /// What the app opens at launch has: the sample lesson with the pack, the fixture without.
    static var sampleTopicID: UUID { hasPack ? earthTopicID : topicID }
    static var sampleLesson: UUID { hasPack ? earthLesson : lessonOne }

    /// The topic of the syllabus the fixture is grafted onto (`fixturesOnTheSyllabus`), and the slot
    /// of its lesson.
    static let graftKey = "rocks-and-soils"
    static let graftNumber = 2

    /// What the app opens at launch: the pack when the build has one, else the fixtures.
    static func library() async -> ContentLibrary {
        await BundledContent.load().ready?.library ?? .empty
    }

    /// SK-062: the fixtures on the bundled syllabus, with the fixture grafted on a listed topic so
    /// that tests have a written topic of the syllabus without the pack: Đá và đất (Discoverer #6)
    /// takes the fixture's topic id and its lesson 2 the fixture lesson's id; its other lessons keep
    /// their ids, lessons the fixtures do not have (unwritten). On the journey the content's title,
    /// strand and level win (`Journey`): #6 reads "Ăn uống lành mạnh", humans_health, level 2.
    static func fixturesOnTheSyllabus() -> AppContent {
        let fixtures = BundledContent.fixtures()
        let syllabus = fixtures.syllabus.map { syllabus in
            Syllabus(
                schemaVersion: syllabus.schemaVersion, syllabusVersion: syllabus.syllabusVersion, aiDraft: syllabus.aiDraft,
                groups: syllabus.groups.map { group in
                    Syllabus.Group(ageGroup: group.ageGroup, oakYears: group.oakYears, topics: group.topics.map { topic in
                        guard topic.key == Self.graftKey else { return topic }
                        return Syllabus.TopicEntry(
                            key: topic.key, number: topic.number, title: topic.title, strand: topic.strand, level: topic.level,
                            topicId: Self.topicID,
                            lessons: topic.lessons.map { lesson in
                                Syllabus.LessonEntry(
                                    number: lesson.number, title: lesson.title, statutory: lesson.statutory, sensitive: lesson.sensitive,
                                    lessonId: lesson.number == Self.graftNumber ? Self.lessonOne : lesson.lessonId
                                )
                            },
                            oakYear: topic.oakYear
                        )
                    })
                }
            )
        }
        return AppContent(library: fixtures.library, source: .fixtures, rulesData: fixtures.rulesData, pack: nil, syllabus: syllabus)
    }

    /// The fixtures are in the bundle as a folder reference (`valid/…`), and decode: the app's
    /// content when the build has no pack (SK-016).
    @Test func fixturesAreBundled() throws {
        let root = try #require(Bundle.main.url(forResource: BundledContent.folderName, withExtension: nil))
        #expect(FileManager.default.fileExists(atPath: root.appendingPathComponent("discoverer/an-uong-lanh-manh/topic.json").path))
        let fixtures = BundledContent.fixtures()
        let topics = fixtures.library.topics(for: .discoverer)
        #expect(topics.map(\.id) == [Self.topicID])
        #expect(topics.first?.lessons.count == 1)
        #expect(fixtures.source == .fixtures)
        #expect(fixtures.rules(for: .discoverer) != nil, "rules.json is bundled for the fixtures")
        #expect(fixtures.clips == nil, "no audio without the pack")
    }

    /// SK-016: with `content/.build/pack` built, the build embeds it as `pack/`; the app opens it
    /// (checksums pass), has the voice clips, reads the rules from the manifest, and gives the
    /// topic pack's version for `content_version`. Skipped when the build has no pack. SK-062:
    /// checked on the sample lesson (Discoverer #1 lesson 1).
    @Test(.enabled(if: hasPack)) func packIsBundledAndOpens() async throws {
        let state = await BundledContent.load()
        let content = try #require(state.ready, "the bundled pack did not open")
        guard case .pack(let version) = content.source else {
            Issue.record("expected the pack, got \(content.source)")
            return
        }
        #expect(!version.isEmpty)
        let topic = try #require(content.library.topic(id: Self.earthTopicID))
        #expect(topic.lessons.map(\.id).contains(Self.earthLesson))
        #expect(topic.topic.title.audio?.en != nil, "the pack's strings have audio")
        #expect(content.clips != nil)
        #expect(content.rules(for: .discoverer) != nil, "manifest rules")
        let pack = try #require(content.pack)
        #expect(content.contentVersion(of: Self.earthTopicID) == pack.manifest.topics.first { $0.id == Self.earthTopicID }?.version)
        let hash = try #require(topic.lessons.first { $0.id == Self.earthLesson }?.title.audio?.en)
        let clip = try await pack.assetData(for: hash)
        #expect(ContentPack.sha256Hex(clip) == hash)
        // SK-062: Ăn uống lành mạnh is archived; a pack that still carries it never shows it.
        #expect(content.library.topic(id: Self.topicID) == nil, "rebuild the pack: Ăn uống lành mạnh is archived (SK-062)")
    }

    /// The repo's build folder (`content/.build/<sub>`), found from `#filePath`; nil when not built.
    static func repoBuild(_ sub: String, filePath: String = #filePath) -> URL? {
        var dir = URL(fileURLWithPath: filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("content/.build/\(sub)")
            if FileManager.default.fileExists(atPath: candidate.appendingPathComponent("catalog/v1/manifest.json").path) {
                return candidate
            }
            dir.deleteLastPathComponent()
        }
        return nil
    }

    /// SK-124: the "server" half of the split build (`content-cli build --split`): every topic
    /// of the manifest. The bundle embeds `pack-split/bundle` (4 topics, same manifest).
    static func remoteRoot() throws -> URL {
        try #require(repoBuild("pack-split/remote"), "no content/.build/pack-split/remote: run content-cli build --split")
    }

    /// SK-124: what the app holds once every topic is downloaded: the full manifest's topics
    /// (`pack-split/remote`) on the bundled syllabus. The whole journey (every topic, every lesson
    /// slot) is checked on this; the bundle alone has only the topics of `bundle-topics.json`.
    static func fullContent() async throws -> AppContent {
        let pack = try await ContentPack.load(from: DirectoryPackSource(root: try remoteRoot()), appVersion: nil)
        return AppContent(
            library: pack.library, source: .pack(contentVersion: pack.manifest.contentVersion),
            rulesData: pack.rulesData, pack: pack, syllabus: BundledContent.bundledSyllabus()
        )
    }

    /// SK-124: the topic slugs the split build puts in the bundle (`tools/content-cli/bundle-topics.json`).
    static func bundleTopicSlugs(filePath: String = #filePath) throws -> Set<String> {
        var dir = URL(fileURLWithPath: filePath).deletingLastPathComponent()
        while dir.path != "/", !FileManager.default.fileExists(atPath: dir.appendingPathComponent("tools/content-cli/bundle-topics.json").path) {
            dir.deleteLastPathComponent()
        }
        struct Config: Decodable { let topics: [String] }
        let data = try Data(contentsOf: dir.appendingPathComponent("tools/content-cli/bundle-topics.json"))
        return Set(try JSONDecoder().decode(Config.self, from: data).topics)
    }

    /// The bundle embeds `pack-split/bundle`, whose manifest is the server's (`pack-split/remote`,
    /// same `content_version`): an older embedded pack means the app was not built again after
    /// `build --split`. The UI tests read the sample lesson from `content/.build/pack` through
    /// `#filePath` (`LessonFixture`): the bundled sample lesson must read the same (SK-124: the
    /// versions differ, the split build re-encodes media; the lesson's words do not).
    @Test(.enabled(if: hasPack)) func packIsWhatTheUITestsRead() async throws {
        let packLesson = try #require(await Self.library().lesson(id: Self.earthLesson)?.lesson)
        let remote = try await ContentPack.load(from: DirectoryPackSource(root: try Self.remoteRoot()), appVersion: nil)
        let embedded = try #require(await BundledContent.load().ready?.pack)
        #expect(embedded.manifest.contentVersion == remote.manifest.contentVersion, "the app embeds an older pack: build the app again")
        #expect(Set(embedded.manifest.topics.map(\.id)) == Set(remote.manifest.topics.map(\.id)), "the bundle lists every topic of the manifest")
        var sources = [("pack-split/remote", remote)]
        if let repoPack = Self.repoBuild("pack") {
            sources.append(("pack", try await ContentPack.load(from: DirectoryPackSource(root: repoPack), appVersion: nil)))
        }
        for (name, built) in sources {
            let builtLesson = try #require(built.library.lesson(id: Self.earthLesson)?.lesson, "no sample lesson in content/.build/\(name)")
            #expect(packLesson.title.en == builtLesson.title.en, "\(name)")
            #expect(packLesson.quiz.map(\.key) == builtLesson.quiz.map(\.key), "\(name)")
            #expect(packLesson.quiz.map(\.prompt.en) == builtLesson.quiz.map(\.prompt.en), "\(name)")
        }
    }

    /// SK-124: the bundle opens exactly the topics of `bundle-topics.json` (4), each with all its
    /// lessons; every other topic the syllabus lists and the manifest has is on the journey in its
    /// slot, not on the device (no content), with the manifest entry its card downloads.
    @Test(.enabled(if: hasPack)) func bundleHasTheConfiguredTopicsAndTheRestToDownload() async throws {
        let content = try #require(await BundledContent.load().ready)
        let slugs = try Self.bundleTopicSlugs()
        #expect(slugs.count == 4)
        #expect(Set(content.library.topics.map(\.topic.slug)) == slugs, "the bundle opens the topics of bundle-topics.json")
        let pack = try #require(content.pack)
        let manifestIDs = Set(pack.manifest.topics.map(\.id))
        let syllabus = try #require(content.syllabus)
        let full = try await Self.fullContent()
        var toDownload = 0
        for group in Topic.AgeGroup.known {
            for entry in syllabus.topics(for: group) {
                let topic = try #require(content.journeyTopic(key: entry.key), "\(entry.key)")
                guard let id = entry.topicId, manifestIDs.contains(id) else { continue }
                if let written = topic.content {
                    #expect(slugs.contains(written.topic.slug), "\(entry.key): on the device but not bundled")
                    #expect(
                        Set(written.lessons.map(\.id)) == Set(full.library.topic(id: id)?.lessons.map(\.id) ?? []),
                        "\(entry.key): the bundled topic has every lesson of the server's"
                    )
                } else {
                    toDownload += 1
                    #expect(content.remoteEntry(for: topic)?.id == id, "\(entry.key): no manifest entry to download")
                    #expect(topic.firstPlayable == nil, "\(entry.key): nothing to play before the download")
                }
            }
        }
        #expect(toDownload > 0)
        #expect(content.journeyTopic(key: "new-earth-surface")?.content?.id == Self.earthTopicID, "the sample topic is bundled")
    }

    /// SK-030: `content/syllabus.json` is in the bundle and decodes.
    @Test func syllabusIsBundled() throws {
        #expect(Bundle.main.url(forResource: BundledContent.syllabusName, withExtension: "json") != nil)
        let syllabus = try #require(BundledContent.bundledSyllabus())
        #expect(syllabus.groups.map(\.topics.count) == [10, 14, 9], "SK-100")
        #expect(BundledContent.fixtures().syllabus == syllabus, "the fixtures get it too")
    }

    /// What the app opens at launch, laid over the syllabus: every topic of each group, none
    /// locked, numbered on in order. Topics get written over time, so nothing here counts the
    /// written ones: every written topic of a group is on its journey with its content, a topic
    /// plays when it has a written lesson (an unwritten topic opens with nothing to play), and each
    /// written lesson sits in the topic that has it. SK-062: with the pack, Discoverer #1 lesson 1 is
    /// the sample lesson and nothing is appended; without it, the fixture (no longer listed) comes
    /// after the 14 topics.
    @Test func journeyOfTheBundle() async throws {
        let content = try #require(await BundledContent.load().ready)
        let syllabus = try #require(content.syllabus)
        for group in Topic.AgeGroup.known {
            let topics = content.journey(for: group)
            let listed = syllabus.topics(for: group)
            #expect(topics.prefix(listed.count).map(\.key) == listed.map(\.key), "\(group): the syllabus topics first, in order")
            #expect(topics.map(\.number) == Array(1..<topics.count + 1), "\(group)")
            let written = Set(content.library.topics(for: group).map(\.id))
            #expect(Set(topics.compactMap { $0.content?.id }) == written, "\(group): every written topic is on the journey")
            #expect(!topics.contains { $0.key == "healthy-eating" }, "\(group): SK-062, Ăn uống lành mạnh left the syllabus")
            for topic in topics {
                let playable = topic.lessons.contains { $0.lesson != nil }
                #expect((topic.firstPlayable != nil) == playable, "\(topic.key)")
                if topic.content == nil {
                    #expect(!playable, "\(topic.key): an unwritten topic opens, with nothing to play")
                }
                for lesson in topic.lessons.compactMap(\.lesson) {
                    #expect(topic.content?.lessons.contains { $0.id == lesson.id } == true, "\(topic.key): \(lesson.slug)")
                }
            }
        }
        let discoverer = content.journey(for: .discoverer)
        if Self.hasPack {
            #expect(discoverer.count == syllabus.topics(for: .discoverer).count, "the pack has no Discoverer topic the syllabus does not list")
            let earth = try #require(discoverer.first)
            #expect(earth.key == "new-earth-surface")
            try #require(earth.lessons.count == 5)
            #expect(earth.lessons[0].lesson?.id == Self.earthLesson)
            #expect(earth.lessons[0].title.vi == "Đất và nước trên Trái Đất")
        } else {
            let last = try #require(discoverer.last)
            #expect(last.content?.id == Self.topicID)
            #expect(last.key == "an-uong-lanh-manh")
            #expect(last.number == syllabus.topics(for: .discoverer).count + 1)
            #expect(last.lessons.first?.lesson?.id == Self.lessonOne)
        }
    }

    /// Every lesson id of the syllabus that the pack has sits in its slot (SK-062: Đá và đất in its
    /// new order, the merged fossil lesson at 7 of 14), and the sample lesson has its Vietnamese voice.
    /// SK-063 (pack of 22/11): every lesson of Discoverer #1–#6 is in the pack, 37 to play, no
    /// "Chưa có nội dung" row there; a lesson `build` left out shows up here first. SK-065 (pack of
    /// 23/11): #7 *Hệ Mặt Trời* too, 8 lessons, 45 to play on #1–#7. SK-066 (pack of 23/11): #8
    /// *Đại dương*, 8 lessons, 53 to play on #1–#8. SK-067 (pack of 24/11): #9 *Nước đổi dạng*,
    /// 7 lessons, 60 to play on #1–#9. SK-068 (pack of 25/11): #10 *Sông, hồ và vòng tuần hoàn
    /// nước*, 7 lessons, 67 to play on #1–#10.
    /// SK-124: checked on the full manifest (`fullContent`, every topic downloaded): the bundle has
    /// 4 topics (`bundleHasTheConfiguredTopicsAndTheRestToDownload`).
    @Test(.enabled(if: hasPack)) func packLessonsTakeTheirSlots() async throws {
        let content = try await Self.fullContent()
        let syllabus = try #require(content.syllabus)
        for group in Topic.AgeGroup.known {
            for entry in syllabus.topics(for: group) {
                let topic = try #require(content.journeyTopic(key: entry.key), "\(entry.key)")
                for slot in entry.lessons {
                    guard let id = slot.lessonId, content.library.lesson(id: id) != nil else { continue }
                    #expect(topic.lessons.first { $0.number == slot.number }?.lesson?.id == id, "\(entry.key) lesson \(slot.number)")
                }
            }
        }
        let firstTen = content.journey(for: .discoverer).prefix(10)
        #expect(firstTen.map(\.lessons.count) == [5, 5, 4, 4, 5, 14, 8, 8, 7, 7])
        for topic in firstTen {
            let missing = topic.lessons.filter { $0.lesson == nil }.map(\.number)
            #expect(missing.isEmpty, "\(topic.key): lessons \(missing) not in the pack")
        }
        #expect(firstTen.flatMap(\.lessons).compactMap(\.lesson).count == 67)
        let solar = try #require(content.journeyTopic(key: "new-solar-system"))
        #expect(solar.number == 7)
        #expect(solar.content?.topic.slug == "he-mat-troi")
        #expect(solar.lessons.compactMap(\.lesson).count == 8, "SK-065: #7 has 8 lessons to play")
        let oceans = try #require(content.journeyTopic(key: "new-oceans"))
        #expect(oceans.number == 8)
        #expect(oceans.content?.topic.slug == "dai-duong")
        #expect(oceans.lessons.compactMap(\.lesson).count == 8, "SK-066: #8 has 8 lessons to play")
        let water = try #require(content.journeyTopic(key: "introduction-to-states-of-matter-and-changing-states"))
        #expect(water.number == 9)
        #expect(water.content?.topic.slug == "nuoc-doi-dang")
        #expect(water.lessons.compactMap(\.lesson).count == 7, "SK-067: #9 has 7 lessons to play")
        let rivers = try #require(content.journeyTopic(key: "new-rivers-and-lakes"))
        #expect(rivers.number == 10)
        #expect(rivers.content?.topic.slug == "song-ho-va-vong-tuan-hoan-nuoc")
        #expect(rivers.lessons.compactMap(\.lesson).count == 7, "SK-068: #10 has 7 lessons to play")
        let rocks = try #require(content.journeyTopic(key: "rocks-and-soils"))
        #expect(rocks.lessons.count == 14)
        #expect(rocks.lessons[6].lesson?.id == Self.fossilLesson, "SK-062: the merged fossil lesson is 7")
        let earth = try #require(content.journeyTopic(key: "new-earth-surface"))
        let one = try #require(earth.lessons.first?.lesson)
        #expect(one.id == Self.earthLesson)
        #expect(one.title.audio?.vi != nil, "VI voice in the pack")
        #expect(content.rules(for: .discoverer) != nil)
    }

    /// The lesson header says "Bài 1/5" for the sample lesson and "Bài 7/14" for the fossil lesson:
    /// the journey's numbers, not the pack's order. Without the pack the fixture is the only lesson
    /// of its (unlisted) topic: "Bài 1/1".
    @Test func lessonPlaceOnTheJourney() async throws {
        let content = try #require(await BundledContent.load().ready)
        let sample = content.journeyPlace(topicID: Self.sampleTopicID, lessonID: Self.sampleLesson)
        #expect(sample?.number == 1)
        #expect(sample?.count == (Self.hasPack ? 5 : 1))
        if Self.hasPack {
            // SK-124: Đá và đất is not bundled: its place once downloaded (full manifest).
            let full = try await Self.fullContent()
            let rocks = try #require(full.journeyTopic(key: "rocks-and-soils")?.content?.id)
            let fossil = full.journeyPlace(topicID: rocks, lessonID: Self.fossilLesson)
            #expect(fossil?.number == 7)
            #expect(fossil?.count == 14)
        }
        #expect(content.journeyPlace(topicID: Self.sampleTopicID, lessonID: UUID()) == nil)
    }

    /// "Học tiếp" points at the first written lesson in journey order, whatever is written: no
    /// topic before its topic has a lesson to play, nor any lesson before it in its topic. A
    /// group with nothing written has no card. Discoverer always has one: the sample lesson
    /// (Discoverer #1 lesson 1 in the pack; the fixture without it).
    @Test func continueCardPointsAtTheFirstWrittenLesson() async throws {
        let content = try #require(await BundledContent.load().ready)
        for group in Topic.AgeGroup.known {
            let topics = content.journey(for: group)
            guard let target = Journey.continueTarget(in: topics) else {
                #expect(topics.allSatisfy { $0.firstPlayable == nil }, "\(group): lessons to play but no card")
                continue
            }
            let lesson = try #require(target.lesson.lesson, "\(group): the card points at an unwritten lesson")
            #expect(lesson.estMinutes > 0, "\(group)")
            let index = try #require(topics.firstIndex { $0.key == target.topic.key })
            #expect(topics[..<index].allSatisfy { $0.firstPlayable == nil }, "\(group): a topic before \(target.topic.key) has a lesson")
            #expect(
                target.topic.lessons.filter { $0.number < target.lesson.number }.allSatisfy { $0.lesson == nil },
                "\(group): a lesson before \(target.lesson.number) in \(target.topic.key) is written"
            )
        }
        let discoverer = try #require(Journey.continueTarget(in: content.journey(for: .discoverer)))
        #expect(discoverer.lesson.lesson?.id == Self.sampleLesson)
    }

    /// "Từ vựng chủ đề · n từ": the distinct vocabulary terms of a topic's written lessons; a
    /// written topic has some, an unwritten one 0. Checked on every topic of the bundle.
    @Test func topicWords() async throws {
        let content = try #require(await BundledContent.load().ready)
        for group in Topic.AgeGroup.known {
            for topic in content.journey(for: group) {
                let written = topic.lessons.compactMap(\.lesson)
                #expect(topic.wordCount == Set(written.flatMap { $0.vocab.map(\.key) }).count, "\(topic.key)")
                #expect((topic.wordCount > 0) == !written.isEmpty, "\(topic.key): \(topic.wordCount) words, \(written.count) lessons")
            }
        }
        let sample = try #require(content.journey(for: .discoverer).first { $0.content?.id == Self.sampleTopicID })
        #expect(Self.hasPack ? sample.wordCount > 0 : sample.wordCount == 8, "\(sample.wordCount)")
    }

    /// SK-030: the paid plan is off in the trial: no "Miễn phí" tag, every lesson open.
    @Test func paidPlanIsOff() {
        #expect(!AppFeatures.paidPlanEnabled)
    }
}

@Suite struct ContentTextTests {
    static let title = Spoken(en: "Healthy eating", vi: "Ăn uống lành mạnh")
    static let question = Spoken(en: "What should we eat to stay healthy?", vi: "Ta cần ăn gì để khoẻ mạnh?")

    @Test func bilingual() {
        let mode = LanguageMode.bilingual
        #expect(mode.name(Self.title) == "Ăn uống lành mạnh", "canvas: names in Vietnamese")
        #expect(mode.secondName(Self.title) == "Healthy eating")
        #expect(mode.sentence(Self.question) == "What should we eat to stay healthy?")
        #expect(mode.secondSentence(Self.question) == "Ta cần ăn gì để khoẻ mạnh?")
    }

    @Test func englishFirst() {
        let mode = LanguageMode.enFirst
        #expect(mode.name(Self.title) == "Healthy eating")
        #expect(mode.secondName(Self.title) == nil)
        #expect(mode.sentence(Self.question) == "What should we eat to stay healthy?")
        #expect(mode.hidesSentenceSecondLanguage)
    }

    @Test func vietnameseFirst() {
        let mode = LanguageMode.viFirst
        #expect(mode.name(Self.title) == "Ăn uống lành mạnh")
        #expect(mode.sentence(Self.question) == "Ta cần ăn gì để khoẻ mạnh?")
        #expect(mode.secondSentence(Self.question) == "What should we eat to stay healthy?")
        // SK-042: Tiếng Việt shows one language: no English caption, no English line.
        #expect(mode.secondName(Self.title) == nil)
        #expect(mode.hidesSentenceSecondLanguage)
    }

    /// SK-030: a syllabus title whose `vi` is not translated yet shows `en`, with no second name
    /// (it would repeat the English).
    @Test func syllabusTitleFallsBackToEnglish() {
        let untranslated = Syllabus.Title(en: "Types of food", vi: nil)
        let translated = Syllabus.Title(en: "Healthy eating", vi: "Ăn uống lành mạnh")
        for mode in LanguageMode.allCases {
            #expect(mode.name(untranslated) == "Types of food")
            #expect(mode.secondName(untranslated) == nil)
        }
        #expect(LanguageMode.bilingual.name(translated) == "Ăn uống lành mạnh")
        #expect(LanguageMode.bilingual.secondName(translated) == "Healthy eating")
        #expect(LanguageMode.enFirst.name(translated) == "Healthy eating")
        #expect(LanguageMode.enFirst.secondName(translated) == nil)
        #expect(LanguageMode.viFirst.name(translated) == "Ăn uống lành mạnh")
    }

    /// Clips follow `voice_mode`; none until the pack has audio (the speaker stays hidden).
    @Test func clipsByVoice() {
        let spoken = Spoken(en: "a", vi: "b", audio: SpokenAudio(en: "e1", vi: nil))
        #expect(spoken.clips(for: .en) == ["e1"])
        #expect(spoken.clips(for: .vi).isEmpty, "VI clip missing: skipped quietly")
        #expect(spoken.clips(for: .both) == ["e1"])
        #expect(Self.question.clips(for: .both).isEmpty)
    }
}

@Suite struct ArtTests {
    /// Every avatar and art piece is in the asset catalog (SVG, vector kept).
    @Test func assetsExist() {
        for avatar in AvatarChoice.allCases {
            #expect(UIImage(named: avatar.imageName) != nil, "\(avatar.imageName)")
        }
        for name in ["ArtBrandMark", "ArtWelcomeHills", "ArtMascot", "ArtTopicBowl"] {
            #expect(UIImage(named: name) != nil, "\(name)")
        }
    }

    @Test func avatarIDs() {
        #expect(AvatarChoice.allCases.map(\.rawValue) == ["ca", "ech", "ga", "meo", "chim", "trau"], "canvas ids")
        #expect(AvatarChoice.ech.imageName == "AvatarEch")
        #expect(AvatarChoice.of("unknown") == .ech)
    }
}
