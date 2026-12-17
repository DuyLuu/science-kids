import ContentKit
import ContentModel
import Foundation
import os
import Reports
import Sync

// SK-185 (B3, B4), app side of the parent report: send what waits, read `get_parent_report`, lay
// the syllabus and `report-index.json` over it. Nothing is saved (decision 16).

/// What opening a report led to (the states of the Báo cáo screen).
enum ParentReportLoad: Equatable {
    case ready(ParentReportSummary)
    /// A guest: the invitation to sign up, no call (R1).
    case needsAccount
    /// `premium_required`: the locked screen, no price, no buy button until SK-088 (R5).
    case locked
    /// No network: "Thử lại" (R6).
    case offline
    /// The account is gone (`account_not_found`, or its session refused): SK-183's Account-Gone
    /// path has run (R6).
    case gone
    case failed(AccountError)
}

extension AppModel {
    /// How long the report waits for what this device has not sent (B3).
    static let reportSendTimeout: Duration = .seconds(3)

    /// The report of one of the account's profiles. `sendsFirst` (opening a child's report, not
    /// switching 7 ↔ 30 days): the lessons and usage of this device are sent first, waiting at
    /// most 3 s (R7); the report opens whatever happened.
    func loadParentReport(childId: UUID, range: ReportRange, sendsFirst: Bool = true) async -> ParentReportLoad {
        guard let account else { return .failed(.notConfigured) }
        if account.status == .unknown { await account.refresh() }
        guard account.isParent else { return .needsAccount }
        if sendsFirst, let sync {
            usage.flush()
            await sync.sendBeforeReport(timeout: Self.reportSendTimeout)
        }
        // A profile of the account has the server's id; a device profile linked since may differ.
        let serverId = sync?.serverId(for: childId) ?? childId
        do throws(AccountError) {
            let report = try await account.parentReport(childId: serverId, range: range)
            return .ready(ParentReportSummary(report: report, syllabus: content.ready?.syllabus, index: reportIndex()))
        } catch {
            switch error {
            case .premiumRequired: return .locked
            case .offline: return .offline
            case .needsAccount: return .needsAccount
            case .accountGone, .sessionEnded:
                await handleAccountLoss(error == .accountGone ? .accountNotFound : .sessionEnded)
                return .gone
            default:
                log.error("get_parent_report failed: \(error.description, privacy: .public)")
                return .failed(error)
            }
        }
    }

    /// `report-index.json` of the bundle, with the lessons only this device's packs have (an
    /// older bundle, a topic downloaded since). Read once per run.
    func reportIndex(bundle: Bundle = .main) -> ReportIndex {
        if let reportIndexCache { return reportIndexCache }
        let bundled = Self.bundledReportIndex(bundle: bundle) ?? .empty
        var local: [UUID: ReportIndex.Lesson] = [:]
        for topic in library.topics {
            for lesson in topic.lessons { local[lesson.id] = ReportIndex.Lesson(lesson: lesson, topic: topic.topic) }
        }
        let index = bundled.merging(ReportIndex(lessons: local))
        reportIndexCache = index
        return index
    }

    /// The bundle's `report-index.json`, next to the manifest of the embedded pack
    /// (`pack/catalog/v1/report-index.json`, decision 23: bundle only, not in the R2 pack); `nil`
    /// when missing or unreadable (logged: the report then shows syllabus names, and the text of
    /// the lessons on this device).
    static func bundledReportIndex(bundle: Bundle) -> ReportIndex? {
        let log = Logger(subsystem: bundle.bundleIdentifier ?? "ScienceKids", category: "content")
        guard let url = bundle.resourceURL?.appendingPathComponent("\(BundledContent.packFolderName)/catalog/v1/report-index.json"),
              FileManager.default.fileExists(atPath: url.path) else {
            log.notice("no report-index.json in the bundle")
            return nil
        }
        do {
            let index = try ReportIndex.decode(from: Data(contentsOf: url))
            if index.skipped > 0 { log.error("report-index.json: \(index.skipped) lesson(s) skipped") }
            return index
        } catch {
            log.error("report-index.json unreadable: \(String(describing: error), privacy: .public)")
            return nil
        }
    }
}
