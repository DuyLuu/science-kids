import AudioKit
import ContentKit
import ContentModel
import Foundation
import LessonEngine
import LessonPlayer
import Observation
import os
import Profiles
import Sync

/// Screens pushed on the main `NavigationStack` (B7.6: Home → Topic → Lesson).
enum AppRoute: Hashable {
    /// A journey topic by its key (SK-030: written or not, every topic opens).
    case topic(String)
    /// SK-012 puts the lesson player behind this route (`MainFlow.destination`).
    case lesson(topicID: UUID, lessonID: UUID)
    /// "Image credits" (SK-033): the credit of every picture in the pack.
    case imageCredits
    /// The flashcards of a lesson's words (SK-035, Từ vựng), by lesson id.
    case words(lessonID: UUID)
    /// Cài đặt (SK-042): the language of the profile in use.
    case settings
}

/// Tabs of the bottom strip on Home (the sidebar on iPad): the journey, then Thẻ, Huy hiệu and
/// Từ vựng (SK-035), all made from the lessons the child has done.
enum HomeTab: String, CaseIterable, Hashable, Sendable {
    case journey
    case cards
    case badges
    case words
}

/// State shared by the app's screens: the child profile, the content, the voice, where the child is.
///
/// - No profile → `OnboardingFlow` (Welcome → Profile); creating one saves the file and switches
///   to `MainFlow` (Home). With a profile at launch the app opens on Home (B7.6).
/// - `content` loads at launch (`loadContent()`, SK-016): the pack with its checks, or the
///   fixtures when the build has no pack. Home waits for it; a pack that fails shows
///   `ContentErrorScreen`.
/// - `sync` (SK-022) keeps the server in step: guest session, profile, attempt queue, Home data.
///   It runs after the content opens, after a profile is made, after each lesson, when the app
///   comes back to the foreground and when the network comes back. It never blocks a screen.
/// - `path` is the main `NavigationStack` path; `homeTab` the tab shown on Home.
@MainActor
@Observable
final class AppModel {
    /// The device's child profiles and the one in use (SK-182: a guest has one, a parent account
    /// up to the server's `limit`).
    internal(set) var profiles = ProfileLibrary()
    /// The profile in use; `nil` → Welcome.
    var profile: ChildProfile? { profiles.active }
    /// SK-182: the parent account (guest or signed in). `nil` when
    /// `AppFeatures.parentAccountsEnabled` is off, in tests that do not need it, and without a server.
    let account: AccountService?
    /// SK-182: the device has two profiles or more and none was picked since launch (or since they
    /// came down from the server): "Ai đang học?" shows before Home. Cleared by `switchProfile`.
    internal(set) var needsProfilePick = false
    /// SK-182: `limit` of the last `list_child_profiles` (never written in the app); `nil` until read.
    internal(set) var profileLimit: Int?
    /// SK-182: the account's profiles are being read from the server (sign-in, reinstall). Starts
    /// `true` when the device has no profile and accounts are on, so the root shows the waiting
    /// screen, not Welcome, until `restoreAccountIfNeeded` has looked at the Keychain.
    private(set) var isRestoring = false
    /// SK-182: "Ai đang học?" was opened from Home (avatar): it has a back button.
    internal(set) var pickerCanClose = false
    /// SK-182: the grown-up flow on screen (gate first), over whatever the root shows.
    var accountFlow: AccountEntry?
    /// SK-183: the slip on Welcome after the account left the device (Account-Gone); cleared by
    /// "Đã hiểu" or by making a profile.
    var welcomeNotice: WelcomeNotice?
    /// SK-183 (B6): the account's hidden profiles, from the last `list_child_profiles`.
    internal(set) var archivedProfiles: [ServerChildProfile] = []
    /// SK-183 (B5): the choice screen's data while a guest is merged into the account (the code
    /// was right); `nil` otherwise, or while it is being read.
    internal(set) var mergeChoice: MergeChoice?
    /// SK-183 (B4, D9): the account went while a lesson was open: handled when it closes.
    @ObservationIgnored var pendingAccountLoss: AccountLoss?
    /// SK-183 (B5): the merge ticket under way (`merge-ticket.json`); `nil` in tests that do not
    /// need it.
    @ObservationIgnored let pendingMerges: PendingMergeStore?
    private(set) var content: ContentState
    /// The voice of the lessons; plays the pack's clips once the pack is open.
    let speech: SpeechPlayer
    /// What the parent picks on Welcome and Profile. Kept here, not in a view's `@State`, so the
    /// choices survive the onboarding views being re-created.
    let onboarding = OnboardingModel()
    var path: [AppRoute] = []
    var homeTab: HomeTab = .journey
    /// The age group whose journey Home shows; `nil`: the profile's own (SK-030). Kept here so the
    /// choice survives going into a topic and back.
    var journeyGroup: Topic.AgeGroup?
    /// Server sync; `nil` in tests that do not need it. Off (no transport) when the build has no
    /// Supabase URL and key.
    let sync: SyncEngine?
    /// Bumped when the lesson history changes (a lesson ends, the server settles stars), so Home
    /// reads its stars and streak again.
    internal(set) var progressVersion = 0
    /// The child id of a profile file that broke (found in the lesson history): the next profile
    /// made on this device keeps it, so its attempts and its server profile stay its own.
    @ObservationIgnored internal(set) var recoveredChildId: UUID?
    /// Sends the queue when the network comes back (B7.7).
    @ObservationIgnored private var network: NetworkWatcher?
    /// SK-185 (B1): counts the child's foreground time per profile and day; its seconds go to
    /// `sync` (`addUsage`). Fed by `trackUsageContext()`, the scene phase and window touches.
    @ObservationIgnored let usage: UsageTracker
    /// SK-185: `report-index.json` of the bundle, read once when the first report opens.
    @ObservationIgnored var reportIndexCache: ReportIndex?
    /// SK-034: topic keys Home has already shown as done, so the seal of a topic done is stamped
    /// in only the first time Home shows it (back from its last lesson); `nil` until Home first
    /// shows the journey (what is done then is taken as seen: no stamps at launch). Kept for the
    /// run of the app only; not observed, Home reads it while drawing.
    @ObservationIgnored private var doneShown: Set<String>?

    @ObservationIgnored let store: ProfileLibraryStore?
    /// Lesson attempts under way and finished (SK-012).
    @ObservationIgnored let attempts: AttemptStore?
    /// Words each child knows on the Từ vựng tab (SK-035), on this device only.
    @ObservationIgnored let words: WordMemoryStore?
    /// The known words read from `words`, by child id: read once per child, written through.
    @ObservationIgnored var knownWordsCache: [UUID: Set<UUID>] = [:]
    /// Bumped when a child's known words change, so the Từ vựng tab reads them again.
    internal(set) var wordsVersion = 0
    /// The lesson history and the attempts under way as last read, for the `progressVersion`
    /// they were read at (tester 10/11 #16: a screen reads them several times per drawing, and
    /// `history.json` grows with every lesson). Both change only with a bump of the version.
    @ObservationIgnored private var historyCache: (version: Int, records: [AttemptRecord])?
    @ObservationIgnored private var inProgressCache: (version: Int, child: UUID, attempts: [AttemptProgress])?
    @ObservationIgnored let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "profile")
    /// SK-124: topics downloaded on demand; a downloader only when the build has a content base
    /// URL and no debug content override.
    let downloads: TopicDownloads
    /// The store of downloaded topics (Application Support); `nil` in tests and with a debug
    /// content override (`-SKContentPack`, `-SKContentFolder`).
    @ObservationIgnored var contentStore: ContentStore?
    /// Debug: a folder of content files read instead of the bundle (`-SKContentFolder`).
    @ObservationIgnored var contentFolder: URL?
    /// Debug: a content pack on the Mac opened instead of the bundle's (`-SKContentPack`, SK-033).
    @ObservationIgnored var contentPack: URL?
    /// Debug (`-SKOpenLesson`): the lesson to open once the content is ready.
    @ObservationIgnored var openLessonAtLaunch: UUID?
    #if DEBUG
    /// SK-091: `-SKBreakClips YES`: every clip reaches the voice player broken (`BrokenClipsLoader`).
    @ObservationIgnored var breaksClipsAtLaunch = false
    #endif
    /// Debug (`-SKOpenTopic`): the topic whose lesson list opens once the content is ready.
    @ObservationIgnored var openTopicAtLaunch: String?
    /// Debug (`-SKOpenCredits`, SK-094): sha256 prefixes of the pictures "Image credits" lists
    /// alone, opened once the content is ready. Empty: the full list, nothing opened.
    @ObservationIgnored var creditsOnlyAtLaunch: [String] = []
    /// Debug (`-SKSeedProgress`): how many first lessons of `openTopicAtLaunch` count as done.
    @ObservationIgnored var seedProgressAtLaunch = 0
    /// Debug: lessons counted as done for this run only (best stars), laid over the history.
    @ObservationIgnored private var seededStars: [UUID: Int] = [:]

    init(
        store: ProfileLibraryStore?, content: ContentState, attempts: AttemptStore? = nil,
        speech: SpeechPlayer = SpeechPlayer(), sync: SyncEngine? = nil, words: WordMemoryStore? = nil,
        downloads: TopicDownloads? = nil, account: AccountService? = nil, pendingMerges: PendingMergeStore? = nil,
        usage: UsageTracker = UsageTracker(), now: Date = Date()
    ) {
        self.usage = usage
        self.pendingMerges = pendingMerges
        self.downloads = downloads ?? TopicDownloads(downloader: nil)
        self.store = store
        self.content = content
        self.attempts = attempts
        self.words = words
        self.speech = speech
        self.sync = sync
        self.account = account
        do {
            // SK-182: `profiles.json`; a build before SK-182 left `child_profile.json`, whose profile
            // becomes the only one and the one in use (same id: history, queue, links stay its own).
            profiles = try store?.load() ?? ProfileLibrary()
        } catch {
            // A file that does not decode (SK-011 tester): keep it as `.corrupt-<time>` instead of
            // writing over it, and remember the child of the lessons played so the new profile
            // keeps that id (its attempts in progress and on the server stay its own).
            let kept = try? store?.quarantineCorruptFile(now: now)
            let children = attempts?.childIds(now: now) ?? []
            recoveredChildId = children.count == 1 ? children.first : nil
            log.error("profile file unreadable, kept as \(kept?.lastPathComponent ?? "-", privacy: .public); child id \(self.recoveredChildId == nil ? "not found" : "found", privacy: .public) in the lessons; showing Welcome: \(String(describing: error), privacy: .public)")
            profiles = ProfileLibrary()
        }
        // SK-183 (decision 32): the account's session was refused and the device kept its files
        // for when the parent signs in again: Welcome, nothing sent until then.
        if signedOutAccounts?.load() != nil {
            profiles = ProfileLibrary()
            sync?.holdNow()
        }
        needsProfilePick = profiles.count >= 2
        isRestoring = profiles.isEmpty && account != nil
        sync?.onSettled = { [weak self] settled in self?.serverSettled(settled) }
        sync?.onAccountLoss = { [weak self] loss in self?.accountLost(loss) }
        // SK-183 (B5): a guest was being merged when the app closed after the code was right:
        // nothing is sent until the merge is done (`resumePendingMerge`).
        if pendingMerges?.load()?.verified == true { sync?.holdNow() }
        self.downloads.onInstalled = { [weak self] entry in await self?.topicInstalled(entry) ?? false }
        if let ready = content.ready { use(ready, now: now) }
        applyVoiceSplit()
        usage.sink = { [weak self] entries in self?.sync?.addUsage(entries) }
        trackUsageContext()
    }

    /// SK-042 (Duy 13/11): "Cả hai" (`bilingual`) says English by itself and on the main listen
    /// buttons; Vietnamese plays on the small VI button next to each. English and Tiếng Việt play
    /// their one voice as before.
    func applyVoiceSplit() {
        speech.firstLanguageOnly = profile?.languageMode == .bilingual ? "en" : nil
    }

    /// Content already in hand (tests): the fixtures' shape, no pack, no audio.
    convenience init(
        store: ProfileLibraryStore?, library: ContentLibrary, syllabus: Syllabus? = nil, attempts: AttemptStore? = nil,
        words: WordMemoryStore? = nil, now: Date = Date()
    ) {
        self.init(
            store: store,
            content: .ready(AppContent(library: library, source: .fixtures, rulesData: nil, pack: nil, syllabus: syllabus)),
            attempts: attempts, words: words, now: now
        )
    }

    /// The lessons on screen; empty while loading or after a failure.
    var library: ContentLibrary { content.ready?.library ?? .empty }

    /// Opens the bundled content (once at launch; again from the error screen's "Thử lại").
    func loadContent(bundle: Bundle = .main) async {
        if content.ready != nil { return }
        content = .loading
        let state: ContentState
        if let contentFolder {
            state = .ready(BundledContent.folder(contentFolder, bundle: bundle))
        } else if let contentPack {
            BundledContent.log.notice("opening the content pack \(contentPack.path, privacy: .public) (launch argument)")
            state = await BundledContent.load(packAt: contentPack, bundle: bundle)
        } else {
            let loaded = await BundledContent.load(bundle: bundle, store: contentStore, busyLessons: busyLessons())
            state = loaded.state
            updates = loaded.updates
        }
        content = state
        if let ready = state.ready { use(ready, now: Date()) }
        refreshFromServer()
    }

    // MARK: Downloads (SK-124)

    /// Topics opened at an older version while the manifest's waits on the server: downloaded
    /// quietly after launch; the switch happens on a later launch (B4.3).
    @ObservationIgnored private var updates: [PackManifest.TopicEntry] = []

    /// Lessons under way of the profile in use: their topics keep their version at launch.
    private func busyLessons(now: Date = Date()) -> Set<UUID> {
        guard let profile, let attempts else { return [] }
        return Set(attempts.allInProgress(childId: profile.id, now: now).map(\.lessonId))
    }

    /// After the content opens: the server's manifest (saved for the next launch, never
    /// blocking), then the quiet updates.
    private func refreshFromServer() {
        guard let downloader = downloads.downloader, let store = contentStore else { return }
        let updates = self.updates
        let base = downloader.baseURL
        Task { [weak self] in
            do {
                let outcome = try await ManifestFetcher.fetch(baseURL: base, store: store)
                BundledContent.log.notice("server manifest: \(String(describing: outcome), privacy: .public)")
            } catch {
                BundledContent.log.notice("server manifest not fetched: \(String(describing: error), privacy: .public)")
            }
            for entry in updates {
                self?.downloads.start(entry, title: entry.slug, quiet: true)
            }
        }
    }

    /// The card of a journey topic (SK-124).
    func cardState(for topic: JourneyTopic) -> TopicCardState {
        guard let entry = content.ready?.remoteEntry(for: topic) else { return .ready }
        return downloads.state(for: entry)
    }

    /// A topic downloaded in this run whose seal has not been stamped yet.
    func isJustReady(_ topic: JourneyTopic) -> Bool {
        guard let id = topic.content?.id else { return false }
        return downloads.justReady.contains(id)
    }

    /// The child tapped a topic's card: opens it when it is on the device, else what its state
    /// says (download, try again, the offline notice); nothing while it downloads.
    func tapTopic(_ key: String) {
        guard let ready = content.ready, let topic = ready.journeyTopic(key: key) else {
            openTopic(key)
            return
        }
        guard let entry = ready.remoteEntry(for: topic) else {
            if let id = topic.content?.id { downloads.markReadyShown(id) }
            openTopic(key)
            return
        }
        let name = profile?.languageMode.name(topic.title) ?? topic.title.en
        downloads.tap(entry, title: name)
    }

    /// A topic just installed in the store: opened into the content (the cards and "Học tiếp"
    /// read it at once). `false` when its pack does not open (logged; the card shows the error).
    private func topicInstalled(_ entry: PackManifest.TopicEntry) async -> Bool {
        guard let ready = content.ready, let pack = ready.pack else { return false }
        if ready.remoteEntry(forID: entry.id) == nil {
            // An update of a topic already open: used from the next launch.
            return true
        }
        let appVersion = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String
        do {
            let grown = try await pack.opening(entry, appVersion: appVersion)
            guard let current = content.ready else { return false }
            content = .ready(current.replacingPack(grown))
            return true
        } catch {
            BundledContent.log.error("downloaded topic not opened: \(error.description, privacy: .public)")
            return false
        }
    }

    private func use(_ ready: AppContent, now: Date) {
        // SK-059: the app-line clips (`ui-voice/`) first, then the pack's.
        speech.loader = UIVoiceClips(catalog: UIVoiceCatalog.main, next: ready.clips)
        #if DEBUG
        if breaksClipsAtLaunch, let loader = speech.loader { speech.loader = BrokenClipsLoader(next: loader) }
        #endif
        onboarding.worldsWithLessons = Set(Topic.AgeGroup.known.filter { group in
            ready.journey(for: group).contains { $0.firstPlayable != nil }
        }.map(\.rawValue))
        reopenCutOffLesson(now: now)
        if profile != nil, let id = openLessonAtLaunch, let found = library.lesson(id: id) {
            path = [.lesson(topicID: found.topic.id, lessonID: found.lesson.id)]
        } else if profile != nil, let wanted = openTopicAtLaunch {
            openSeededTopic(wanted, ready: ready)
        } else if profile != nil, !creditsOnlyAtLaunch.isEmpty {
            path = [.imageCredits]
        }
    }

    /// Debug (`-SKOpenTopic`, `-SKSeedProgress`, SK-089): the topic's lesson list, its first
    /// `seedProgressAtLaunch` written lessons done (in memory only).
    private func openSeededTopic(_ wanted: String, ready: AppContent) {
        let topic = Topic.AgeGroup.known.lazy
            .flatMap { ready.journey(for: $0) }
            .first { $0.key == wanted || $0.content?.topic.slug == wanted }
        guard let topic else {
            BundledContent.log.error("-SKOpenTopic \(wanted, privacy: .public): no such topic")
            return
        }
        let seeded = topic.lessons.compactMap(\.lesson).prefix(seedProgressAtLaunch)
        seededStars = Dictionary(seeded.map { ($0.id, 2) }, uniquingKeysWith: { first, _ in first })
        historyCache = nil
        progressVersion += 1
        path = [.topic(topic.key)]
    }

    /// B7.6, B4.4: a lesson the app closed in the middle of opens again where it stopped. A lesson
    /// the child left with the close button waits on its topic until the child comes back.
    private func reopenCutOffLesson(now: Date) {
        guard let profile, let attempts else { return }
        let cutOff = attempts.allInProgress(childId: profile.id, now: now).first { !$0.isPaused }
        guard let progress = cutOff, let found = library.lesson(id: progress.lessonId) else { return }
        path = [.lesson(topicID: found.topic.id, lessonID: found.lesson.id)]
    }

    /// The app as launched: profile file in Application Support, content from the bundle.
    static func live(options: LaunchOptions) -> AppModel {
        let store: ProfileLibraryStore?
        do {
            store = try ProfileLibraryStore.applicationSupport()
        } catch {
            Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "profile")
                .error("no Application Support directory: \(String(describing: error), privacy: .public)")
            store = nil
        }
        let attempts = try? AttemptStore.applicationSupport()
        let words = try? WordMemoryStore.applicationSupport()
        if options.resetsProfile {
            // As after a fresh install: no profile, no lesson attempts, no known words.
            try? store?.delete() // profiles.json and a left child_profile.json
            if let attempts { try? FileManager.default.removeItem(at: attempts.directory) }
            if let words { try? FileManager.default.removeItem(at: words.directory) }
        }
        let syncStore = try? SyncStore.applicationSupport()
        if options.resetsProfile, let syncStore {
            // A fresh install has no queue either; the guest session stays in the Keychain, as it
            // does when the app is deleted and installed again.
            try? FileManager.default.removeItem(at: syncStore.directory)
        }
        #if DEBUG
        // SK-113: agent and UI-test runs make no sound. SK-091: `-SKHangAudio YES` makes every clip
        // start hang 10 s (silent too), to check that the lesson goes on without its voice.
        let speech: SpeechPlayer
        if options.hangsAudio {
            speech = SpeechPlayer(backend: HangingClipBackend())
        } else if options.mutesAudio {
            speech = SpeechPlayer(backend: MutedClipBackend())
        } else {
            speech = SpeechPlayer()
        }
        #else
        let speech = SpeechPlayer()
        #endif
        #if DEBUG
        if options.assumesVoiceOver { speech.isVoiceOverRunning = { true } }
        #endif
        // SK-124: the store of downloaded topics and the downloader (none with a debug content
        // override: that content is all there already).
        let overridesContent = options.contentFolder != nil || options.contentPack != nil
        let contentStore = overridesContent ? nil : try? ContentStore.applicationSupport()
        if options.resetsDownloads || options.resetsProfile { try? contentStore?.removeAll() }
        let downloader: TopicDownloader? = {
            guard let contentStore, let base = Self.contentBaseURL(options: options) else { return nil }
            return TopicDownloader(baseURL: base, store: contentStore, bundleRoot: Bundle.main.url(forResource: BundledContent.packFolderName, withExtension: nil))
        }()
        var transport = Self.transport(options: options)
        #if DEBUG
        if options.fakeAccount, let base = try? FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true) {
            // SK-182 UI tests: the fake server instead of Supabase (sync and account alike).
            transport = FakeAccountServer(
                directory: base, reset: options.resetsProfile, goneAtLaunch: options.fakeAccountGone,
                refusedAtLaunch: options.fakeAccountRefused, failures: options.fakeAccountFail,
                reportGate: options.fakeReportGate
            )
        }
        #endif
        let pendingMerges = try? PendingMergeStore.applicationSupport()
        if options.resetsProfile {
            pendingMerges?.delete()
            if let directory = pendingMerges?.directory { SignedOutAccountStore(directory: directory).delete() }
        }
        // SK-182: the account uses the same transport (same Keychain session) as the sync.
        let account = AppFeatures.parentAccountsEnabled
            ? (transport as? any AccountTransport).map { AccountService(transport: $0) }
            : nil
        let model = AppModel(
            store: store, content: .loading, attempts: attempts, speech: speech,
            sync: syncStore.map { SyncEngine(transport: transport, store: $0) },
            words: words, downloads: TopicDownloads(downloader: downloader), account: account,
            pendingMerges: pendingMerges
        )
        model.contentStore = contentStore
        model.contentFolder = options.contentFolder.map { URL(filePath: $0, directoryHint: .isDirectory) }
        model.contentPack = options.contentPack.map { URL(filePath: $0, directoryHint: .isDirectory) }
        model.openLessonAtLaunch = options.openLesson
        #if DEBUG
        model.breaksClipsAtLaunch = options.breaksClips
        #endif
        model.openTopicAtLaunch = options.openTopic
        model.creditsOnlyAtLaunch = options.openCredits
        model.seedProgressAtLaunch = options.seedProgress
        #if DEBUG
        if let mode = options.testProfile { model.makeTestProfileIfNone(languageMode: mode) }
        #endif
        if model.sync?.phase != .off {
            model.network = NetworkWatcher { [weak model] in
                Task { await model?.syncNow() }
            }
        }
        return model
    }

    /// Where topics are downloaded from (SK-124): Info.plist's `SKContentBaseURL` (from
    /// `SK_CONTENT_BASE_URL` of the xcconfig), or in Debug `-SKContentBaseURL` / env
    /// `SK_CONTENT_BASE_URL` (`none`: off). `nil`: empty, not a URL, or `http` outside Debug.
    static func contentBaseURL(options: LaunchOptions, bundle: Bundle = .main) -> URL? {
        let log = Logger(subsystem: bundle.bundleIdentifier ?? "ScienceKids", category: "download")
        var text = (bundle.object(forInfoDictionaryKey: "SKContentBaseURL") as? String ?? "")
        #if DEBUG
        if let override = options.contentBaseURL { text = override == "none" ? "" : override }
        #endif
        text = text.trimmingCharacters(in: .whitespaces)
        while text.hasSuffix("/") { text.removeLast() }
        guard !text.isEmpty else {
            log.notice("downloads off: no SK_CONTENT_BASE_URL in this build")
            return nil
        }
        guard let url = URL(string: text), let scheme = url.scheme?.lowercased(), url.host != nil, url.query == nil else {
            log.error("downloads off: SK_CONTENT_BASE_URL is not a URL")
            return nil
        }
        #if DEBUG
        let allowed = scheme == "https" || scheme == "http"
        #else
        let allowed = scheme == "https"
        #endif
        guard allowed else {
            log.error("downloads off: SK_CONTENT_BASE_URL must be https")
            return nil
        }
        return url
    }

    /// Supabase from Info.plist (`SKSupabaseURL`, `SKSupabasePublishableKey`, filled from the
    /// gitignored `Config/Local.xcconfig`); `nil` (sync off) without them, in hosted unit tests and
    /// with `-SKSyncOff YES`.
    static func transport(options: LaunchOptions, bundle: Bundle = .main) -> (any SyncTransport)? {
        let log = Logger(subsystem: bundle.bundleIdentifier ?? "ScienceKids", category: "sync")
        guard !options.syncOff else {
            log.notice("sync off (launch argument or unit test host)")
            return nil
        }
        guard let config = SyncConfig(info: bundle.infoDictionary ?? [:]) else {
            log.warning("sync off: no Supabase URL and publishable key in this build (Config/Local.xcconfig)")
            return nil
        }
        #if DEBUG
        if options.syncUnreachable, let nowhere = URL(string: "https://sync-unreachable.invalid") {
            log.notice("sync server unreachable on purpose (launch argument)")
            return SupabaseTransport(config: SyncConfig(url: nowhere, publishableKey: config.publishableKey))
        }
        #endif
        return SupabaseTransport(config: config)
    }

    /// Saves the first profile of the device (onboarding, offline is fine), then shows Home. Throws
    /// when the file cannot be written (the profile screen stays and says so), and when the device
    /// already has a profile: a second one goes through `addProfile` (server first, SK-182 B7).
    func createProfile(_ newProfile: ChildProfile) throws {
        guard let store else { throw CocoaError(.fileWriteUnknown) }
        guard profiles.isEmpty else { throw AddProfileError.needsServer }
        // SK-183 (decision 32): "Bắt đầu lại" after the account's session was refused: the kept
        // files of that account go now (its waiting lessons too), the sync state below.
        // The mark goes last (decision 35): the app closed before the sync state is reset → the
        // mark is still there at the next launch, the device on Welcome again, nothing sent.
        let startsAgain = signedOutAccounts?.load() != nil
        if startsAgain {
            removeAccountFiles(keepingMark: true)
            log.notice("starting again: the files kept for the signed-out account left the device")
        }
        var made = newProfile
        if let recovered = recoveredChildId {
            made = ChildProfile(
                id: recovered, displayName: newProfile.displayName, avatar: newProfile.avatar, grade: newProfile.grade,
                ageGroup: newProfile.ageGroup, languageMode: newProfile.languageMode, voiceMode: newProfile.voiceMode,
                timezone: newProfile.timezone, createdAt: newProfile.createdAt
            )
            log.notice("new profile keeps the child id found in the lessons")
        }
        var next = profiles
        next.add(made, makeActive: true)
        try store.save(next)
        recoveredChildId = nil
        welcomeNotice = nil
        resetScreens()
        profiles = next
        applyVoiceSplit()
        Task {
            if startsAgain {
                // A session of that account still on the device (its sign-in never finished)
                // ends here: starting again is a new device.
                if account?.isParent == true { await account?.accountWasRemoved() }
                await sync?.resetForSignOut()
                signedOutAccounts?.delete()
            }
            await syncNow()
        }
    }

    /// Back to the top of Home, nothing of the previous child on screen.
    func resetScreens() {
        path = []
        homeTab = .journey
        journeyGroup = nil
        doneShown = nil
        inProgressCache = nil
        historyCache = nil
    }

    #if DEBUG
    /// Debug (`-SKTestProfile`, SK-047 tester 16/11): a UI test on a fresh install has no profile,
    /// so the app would open on Welcome. Saves the test profile (Lớp 3, Discoverer, `languageMode`)
    /// when there is none; a saved profile is left as it is. Release builds never call this.
    @discardableResult
    func makeTestProfileIfNone(languageMode: LanguageMode, now: Date = Date()) -> Bool {
        guard profile == nil else { return false }
        do {
            let made = try ChildProfile.create(
                displayName: "Test", avatar: "meo", grade: 3, languageMode: languageMode,
                voiceMode: .suggested(for: languageMode, ageGroup: .discoverer), now: now
            )
            try createProfile(made)
            log.notice("test profile saved (launch argument)")
            return true
        } catch {
            log.error("test profile not saved: \(String(describing: error), privacy: .public)")
            return false
        }
    }
    #endif

    // MARK: Profiles and account (SK-182)

    /// The child picked a profile on "Ai đang học?" (no parent gate, decision 9): Home and every
    /// tab show that child from now on; its lessons are recorded under its id.
    @discardableResult
    func switchProfile(to id: UUID) -> Bool {
        guard let store else { return false }
        var next = profiles
        guard next.setActive(id) else { return false }
        if next != profiles {
            do {
                try store.save(next)
            } catch {
                log.error("profile in use not saved: \(String(describing: error), privacy: .public)")
                return false
            }
        }
        let changed = profiles.activeId != id
        profiles = next
        needsProfilePick = false
        pickerCanClose = false
        if changed {
            resetScreens()
            speech.stop()
            applyVoiceSplit()
            if let profile { sync?.select(ProfilePayload(profile)) }
            progressVersion += 1
            Task { await syncNow() }
        }
        return true
    }

    /// Home's avatar (SK-182): "Ai đang học?" over Home, with a way back.
    func showProfilePicker() {
        guard canPickProfile else { return }
        needsProfilePick = true
        pickerCanClose = true
    }

    /// Home's avatar is a button (SK-182): accounts on, or more than one profile.
    var canPickProfile: Bool { account != nil || profiles.count >= 2 }

    /// Back from "Ai đang học?" to Home without changing the profile (only when opened from Home).
    func closeProfilePicker() {
        guard pickerCanClose else { return }
        needsProfilePick = false
        pickerCanClose = false
    }

    /// Day streak of any profile on the device ("Ai đang học?" cards): its own history, settled by
    /// its own kept `get_home` like Home's chip.
    func streakDays(for profile: ChildProfile, now: Date = Date()) -> Int {
        HomeProgress.compute(
            history: history(now: now), childId: profile.id, timeZone: profile.timezone,
            rules: streakRules(for: profile), server: sync?.cachedHome(childId: profile.id),
            queued: sync?.queuedCount(childId: profile.id) ?? 0, now: now
        ).streakDays
    }

    /// Finished lessons of a profile on this device (the guest card on sign-up, A3).
    func finishedLessons(of profile: ChildProfile) -> Int {
        attempts?.history().filter { $0.childId == profile.id }.count ?? 0
    }

    /// Whether "Thêm hồ sơ" shows: a guest always (it leads to sign-up), a parent while the device
    /// has fewer profiles than the server's `limit` (A11: nothing written in the app). Before the
    /// limit is read, a parent gets the tile and the server decides.
    var canOfferAnotherProfile: Bool {
        guard let account else { return false }
        if account.isParent { return profiles.count < (profileLimit ?? Int.max) }
        return true
    }

    /// A second (or later) profile, made on the server first (B7, decision 7): saved on the device
    /// only once `create_child_profile` took it, then it is the profile in use. A guest gets
    /// `needsAccount` without a call (A2); offline, a full account or a refusal save nothing (A12).
    func addProfile(_ newProfile: ChildProfile) async throws(AddProfileError) {
        guard let account, let sync, let store else { throw .unavailable }
        guard account.isParent else { throw .needsAccount }
        switch await sync.createProfileNow(ProfilePayload(newProfile)) {
        case .created:
            break
        case .limitReached:
            profileLimit = profiles.count
            throw .limitReached
        case .offline:
            throw .offline
        case .notConfigured:
            throw .unavailable
        case .refused(let code):
            log.error("create_child_profile refused the new profile: \(code, privacy: .public)")
            throw .refused(code)
        case .accountGone:
            // SK-183 (B4): `accountLoss` is set; `accountLost` clears the device.
            throw .refused("account_not_found")
        }
        var next = profiles
        next.add(newProfile, makeActive: true)
        do {
            try store.save(next)
        } catch {
            // On the server, not on the device: the next sign-in or relaunch brings it down.
            log.error("new profile made on the server but not saved: \(String(describing: error), privacy: .public)")
            throw .saveFailed
        }
        resetScreens()
        profiles = next
        needsProfilePick = false
        pickerCanClose = false
        applyVoiceSplit()
        speech.stop()
        sync.select(ProfilePayload(newProfile))
        progressVersion += 1
        Task { await syncNow() }
    }

    /// Launch (A9): no profile on the device but the Keychain keeps a parent's session (the app
    /// was deleted and installed again): the account's profiles come back from the server instead
    /// of onboarding making a new one. Nothing happens for a guest or without a session.
    func restoreAccountIfNeeded() async {
        guard profiles.isEmpty, let account else {
            isRestoring = false
            // SK-183: the account's status from the stored session (no network), so the screens
            // know a parent from a guest from the first frame (limit, Quản lý, merge, delete).
            await account?.refresh()
            return
        }
        isRestoring = true
        defer { isRestoring = false }
        await account.refresh()
        guard account.isParent else { return }
        do {
            // SK-183 (decision 35): a kept signed-out account with this session's user comes back
            // here too (a sign-in whose last step failed, then a relaunch).
            if try await reclaimSignedOutAccount() != nil { return }
            try await restoreAccountProfiles()
        } catch {
            log.error("account profiles not restored at launch: \(error.description, privacy: .public)")
        }
    }

    /// After a sign-in (A7) or at launch (A9): `list_child_profiles`, each profile linked and its
    /// `get_home` kept, then saved on the device. A profile already on the device keeps its device
    /// fields (Cài đặt changes only stay on the device, SK-042); one only on the device stays.
    /// Two profiles or more → "Ai đang học?" first. Returns how many profiles the device has.
    @discardableResult
    func restoreAccountProfiles() async throws(AccountError) -> Int {
        guard let account, let sync, let store else { throw .notConfigured }
        guard let userId = account.userId else { throw .noSession }
        let list: ProfileList
        do throws(AccountError) {
            list = try await account.listProfiles()
        } catch {
            if error.meansAccountGone { await handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded) }
            throw error
        }
        archivedProfiles = list.archived
        // SK-183 (H7): a profile hidden or deleted on another device leaves this one (its waiting
        // attempts are sent first: a hidden profile still takes them). One only on this device
        // (never on the server) stays.
        await dropProfilesGoneFromServer(list)
        sync.adopt(list.profiles.map(\.serverProfile), userId: userId)
        for server in list.profiles { await sync.fetchHome(childId: server.id) }
        var merged = ProfileLibrary()
        for server in list.profiles {
            merged.add(profiles.profile(id: server.id) ?? server.childProfile, makeActive: false)
        }
        for local in profiles.profiles where merged.profile(id: local.id) == nil {
            merged.add(local, makeActive: false)
        }
        if let active = profiles.activeId { merged.setActive(active) }
        do {
            try store.save(merged)
        } catch {
            log.error("restored profiles not saved: \(String(describing: error), privacy: .public)")
            throw .server("save")
        }
        profileLimit = list.limit
        let changed = merged.activeId != profiles.activeId
        profiles = merged
        needsProfilePick = merged.count >= 2
        pickerCanClose = false
        if changed { resetScreens() }
        applyVoiceSplit()
        if let profile { sync.select(ProfilePayload(profile)) }
        progressVersion += 1
        return merged.count
    }

    /// Reads the server's `limit` and the account's profiles count for the account section (A11).
    func refreshProfileLimit() async {
        guard let account, account.isParent else { return }
        if let list = try? await account.listProfiles() { profileLimit = list.limit }
    }

    /// The sign-in code was right (`account.confirm` with `.signIn`): this device's data of the
    /// guest (or of the last account) gives way to the account's (decision 6, asked before the
    /// code), then the account's profiles come down (A7).
    @discardableResult
    func finishSignIn() async throws(AccountError) -> Int {
        guard let account, account.isParent else { throw .noSession }
        // SK-183 (decision 32): the same account whose session was refused on this device: its
        // profiles and lessons kept here come back, and what waits is sent.
        if let count = try await reclaimSignedOutAccount() { return count }
        await sync?.resetForSignOut()
        removeAccountData()
        return try await restoreAccountProfiles()
    }

    /// Sign-out (B9, decision 8): first everything waiting is sent. Attempts still waiting
    /// (offline) → `.pending(n)` and nothing changes unless `force` (A14). Then the session ends on
    /// this device only (`scope: .local`), every file of the account goes (profiles, lesson history,
    /// queue, kept Home, known words) and the app is a new device on Welcome (A13, A15). Downloaded
    /// content stays.
    func signOut(force: Bool = false) async -> SignOutOutcome {
        guard let account else { return .failed(.notConfigured) }
        if let sync {
            await syncNow()
            let waiting = await sync.sendEverything()
            if waiting > 0, !force { return .pending(waiting) }
        }
        do {
            try await account.signOut()
        } catch {
            log.error("sign-out failed: \(error.description, privacy: .public)")
            return .failed(error)
        }
        await sync?.resetForSignOut()
        removeAccountData()
        log.notice("signed out; the account's data left the device")
        return .signedOut
    }

    /// Every file of the account on this device, and what the model holds of it. Content stays.
    func removeAccountData() {
        removeAccountFiles()
        clearAccountFromScreen()
    }

    /// The account's files on this device (profiles, lesson history, known words, merge ticket,
    /// the mark of a signed-out account). The sync state is `SyncEngine.resetForSignOut`'s.
    func removeAccountFiles(keepingMark: Bool = false) {
        try? store?.delete()
        if let attempts { try? FileManager.default.removeItem(at: attempts.directory) }
        if let words { try? FileManager.default.removeItem(at: words.directory) }
        pendingMerges?.delete()
        if !keepingMark { signedOutAccounts?.delete() }
    }

    /// What the model holds of the account (the files stay): Welcome next.
    func clearAccountFromScreen() {
        // SK-185: seconds held for the account's children are not handed to the next one.
        usage.reset()
        speech.stop()
        knownWordsCache = [:]
        wordsVersion += 1
        recoveredChildId = nil
        seededStars = [:]
        profileLimit = nil
        archivedProfiles = []
        mergeChoice = nil
        needsProfilePick = false
        pickerCanClose = false
        resetScreens()
        profiles = ProfileLibrary()
        onboarding.reset()
        applyVoiceSplit()
        progressVersion += 1
    }

    // MARK: Sync (SK-022)

    /// Sends what waits and reads Home: the profile once, the finished attempts the server has not
    /// confirmed (from the lesson history, so none is lost to a crash), then `get_home`.
    func syncNow(force: Bool = true) async {
        guard let sync, let profile else { return }
        let history = attempts?.history().filter { $0.childId == profile.id } ?? []
        await sync.sync(profile: ProfilePayload(profile), history: history.map(AttemptPayload.init), force: force)
        progressVersion += 1
    }

    /// A lesson just ended (its record is in the history): send it now.
    func lessonFinished(_ record: AttemptRecord) {
        progressVersion += 1
        guard let sync else { return }
        Task { await sync.attemptFinished(AttemptPayload(record)) }
    }

    /// The server stored attempts and settled their stars: write them into the history quietly
    /// (B7.7); the reward already shown is not taken back.
    private func serverSettled(_ settled: [SettledAttempt]) {
        var stars: [UUID: Int] = [:]
        for item in settled { stars[item.attemptId] = item.stars }
        do {
            try attempts?.updateStars(stars)
        } catch {
            log.error("settled stars not written: \(String(describing: error), privacy: .public)")
        }
        progressVersion += 1
    }

    /// A lesson route closed (finished or left half way): Home and Topic read the progress again
    /// (an attempt under way is saved without a change of `progressVersion`).
    func lessonClosed() {
        progressVersion += 1
        // SK-183 (D9): the account went during the lesson; the child finished first.
        if let loss = pendingAccountLoss {
            pendingAccountLoss = nil
            Task { await handleAccountLoss(loss) }
        }
    }

    /// What the child has done on the lessons (`LessonProgressSnapshot.of`): best stars, lessons
    /// under way. Read again when `progressVersion` changes.
    func lessonProgress(for profile: ChildProfile, now: Date = Date()) -> LessonProgressSnapshot {
        var snapshot = LessonProgressSnapshot.of(
            childId: profile.id,
            history: history(now: now),
            inProgress: inProgress(for: profile, now: now),
            server: sync?.home?.lessons
        )
        for (id, stars) in seededStars where snapshot.stars(of: id) < stars {
            snapshot.bestStars[id] = stars
        }
        return snapshot
    }

    /// Finished attempts on the device, read once per `progressVersion`.
    private func history(now: Date) -> [AttemptRecord] {
        let version = progressVersion
        if let cache = historyCache, cache.version == version { return cache.records }
        let records = attempts?.history(now: now) ?? []
        historyCache = (version, records)
        return records
    }

    /// The child's attempts under way, read once per `progressVersion` (an attempt is saved under
    /// way without a bump, but Home and Topic only show while no lesson is open, and closing the
    /// lesson bumps it).
    private func inProgress(for profile: ChildProfile, now: Date) -> [AttemptProgress] {
        let version = progressVersion
        if let cache = inProgressCache, cache.version == version, cache.child == profile.id { return cache.attempts }
        let found = attempts?.allInProgress(childId: profile.id, now: now) ?? []
        inProgressCache = (version, profile.id, found)
        return found
    }

    /// The journey of `group` with the child's progress: Home's stops, "Học tiếp", the count of
    /// topics started.
    func journeyProgress(for group: Topic.AgeGroup, profile: ChildProfile) -> JourneyProgress {
        JourneyProgress(topics: journey(for: group), progress: lessonProgress(for: profile))
    }

    /// Topics done on `progress` that Home has not shown as done yet: their seal is stamped in
    /// (SK-034 spec 9). The first call takes every topic done as seen and returns none. Stable
    /// until `markDoneShown`, so a redraw keeps the same answer.
    func freshlyDoneTopics(in progress: JourneyProgress) -> Set<String> {
        let done = Self.doneKeys(progress)
        guard let shown = doneShown else {
            doneShown = done
            return []
        }
        return done.subtracting(shown)
    }

    /// Home leaves the journey (a topic opens, another tab or group shows): what was done there
    /// has been shown, its seals stand still from now on.
    func markDoneShown(_ progress: JourneyProgress) {
        doneShown = (doneShown ?? []).union(Self.doneKeys(progress))
    }

    private static func doneKeys(_ progress: JourneyProgress) -> Set<String> {
        Set(progress.stops.filter { $0.state == .done }.map(\.topic.key))
    }

    /// Stars and day streak for Home (`HomeProgress`).
    func homeProgress(for profile: ChildProfile, now: Date = Date()) -> HomeProgress {
        HomeProgress.compute(
            history: history(now: now), childId: profile.id, timeZone: profile.timezone,
            rules: streakRules(for: profile), server: sync?.home, queued: sync?.queuedCount ?? 0, now: now
        )
    }

    /// The streak rules of the child's own world (SK-030: no longer the Discoverer trial world).
    func streakRules(for profile: ChildProfile) -> StreakRules {
        content.ready?.rules(for: ownGroup(of: profile))?.streak ?? StreakRules(restDaysPerWeek: 0)
    }

    // MARK: Cards, Words, Badges (SK-035)

    /// The child's own age group (the profile's, not the one shown on Home).
    func ownGroup(of profile: ChildProfile) -> Topic.AgeGroup {
        Topic.AgeGroup(rawValue: profile.ageGroup.rawValue)
    }

    /// The journeys of the age groups other than the child's, in their order.
    private func otherJourneys(_ own: Topic.AgeGroup) -> [JourneyTopic] {
        Topic.AgeGroup.known.filter { $0 != own }.flatMap(journey(for:))
    }

    /// Bộ thẻ: the cards of the written lessons, won when the lesson is done.
    func cardCollection(for profile: ChildProfile) -> CardCollection {
        let own = ownGroup(of: profile)
        return CardCollection(own: journey(for: own), others: otherJourneys(own), progress: lessonProgress(for: profile))
    }

    /// Từ vựng: one deck per lesson done.
    func wordDecks(for profile: ChildProfile) -> [WordDeck] {
        let own = ownGroup(of: profile)
        return WordDecks.of(own: journey(for: own), others: otherJourneys(own), progress: lessonProgress(for: profile))
    }

    /// The deck of one lesson, done or not (the `.words` route).
    func wordDeck(lessonID: UUID) -> WordDeck? {
        for group in Topic.AgeGroup.known {
            for topic in journey(for: group) {
                if let item = topic.lessons.first(where: { $0.lesson?.id == lessonID }), let lesson = item.lesson {
                    return WordDeck(topic: topic, lessonNumber: item.number, lesson: lesson)
                }
            }
        }
        return nil
    }

    /// Huy hiệu: one badge per strand of the child's own age group.
    func strandBadges(for profile: ChildProfile) -> [StrandBadge] {
        StrandBadge.of(journeyProgress(for: ownGroup(of: profile), profile: profile))
    }

    /// Huy hiệu: this week's days for the streak card, the same source as Home's chip.
    func streakWeek(for profile: ChildProfile, now: Date = Date()) -> StreakWeek {
        StreakWeek.compute(
            history: history(now: now), childId: profile.id, timeZone: profile.timezone,
            rules: streakRules(for: profile), server: sync?.home, queued: sync?.queuedCount ?? 0, now: now
        )
    }

    /// The first written lesson not done of the child's own group: where the empty Thẻ, Từ vựng
    /// and Huy hiệu tabs send the child ("Học bài đầu tiên"). `nil` when nothing is written.
    func firstLesson(for profile: ChildProfile) -> (topicID: UUID, lessonID: UUID)? {
        guard let next = journeyProgress(for: ownGroup(of: profile), profile: profile).next,
              let topicID = next.topic.content?.id, let lessonID = next.lesson.lesson?.id else { return nil }
        return (topicID, lessonID)
    }

    /// Ids of the words the child knows (`VocabTerm.id`).
    func knownWords(for profile: ChildProfile) -> Set<UUID> {
        _ = wordsVersion
        if let cached = knownWordsCache[profile.id] { return cached }
        let known = words?.known(childId: profile.id) ?? []
        knownWordsCache[profile.id] = known
        return known
    }

    /// "Đã nhớ" or "Ôn lại" on a word: saved at once, so the count survives the app closing.
    /// The screen changes only once the file is written (tester 10/11 #4); when it cannot be
    /// written the known words stay as they were and `false` comes back, for a gentle note.
    @discardableResult
    func mark(_ mark: WordReview.Mark, word: VocabTerm, for profile: ChildProfile) -> Bool {
        let next = WordReview.applying(mark, to: word, known: knownWords(for: profile))
        do {
            try words?.save(next, childId: profile.id)
        } catch {
            log.error("known words not saved: \(String(describing: error), privacy: .public)")
            return false
        }
        knownWordsCache[profile.id] = next
        wordsVersion += 1
        return true
    }

    func openWordDeck(_ lessonID: UUID) {
        path.append(.words(lessonID: lessonID))
    }

    #if DEBUG
    /// `-SKResendLastAttempt <n>`: sends the last finished attempt `n` more times (SK-022 T2: the
    /// server must keep one row).
    func resendLastAttempt(times: Int) async {
        guard let sync, let profile,
              let last = attempts?.history().last(where: { $0.childId == profile.id }) else { return }
        for _ in 0..<times { await sync.resend(AttemptPayload(last)) }
    }
    #endif

    // MARK: Content shown

    /// The age group Home shows: the one picked on Home, else the profile's own.
    func shownGroup(for profile: ChildProfile) -> Topic.AgeGroup {
        journeyGroup ?? Topic.AgeGroup(rawValue: profile.ageGroup.rawValue)
    }

    /// Every topic of the group's syllabus, by number, with the content laid over it (SK-030).
    func journey(for group: Topic.AgeGroup) -> [JourneyTopic] {
        content.ready?.journey(for: group) ?? []
    }

    /// A journey topic of any group, by key (the Topic route).
    func journeyTopic(key: String) -> JourneyTopic? {
        content.ready?.journeyTopic(key: key)
    }

    // MARK: Navigation

    func openTopic(_ key: String) {
        path.append(.topic(key))
    }

    func openLesson(topicID: UUID, lessonID: UUID) {
        path.append(.lesson(topicID: topicID, lessonID: lessonID))
    }

    func goBack() {
        if !path.isEmpty { path.removeLast() }
    }

    func openSettings() {
        path.append(.settings)
    }

    /// SK-042: the language picked on Cài đặt for the profile in use, and the voice that goes with
    /// it (`VoiceMode.matching`), saved at once. `false` when the file cannot be written (the
    /// profile stays as it was). The server keeps the values it got when the profile was made:
    /// there is no RPC to change them yet (proposal for dev in SK-042).
    @discardableResult
    func setLanguage(_ mode: LanguageMode) -> Bool {
        guard var updated = profile, let store else { return false }
        updated.languageMode = mode
        updated.voiceMode = .matching(mode)
        guard updated != profile else { return true }
        var next = profiles
        next.update(updated)
        do {
            try store.save(next)
        } catch {
            log.error("language not saved: \(String(describing: error), privacy: .public)")
            return false
        }
        profiles = next
        applyVoiceSplit()
        speech.stop()
        return true
    }

    func openImageCredits() {
        path.append(.imageCredits)
    }

    /// Pictures of the content to credit (SK-033); empty without a pack or without pictures, and
    /// then Home shows no "Image credits" link.
    var imageCredits: [PackManifest.AssetEntry] {
        Self.credits(content.ready?.imageCredits ?? [], only: creditsOnlyAtLaunch)
    }

    /// Debug (`-SKOpenCredits`, SK-094): the entries whose sha256 starts with one of `prefixes`,
    /// with every other file of the same picture (same credit but `changes`), so the card reads
    /// as in the full list. No prefixes: every entry.
    nonisolated static func credits(_ entries: [PackManifest.AssetEntry], only prefixes: [String]) -> [PackManifest.AssetEntry] {
        guard !prefixes.isEmpty else { return entries }
        let picked = entries.filter { entry in prefixes.contains { entry.sha256.lowercased().hasPrefix($0) } }
        let pictures = Set(picked.compactMap { $0.credit.map(CreditPicture.init) })
        return entries.filter { entry in
            picked.contains(entry) || entry.credit.map { pictures.contains(CreditPicture($0)) } == true
        }
    }

    /// A credit without its `changes`: the files of one picture share it.
    private struct CreditPicture: Hashable {
        let title, author, license, licenseURL, source, sourceURL: String?
        let parts: [PackManifest.ImageCredit.Part]

        init(_ credit: PackManifest.ImageCredit) {
            title = credit.title
            author = credit.author
            license = credit.license
            licenseURL = credit.licenseURL
            source = credit.source
            sourceURL = credit.sourceURL
            parts = credit.parts
        }
    }

    /// Back to Home on `tab` (topic words → Từ vựng, streak chip → Huy hiệu).
    func showTab(_ tab: HomeTab) {
        path = []
        homeTab = tab
    }
}

/// Why a profile could not be added (SK-182 B7, B8; each has its own line on screen).
enum AddProfileError: Error, Hashable {
    /// The device already has a profile: the next one goes through `addProfile`.
    case needsServer
    /// A guest: sign up first (A2).
    case needsAccount
    /// No network: nothing was made (A12).
    case offline
    /// The account has all its profiles (`profile_limit`, A12).
    case limitReached
    /// The server said no for another reason.
    case refused(String)
    /// Made on the server but the device file could not be written.
    case saveFailed
    /// Accounts are off (flag, no server in the build).
    case unavailable
}

/// What the sign-out did (B9).
enum SignOutOutcome: Hashable {
    case signedOut
    /// Attempts still wait for the server: nothing was removed; ask to wait or sign out anyway.
    case pending(Int)
    case failed(AccountError)
}

