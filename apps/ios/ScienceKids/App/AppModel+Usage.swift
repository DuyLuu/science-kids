import Foundation
import Observation
import Sync
import UIKit

// SK-185 (B1, B2), app side of the usage count: what the tracker is told and when the totals go.
//
// - The profile and the activity come from the model, watched with Observation
//   (`trackUsageContext`): no profile (onboarding, Welcome), the account's profiles being read,
//   "Ai đang học?" and any grown-up flow (parent gate, Góc phụ huynh, Account screens, sign-up)
//   are `.excluded`; a lesson route on the stack is `.lesson`; the rest is `.app`.
// - The scene phase says foreground or not (`sceneChanged`); a touch anywhere in the window
//   (`WindowTouchObserver`) says the child is there (`usageTouched`).
// - Going to the background hands the seconds to the sync state and sends them (B2), inside a
//   short background task so the call can finish.
extension AppModel {
    /// What the tracker counts the current screen as.
    var usageActivity: UsageActivity {
        guard profile != nil, !isRestoring, !needsProfilePick, accountFlow == nil else { return .excluded }
        return isLessonOpen ? .lesson : .app
    }

    /// The profile in use as the tracker sees it (id and time zone).
    var usageProfile: UsageTracker.Profile? {
        profile.map { UsageTracker.Profile(childId: $0.id, timezone: $0.timezone) }
    }

    /// Tells the tracker the current profile and activity, and again whenever one of them changes.
    func trackUsageContext() {
        let context = withObservationTracking {
            (usageProfile, usageActivity)
        } onChange: { [weak self] in
            Task { @MainActor in self?.trackUsageContext() }
        }
        usage.update(profile: context.0, activity: context.1)
    }

    /// The scene became active, inactive or went to the background.
    func sceneChanged(active: Bool, background: Bool) {
        usage.setForeground(active)
        guard background else { return }
        usage.flush()
        // A guest's usage stays on the device: only an account's, or waiting lessons, make a call.
        guard let sync, (account?.isParent == true && sync.pendingUsageCount > 0) || sync.queuedCount > 0 else { return }
        let holder = BackgroundTaskHolder()
        holder.begin()
        Task {
            await sync.sync(profile: nil, history: [], force: false)
            holder.end()
        }
    }

    /// A touch anywhere in the window.
    func usageTouched() {
        usage.touch()
    }
}

/// A short background task while the last sync runs (the app just left the foreground).
@MainActor
private final class BackgroundTaskHolder {
    private var id = UIBackgroundTaskIdentifier.invalid

    func begin() {
        id = UIApplication.shared.beginBackgroundTask(withName: "sk.sync") { [weak self] in self?.end() }
    }

    func end() {
        guard id != .invalid else { return }
        UIApplication.shared.endBackgroundTask(id)
        id = .invalid
    }
}
