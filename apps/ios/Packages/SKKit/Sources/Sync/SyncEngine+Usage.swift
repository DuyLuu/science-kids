import Foundation
import os

// SK-185 (B2): usage totals reach the server with `submit_usage`, from accounts only.
//
// - `addUsage(_:)` takes the tracker's seconds into `sync/usage.json` (running totals per child
//   and local date, 35 days kept).
// - Every sync (launch, back to the foreground, after a lesson's attempt, network back, the app
//   going to the background, before the report) sends the days whose totals grew past what the
//   server confirmed, after the attempts. A guest's days stay on the device (no call); once the
//   same user is an account (sign-up keeps the user id) they go with the next sync.
// - The server keeps `GREATEST(old, new)` per (child, date, install): a call whose answer was lost
//   is simply sent again. A call that does not get through keeps everything for the next sync
//   (no backoff of its own: usage rides on the attempts' syncs).
// - `stored` / `unchanged` → confirmed; `rejected`: `date_out_of_range` → the day goes (the server
//   will never take it), `child_not_found` / `invalid_item` → confirmed as sent (sending the same
//   again would not pass; a larger total later is tried again).
// - Minutes and dates are never logged with the child (T3): counts only.
extension SyncEngine {
    /// The tracker's committed seconds.
    public func addUsage(_ entries: [UsageEntry]) {
        guard !entries.isEmpty else { return }
        for entry in entries { usage.add(entry) }
        usage.prune(now: now())
        store.save(usage)
    }

    /// The running totals kept for a child and day (tests, the debug probe).
    public func usageDay(childId: UUID, date: String) -> UsageLedger.Day? {
        usage.day(childId: childId, date: date)
    }

    /// The server's id of a profile of this device (`nil` before it is linked): the report asks
    /// for this one.
    public func serverId(for childId: UUID) -> UUID? {
        state.profiles[Self.key(childId)]?.serverId
    }

    /// Days waiting for the server (all children).
    public var pendingUsageCount: Int { usage.pending().count }

    /// Before the report (B3): everything waiting (attempts and usage) is sent, waiting at most
    /// `timeout`; the report opens whatever happened (a slow or failed send is not waited for and
    /// goes on in the background).
    public func sendBeforeReport(timeout: Duration = .seconds(3)) async {
        let work = Task { @MainActor in _ = await self.sendEverything() }
        let gate = OneShot()
        await withCheckedContinuation { (continuation: CheckedContinuation<Void, Never>) in
            Task { @MainActor in
                await work.value
                if gate.fire() { continuation.resume() }
            }
            Task {
                try? await Task.sleep(for: timeout)
                if gate.fire() { continuation.resume() }
            }
        }
    }

    /// Step 3b of a sync: the usage days that grew, 62 per call. Accounts only.
    func flushUsage(_ transport: any SyncTransport) async {
        guard !usage.isEmpty, let accounts = transport as? any AccountTransport else { return }
        guard let session = await accounts.currentAccount(), !session.isGuest else {
            // A guest: the days stay on the device until the same user is an account (U4).
            return
        }
        let installId = state.installId
        var rows: [(pending: UsageLedger.Pending, payload: UsagePayload)] = []
        for pending in usage.pending() {
            // Sent under the profile's id on the server (same as on the device once linked).
            guard let serverId = state.profiles[Self.key(pending.childId)]?.serverId else { continue }
            rows.append((pending, UsagePayload(
                childId: serverId, localDate: pending.localDate, installId: installId,
                secondsTotal: pending.seconds, secondsLesson: pending.lessonSeconds
            )))
        }
        guard !rows.isEmpty else { return }
        var start = 0
        while start < rows.count {
            let batch = Array(rows[start..<min(start + UsageLedger.batchSize, rows.count)])
            start += UsageLedger.batchSize
            let response: RPCResponse<UsageSubmitResult>
            do {
                response = try await accounts.submitUsage(batch.map { $0.payload })
            } catch {
                if lostAccount(error) { return }
                log.error("submit_usage: \(String(describing: error), privacy: .public); \(batch.count) day(s) kept")
                return
            }
            if lostAccount(response.errorCode) { return }
            guard response.success, let result = response.data else {
                log.error("submit_usage success=false: \(response.errorCode ?? "-", privacy: .public); \(batch.count) day(s) kept")
                return
            }
            var counts = (stored: 0, unchanged: 0, rejected: 0)
            for item in result.results where batch.indices.contains(item.index) {
                let sent = batch[item.index].pending
                switch item.status {
                case .stored, .unchanged:
                    if item.status == .stored { counts.stored += 1 } else { counts.unchanged += 1 }
                    usage.confirm(childId: sent.childId, date: sent.localDate, seconds: sent.seconds, lessonSeconds: sent.lessonSeconds)
                case .rejected:
                    counts.rejected += 1
                    if item.errorCode == "date_out_of_range" {
                        usage.removeDay(childId: sent.childId, date: sent.localDate)
                    } else {
                        usage.confirm(childId: sent.childId, date: sent.localDate, seconds: sent.seconds, lessonSeconds: sent.lessonSeconds)
                    }
                    log.error("submit_usage rejected a day: \(item.errorCode ?? "-", privacy: .public)")
                case .other(let status):
                    log.error("submit_usage: unknown status \(status, privacy: .public); the day is sent again later")
                }
            }
            store.save(usage)
            log.notice("submit_usage: \(counts.stored) stored, \(counts.unchanged) unchanged, \(counts.rejected) rejected")
        }
    }
}

/// Resumes a continuation once, whichever side comes first.
private final class OneShot: @unchecked Sendable {
    private let lock = NSLock()
    private var fired = false

    func fire() -> Bool {
        lock.withLock {
            if fired { return false }
            fired = true
            return true
        }
    }
}
