import ContentKit
import Foundation
import Network
import Observation
import os
import SwiftUI

/// What a topic's card shows and does (SK-124, designer spec in the ticket). `ready` is the card
/// of SK-034 as it was; the other cases are a topic not on the device.
enum TopicCardState: Equatable, Sendable {
    case ready
    /// Not downloaded; the size for parents (`download_bytes`).
    case notDownloaded(bytes: Int64)
    /// Not on the device and this build downloads nothing (no `SK_CONTENT_BASE_URL`).
    case unavailable
    /// Not downloaded and the device has no network.
    case offline
    /// Started, no file checked yet.
    case preparing
    /// 0…99 % of the topic's bytes on the device and checked.
    case downloading(percent: Int)
    /// The last try stopped (network, a file that did not match, the server); tap: try again.
    case failed

    /// Pieces of the 10-piece ring that are done (one per 10 %).
    var ringPieces: Int {
        if case .downloading(let percent) = self { return min(max(percent / 10, 0), 10) }
        return 0
    }

    var isBusy: Bool {
        switch self {
        case .preparing, .downloading: true
        default: false
        }
    }

    /// The download is "big" for the parent's Wi-Fi hint (pm 06/12: a constant of the app).
    var isLarge: Bool {
        if case .notDownloaded(let bytes) = self { return bytes > TopicDownloads.largeTopicBytes }
        return false
    }
}

/// A notice over Home (designer spec "Hộp báo"): no network, or not enough space.
enum DownloadNotice: Equatable, Identifiable, Sendable {
    case offline
    /// MB the download needs free, rounded up.
    case storage(neededMB: Int)

    var id: String {
        switch self {
        case .offline: "offline"
        case .storage: "storage"
        }
    }
}

/// The topic downloads of the app (SK-124): one at a time per topic, state per topic for the
/// cards, the notice to show, the network status. The work is `TopicDownloader` (ContentKit).
///
/// - Progress reaches the cards at most twice a second and never goes back; VoiceOver hears
///   25, 50, 75 % and "ready" (designer spec), not every step.
/// - A topic downloaded is not opened by itself (pm 06/12): its card turns ready, the seal is
///   stamped once, VoiceOver says so; the child taps again to go in.
@MainActor
@Observable
final class TopicDownloads {
    enum Phase: Equatable {
        case preparing
        case downloading(percent: Int)
        case failed(TopicDownloadError)
    }

    /// pm 06/12: above this a not-downloaded card shows the Wi-Fi hint for parents (never blocks).
    nonisolated static let largeTopicBytes: Int64 = 25 * 1_048_576

    private(set) var phases: [UUID: Phase] = [:]
    /// Topics downloaded in this run whose card has not shown "ready" yet (the seal's one stamp).
    private(set) var justReady: Set<UUID> = []
    var notice: DownloadNotice?
    private(set) var isOnline = true

    /// `nil`: this build downloads nothing (no base URL, or a debug content override).
    let downloader: TopicDownloader?
    /// Opens a topic just installed into the content; set by `AppModel`.
    @ObservationIgnored var onInstalled: (@MainActor (PackManifest.TopicEntry) async -> Bool)?
    @ObservationIgnored private var tasks: [UUID: Task<Void, Never>] = [:]
    @ObservationIgnored private var lastShown: [UUID: Date] = [:]
    @ObservationIgnored private var announced: [UUID: Int] = [:]
    @ObservationIgnored private var monitor: NWPathMonitor?
    @ObservationIgnored private let log = Logger(subsystem: Bundle.main.bundleIdentifier ?? "ScienceKids", category: "download")

    init(downloader: TopicDownloader?) {
        self.downloader = downloader
        guard downloader != nil else { return }
        let monitor = NWPathMonitor()
        monitor.pathUpdateHandler = { [weak self] path in
            let online = path.status == .satisfied
            Task { @MainActor in self?.isOnline = online }
        }
        monitor.start(queue: DispatchQueue(label: "vn.sciencekids.download-path"))
        self.monitor = monitor
    }

    deinit {
        monitor?.cancel()
    }

    /// The card of a topic not on the device (`entry`); `ready` is the caller's when it is.
    func state(for entry: PackManifest.TopicEntry) -> TopicCardState {
        switch phases[entry.id] {
        case .preparing: return .preparing
        case .downloading(let percent): return .downloading(percent: percent)
        case .failed: return .failed
        case nil: break
        }
        guard downloader != nil, entry.isDownloadable else { return .unavailable }
        if !isOnline { return .offline }
        return .notDownloaded(bytes: Int64(entry.downloadBytes ?? 0))
    }

    /// The child tapped the card of a topic not on the device.
    func tap(_ entry: PackManifest.TopicEntry, title: String) {
        switch state(for: entry) {
        case .notDownloaded, .failed:
            start(entry, title: title)
        case .offline:
            notice = .offline
        case .preparing, .downloading, .unavailable, .ready:
            break
        }
    }

    /// The card shows ready: the seal has had its stamp.
    func markReadyShown(_ id: UUID) {
        justReady.remove(id)
    }

    /// Downloads `entry` and opens it in the content. `quiet`: an update of a topic already on
    /// the device (no card state, no notice).
    func start(_ entry: PackManifest.TopicEntry, title: String, quiet: Bool = false) {
        guard let downloader, tasks[entry.id] == nil else { return }
        if !quiet {
            phases[entry.id] = .preparing
            announced[entry.id] = 0
        }
        tasks[entry.id] = Task { [weak self] in
            do {
                try await downloader.download(entry) { progress in
                    Task { @MainActor in self?.progressed(entry.id, progress, title: title, quiet: quiet) }
                }
                await self?.installed(entry, title: title, quiet: quiet)
            } catch let error as TopicDownloadError {
                self?.failed(entry, error: error, title: title, quiet: quiet)
            } catch {
                self?.failed(entry, error: .storeFailed(reason: error.localizedDescription), title: title, quiet: quiet)
            }
        }
    }

    private func progressed(_ id: UUID, _ progress: TopicDownloadProgress, title: String, quiet: Bool) {
        guard !quiet, tasks[id] != nil else { return }
        // 100 % shows only once the topic is open (the commit and the pack read come after).
        let percent = min(progress.percent, 99)
        let old: Int
        switch phases[id] {
        case .downloading(let value): old = value
        default: old = -1
        }
        guard percent > old else { return }
        let now = Date()
        if old >= 0, let last = lastShown[id], now.timeIntervalSince(last) < 0.5 { return }
        lastShown[id] = now
        phases[id] = .downloading(percent: percent)
        // VoiceOver: each quarter passed, once.
        let quarter = percent / 25
        if quarter > (announced[id] ?? 0), quarter < 4 {
            announced[id] = quarter
            announce(String(localized: "topic.a11y.downloading \(title) \(quarter * 25)"))
        }
    }

    private func installed(_ entry: PackManifest.TopicEntry, title: String, quiet: Bool) async {
        tasks[entry.id] = nil
        let opened = await onInstalled?(entry) ?? false
        guard !quiet else { return }
        phases[entry.id] = nil
        if opened {
            justReady.insert(entry.id)
            announce(String(localized: "topic.a11y.done.announce \(title)"))
        } else {
            phases[entry.id] = .failed(.verifyFailed(path: entry.path))
            announce(String(localized: "topic.a11y.error \(title)"))
        }
    }

    private func failed(_ entry: PackManifest.TopicEntry, error: TopicDownloadError, title: String, quiet: Bool) {
        tasks[entry.id] = nil
        log.error("download \(entry.slug, privacy: .public) stopped: \(error.description, privacy: .public)")
        guard !quiet else { return }
        switch error {
        case .notEnoughSpace(let needed):
            // The card goes back to "not downloaded" (designer spec); the notice tells parents.
            phases[entry.id] = nil
            notice = .storage(neededMB: Self.megabytes(needed))
        case .cancelled:
            phases[entry.id] = nil
        case .offline:
            phases[entry.id] = .failed(error)
            notice = .offline
            announce(String(localized: "topic.a11y.error \(title)"))
        default:
            phases[entry.id] = .failed(error)
            announce(String(localized: "topic.a11y.error \(title)"))
        }
    }

    private func announce(_ text: String) {
        AccessibilityNotification.Announcement(text).post()
    }

    /// Whole MB, rounded up (content-editor: "làm tròn lên số nguyên"), decimal MB like the
    /// system's storage screens (designer: `ByteCountFormatter` `.file`).
    nonisolated static func megabytes(_ bytes: Int64) -> Int {
        Int((Double(max(bytes, 0)) / 1_000_000).rounded(.up))
    }
}
