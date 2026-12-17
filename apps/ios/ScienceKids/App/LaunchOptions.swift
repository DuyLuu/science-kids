import Foundation
import OSLog
import AudioKit
import LessonEngine
import Profiles

/// Debug switches read from launch arguments (`xcrun simctl launch … -SKGallery YES`).
/// Read from `ProcessInfo.arguments`, not `UserDefaults`, so no required-reason API is used
/// (PrivacyInfo.xcprivacy stays empty). Release builds ignore them.
struct LaunchOptions: Equatable {
    /// `-SKGallery YES`: open the DesignSystem gallery instead of the first screen (SK-008).
    var showsGallery = false
    /// `-SKReduceMotion YES`: turn every motion preset off, as the system Reduce Motion setting
    /// does (for UI tests, which cannot flip the system setting).
    var reducesMotion = false
    /// `-SKGalleryScrollTo <section>`: open the gallery scrolled to a section (`buttons`, `motion`…),
    /// so a screenshot can be taken from the command line.
    var galleryScrollTarget: String?
    /// `-SKResetProfile YES`: delete the saved child profile at launch, so the app opens on Welcome
    /// as after a fresh install (SK-011 UI tests, screenshots).
    var resetsProfile = false
    /// `-SKAudioProbe YES`: an invisible accessibility element `debug.audio` whose value is what
    /// the voice player did (JSON), for the SK-016 UI tests.
    var showsAudioProbe = false
    /// `-SKAssumeVoiceOver YES`: act as if VoiceOver were on (no autoplay); the simulator has no
    /// VoiceOver (SK-016).
    var assumesVoiceOver = false
    /// `-SKSyncOff YES`: no server (UI tests that are not about sync, so they make no guest
    /// users). Also on when the app is the host of the unit tests (SK-022).
    var syncOff = false
    /// `-SKResendLastAttempt <n>`: after the launch sync, send the last finished attempt `n` more
    /// times (SK-022 T2).
    var resendLastAttempt = 0
    /// `-SKSyncProbe YES`: an invisible accessibility element `debug.sync` with the sync state (JSON).
    var showsSyncProbe = false
    /// `-SKSyncUnreachable YES`: the server address is replaced by one that does not resolve, so
    /// every call fails like a device without network (SK-022 T2 on the simulator, which cannot
    /// cut its own network). The real Keychain session and queue are used.
    var syncUnreachable = false
    /// `-SKContentFolder <absolute path>`: play the content files of a folder on the Mac (the
    /// shape of `packages/content-schema/fixtures/valid`) instead of the bundle's pack or fixtures,
    /// without audio. For trying content the bundle does not have (SK-033: word cards with
    /// pictures) without touching `packages/`.
    var contentFolder: String?
    /// `-SKContentPack <absolute path>`: open a content pack built on the Mac (the folder that holds
    /// `catalog/v1/manifest.json`) instead of the bundle's, with every check of the bundled pack.
    /// For trying a pack with pictures (SK-033) before it is embedded. `-SKContentFolder` wins
    /// when both are given.
    var contentPack: String?
    /// `-SKOpenLesson <lesson id>`: once the content is open (and a profile exists), open that
    /// lesson as if picked on its topic. For screenshots and UI tests of a lesson the journey puts
    /// far down the map (SK-040: the Explorer test lesson of `apps/ios/TestContent`).
    var openLesson: UUID?
    /// `-SKTestProfile YES` (or a language mode: `bilingual`, `en_first`, `vi_first`): when the
    /// device has no child profile at launch, save a test profile (Lớp 3, Discoverer, that language;
    /// `YES` is Song ngữ) before the first screen, so a UI test on a fresh install skips Welcome and
    /// Profile (SK-047, tester 16/11). A saved profile is kept as it is. With `-SKResetProfile YES`
    /// every launch starts from a clean test profile.
    var testProfile: LanguageMode?
    /// `-SKLearnGateOff YES`: Học's arrow never waits for the page's voice (SK-070), for the UI
    /// tests that run through Học without checking the gate.
    var learnGateOff = false
    /// `-SKPlayMode one_group_at_a_time | all_at_once` (SK-071 step 2): how the baskets open,
    /// over `play_mode` of the content's rules, so the UI tests of either screen do not depend on
    /// the pack the build embeds.
    var playMode: SortPlayMode?
    /// `-SKOpenTopic <topic key>` (SK-089): once the content is open (and a profile exists), open
    /// that topic's lesson list. The key is the journey key (`rocks-and-soils`) or the content
    /// slug (`da-va-dat`).
    var openTopic: String?
    /// `-SKSeedProgress <n>` (SK-089, with `-SKOpenTopic`): the first `n` written lessons of that
    /// topic count as done (2 stars) for this run only, in memory; nothing is saved or synced.
    /// For the Topic screen's scroll to a next lesson far down the list.
    var seedProgress = 0
    /// `-SKUnwrittenTopics <key,key…>` (SK-142): the journeys lay these syllabus topics as not
    /// written yet ("Sắp có", every lesson "Chưa có nội dung", no download card), for this run
    /// only. Every syllabus topic has lessons since SK-104 (03/12); the "Sắp có" UI tests
    /// (`OnboardingUITests`) still need one. Keys are syllabus keys (`new-moving-earth`).
    var unwrittenTopics: Set<String> = []
    /// `-SKMuteAudio YES` or environment `SK_MUTE_AUDIO=1` (SK-113): the voice player gets a
    /// `MutedClipBackend`, so nothing sounds while clips still "play" for their length and end.
    /// Every UI test sets it (`SKApp.make()`); for a debug run by hand:
    /// `xcrun simctl launch booted vn.sciencekids.app -SKMuteAudio YES`.
    var mutesAudio = false
    /// `-SKHangAudio YES` or environment `SK_HANG_AUDIO=1` (SK-091): the voice player gets a
    /// `HangingClipBackend`: every clip start hangs 10 s off the main actor and is skipped after
    /// `SpeechPlayer.defaultStartTimeout`; nothing sounds. Wins over `mutesAudio`.
    var hangsAudio = false
    /// `-SKBreakClips YES` (SK-091): every clip reaches the voice player with its header wiped
    /// (`BrokenClipsLoader`), after the pack's check: the probe must list them as failed, muted too.
    var breaksClips = false
    /// `-SKContentBaseURL <url>` or environment `SK_CONTENT_BASE_URL` (SK-124): where topics are
    /// downloaded from, over Info.plist's `SKContentBaseURL`; `none` turns downloads off for the
    /// run. For the UI tests and a tester's run with `python3 -m http.server` without editing
    /// `Local.xcconfig`.
    var contentBaseURL: String?
    /// `-SKResetDownloads YES` (SK-124): delete the downloaded topics (the store) at launch.
    var resetsDownloads = false
    /// `-SKOpenCredits <sha256 prefix,prefix…>` (SK-094): once the content is open (and a profile
    /// exists), open "Image credits" listing only those pictures (and the other files of the same
    /// picture), so a UI test can shoot cards that sit hundreds of rows down the full list.
    var openCredits: [String] = []
    /// `-SKFakeAccount YES` (SK-182, debug builds only): the server is `FakeAccountServer`, a fake
    /// kept in a file of Application Support: guests, parent accounts, code `123456`, limits 1/2,
    /// a seeded account `family@example.com` with two profiles. For the account UI tests; no
    /// mailbox, no network. `-SKResetProfile YES` empties it too.
    var fakeAccount = false
    /// SK-183 with `-SKFakeAccount`: `-SKFakeAccountGone YES` deletes the stored session's user on
    /// the fake server at launch (deleted on another device: the next call says
    /// `account_not_found`); `-SKFakeAccountRefused YES` refuses the account's session (refresh
    /// token gone); `-SKFakeAccountFail a,b` makes calls fail: `delete` (offline), `reauth` (delete
    /// says `reauth_required` once), `mergeLost` (the first merge's answer is lost), `mergeOffline`,
    /// `ticketExpired` (tickets are made expired).
    var fakeAccountGone = false
    var fakeAccountRefused = false
    var fakeAccountFail: Set<String> = []
    /// SK-185 with `-SKFakeAccount`: `-SKFakeReportGate premium` closes the parent report's gate on
    /// the fake server (`premium_required`); anything else, or no flag, leaves it `open`.
    var fakeReportGate = "open"

    init(arguments: [String], environment: [String: String] = [:]) {
        #if DEBUG
        showsGallery = Self.flag("-SKGallery", in: arguments)
        reducesMotion = Self.flag("-SKReduceMotion", in: arguments)
        galleryScrollTarget = Self.value("-SKGalleryScrollTo", in: arguments)
        resetsProfile = Self.flag("-SKResetProfile", in: arguments)
        showsAudioProbe = Self.flag("-SKAudioProbe", in: arguments)
        assumesVoiceOver = Self.flag("-SKAssumeVoiceOver", in: arguments)
        learnGateOff = Self.flag("-SKLearnGateOff", in: arguments)
        if let text = Self.value("-SKPlayMode", in: arguments) {
            // SK-071 tester 29/11: a typo is reported, never played as the other screen.
            playMode = SortPlayMode.exactly(text)
            if playMode == nil {
                Logger(subsystem: "vn.sciencekids.app", category: "launch").error("-SKPlayMode \(text, privacy: .public): not all_at_once or one_group_at_a_time")
                assertionFailure("-SKPlayMode \(text): not all_at_once or one_group_at_a_time")
            }
        }
        syncOff = Self.flag("-SKSyncOff", in: arguments) || environment["XCTestConfigurationFilePath"] != nil
        resendLastAttempt = Self.value("-SKResendLastAttempt", in: arguments).flatMap(Int.init) ?? 0
        showsSyncProbe = Self.flag("-SKSyncProbe", in: arguments)
        syncUnreachable = Self.flag("-SKSyncUnreachable", in: arguments)
        contentFolder = Self.value("-SKContentFolder", in: arguments)
        // SK-124: `SK_CONTENT_PACK` (set by every UI test, `SKApp.make()`): the full content tree
        // (`content/.build/pack-split/remote`), so the lesson UI tests of topics that are not
        // bundled any more still find them; the SK-124 tests clear it to test the bundle.
        contentPack = Self.value("-SKContentPack", in: arguments) ?? environment["SK_CONTENT_PACK"].flatMap { $0.isEmpty ? nil : $0 }
        contentBaseURL = Self.value("-SKContentBaseURL", in: arguments) ?? environment["SK_CONTENT_BASE_URL"]
        resetsDownloads = Self.flag("-SKResetDownloads", in: arguments)
        openLesson = Self.value("-SKOpenLesson", in: arguments).flatMap(UUID.init(uuidString:))
        openTopic = Self.value("-SKOpenTopic", in: arguments)
        openCredits = (Self.value("-SKOpenCredits", in: arguments) ?? "")
            .split(separator: ",").map { $0.trimmingCharacters(in: .whitespaces).lowercased() }.filter { !$0.isEmpty }
        mutesAudio = AudioMute.isRequested(arguments: arguments, environment: environment)
        hangsAudio = AudioHang.isRequested(arguments: arguments, environment: environment)
        breaksClips = Self.flag("-SKBreakClips", in: arguments)
        fakeAccount = Self.flag("-SKFakeAccount", in: arguments)
        fakeAccountGone = Self.flag("-SKFakeAccountGone", in: arguments)
        fakeAccountRefused = Self.flag("-SKFakeAccountRefused", in: arguments)
        fakeAccountFail = Set((Self.value("-SKFakeAccountFail", in: arguments) ?? "")
            .split(separator: ",").map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty })
        fakeReportGate = Self.value("-SKFakeReportGate", in: arguments)?.lowercased() == "premium" ? "premium" : "open"
        seedProgress = max(Self.value("-SKSeedProgress", in: arguments).flatMap(Int.init) ?? 0, 0)
        unwrittenTopics = Set((Self.value("-SKUnwrittenTopics", in: arguments) ?? "")
            .split(separator: ",").map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty })
        testProfile = Self.value("-SKTestProfile", in: arguments).flatMap { value in
            Self.flag("-SKTestProfile", in: arguments) ? .bilingual : LanguageMode(rawValue: value.lowercased())
        }
        #endif
    }

    static let current = LaunchOptions(arguments: ProcessInfo.processInfo.arguments, environment: ProcessInfo.processInfo.environment)

    /// `-Name YES` (also `1`, `true`), the NSArgumentDomain spelling of a boolean default.
    static func flag(_ name: String, in arguments: [String]) -> Bool {
        guard let value = value(name, in: arguments) else { return false }
        return ["yes", "1", "true"].contains(value.lowercased())
    }

    /// The argument after `name`, if any.
    static func value(_ name: String, in arguments: [String]) -> String? {
        guard let index = arguments.firstIndex(of: name), index + 1 < arguments.count else { return nil }
        return arguments[index + 1]
    }
}
