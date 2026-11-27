import CoreGraphics
import Foundation
import Profiles

// SK-073 (Duy 27/11: "khi kéo thì vô tình chạm item khác thì lại mở modal detail lên luôn"): the
// rules of the Chơi screen's touches, without SwiftUI so they can be tested. Times come in from the
// caller (seconds on any monotonic clock), so a test can say "0.29 s after it settled".

/// Which touches the Chơi screen takes while a picture is dragged, and which taps are "clean".
///
/// - From the moment a picture is lifted until `lockAfterSettle` (0.3 s) after it is still again
///   (in its tray place, home on the shelf after sliding or bouncing back), every other button of
///   the screen ignores touches (A1): the shelf cells, the picks on the tray, the group chips, the
///   bubble's speaker, the arrow to the quiz, the header. Reduce Motion: nothing slides, so the
///   picture is still at the drop and the lock counts from there.
/// - Only a clean tap opens the big view (A2): no picture lifted, and the finger moved less than
///   `cleanTapSlop` (12 pt) from where it touched down. The screen reports the finger's moves
///   (`fingerMoved`, `fingerUp`); a tap that ends right after a moved touch is not clean, whichever
///   of the two (the button's action, the gesture's end) the system delivers first.
public struct PlayTouchGate: Equatable, Sendable {
    /// The buttons the lock covers; they are all treated alike.
    public enum Target: CaseIterable, Sendable {
        case shelfCell, trayItem, groupChip, speaker, quizArrow, header, zoomPick
    }

    public enum Phase: Equatable, Sendable {
        /// Nothing lifted (a settle long enough ago counts as idle).
        case idle
        /// A picture is under the finger, or flying, sliding or bouncing to its place.
        case moving
        /// The picture is still since `at`; touches open again `lockAfterSettle` later.
        case settled(at: TimeInterval)
    }

    public static let lockAfterSettle: TimeInterval = PlayDragMetrics.touchLock
    public static let cleanTapSlop: CGFloat = PlayDragMetrics.dragStart
    /// A button's action and the gesture's end come with the same finger-up, in either order:
    /// a tap this soon after a moved touch ended belongs to that touch.
    public static let movedTouchWindow: TimeInterval = 0.15
    /// SK-073 T6: a "finger moved" mark that nothing cleared (its finger-up never reported) stops
    /// counting this long after the finger last moved, so the screen can never stay dead.
    public static let movedTouchExpiry: TimeInterval = 1.5
    /// While the finger keeps moving, its mark is refreshed at most this often.
    public static let movedTouchRefresh: TimeInterval = 0.5

    public private(set) var phase: Phase = .idle
    public private(set) var fingerMoving = false
    /// When the moving finger was last seen moving.
    public private(set) var fingerMovedAt: TimeInterval?
    public private(set) var movedTouchEnded: TimeInterval?

    public init() {}

    // MARK: The lifted picture

    /// A picture leaves its place (lifted by a drag, or sent flying by the big view's Pick button).
    public mutating func lifted() {
        phase = .moving
    }

    /// The finger let go at `time`. Reduce Motion: the picture is at its place at once, so the lock
    /// counts from here; otherwise the screen calls `settled(at:)` when the motion ends.
    public mutating func dropped(at time: TimeInterval, reduceMotion: Bool) {
        if reduceMotion { phase = .settled(at: time) }
    }

    /// The picture is still again (in its place on the tray, or back home on the shelf).
    public mutating func settled(at time: TimeInterval) {
        phase = .settled(at: time)
    }

    /// When touches open again; `nil` while a picture moves (or when nothing locks).
    public var opensAt: TimeInterval? {
        if case .settled(let at) = phase { return at + Self.lockAfterSettle }
        return nil
    }

    /// Whether a touch on `target` at `time` counts. Every target is locked the same way.
    public func accepts(_ target: Target, at time: TimeInterval) -> Bool {
        switch phase {
        case .idle: true
        case .moving: false
        case .settled(let at): time - at >= Self.lockAfterSettle
        }
    }

    // MARK: Clean taps

    /// Whether a finger that moved by `translation` is still a tap (less than 12 pt, any direction).
    public static func isCleanTap(translation: CGSize) -> Bool {
        (translation.width * translation.width + translation.height * translation.height).squareRoot() < cleanTapSlop
    }

    /// The finger on a picture moved 12 pt or more (a drag, a scroll, a slip) at `time`.
    public mutating func fingerMoved(at time: TimeInterval) {
        fingerMoving = true
        fingerMovedAt = time
    }

    /// Whether the moving finger's mark is due a refresh (`fingerMoved(at:)` again) at `time`:
    /// the caller asks first, so a gesture's every change does not rewrite the screen's state.
    public func needsMoveRefresh(at time: TimeInterval) -> Bool {
        guard fingerMoving, let at = fingerMovedAt else { return false }
        return time - at >= Self.movedTouchRefresh
    }

    /// That moved finger went up (or the system cancelled its touch). Reported by more than one
    /// road (the gesture's state reset, its end); the second report changes nothing.
    public mutating func fingerUp(at time: TimeInterval) {
        guard fingerMoving else { return }
        fingerMoving = false
        fingerMovedAt = nil
        movedTouchEnded = time
    }

    /// Whether a "finger moved" mark still holds at `time` (T6: it expires `movedTouchExpiry`
    /// after the finger last moved, in case its finger-up was never reported).
    public func fingerIsMoving(at time: TimeInterval) -> Bool {
        guard fingerMoving else { return false }
        guard let at = fingerMovedAt else { return true }
        return time - at < Self.movedTouchExpiry
    }

    /// A tap on `target` at `time` acts only when the lock is open and the touch was clean: the
    /// big view opens, a pick comes off the tray.
    public func acceptsTap(_ target: Target, at time: TimeInterval) -> Bool {
        guard accepts(target, at: time), !fingerIsMoving(at: time) else { return false }
        if let ended = movedTouchEnded, time - ended < Self.movedTouchWindow { return false }
        return true
    }
}

/// How a picture is dragged on this screen (SK-073 B), decided once when the layout is measured
/// and kept for the attempt, like the shelf's grid.
public enum PlayDragMode: Equatable, Sendable {
    /// The shelf and the tray fit the screen: the page does not scroll; a move of 12 pt lifts the
    /// picture at once, and holding still 0.2 s lifts it too.
    case immediate
    /// The page scrolls (a long shelf, iPad portrait, large text): hold 0.2 s (the finger may
    /// wander 20 pt), then drag; a swipe before that scrolls the page.
    case hold

    /// `room`: the height left for the shelf on the first screen with the lesson's own message in
    /// the bubble (not the taller first-time hint: it goes away at the first touch); `nil` before
    /// it is measured (then `hold`, which never steals a scroll).
    public static func of(shelf: PlayShelfLayout.Shelf, itemCount: Int, room: CGFloat?) -> PlayDragMode {
        guard let room else { return .hold }
        return shelf.height(itemCount: itemCount) <= room + fitTolerance ? .immediate : .hold
    }

    /// SK-073 T4: the mode for the page as it is now. `room` is the room with the lesson's own
    /// message (as in `of(shelf:itemCount:room:)`); `hintExtra` is how much taller the bubble is
    /// while a hint shows in it (0 with no hint; `nil` while that is not measured). A page that
    /// the hint makes too long scrolls, so it drags by holding, and a swipe on the shelf scrolls
    /// instead of lifting a picture; once the hint is gone the page fits again.
    public static func of(shelf: PlayShelfLayout.Shelf, itemCount: Int, room: CGFloat?, hintExtra: CGFloat?) -> PlayDragMode {
        guard let room, let hintExtra else { return .hold }
        return of(shelf: shelf, itemCount: itemCount, room: room - max(0, hintExtra))
    }

    /// The name of the mode in logs and in the debug probe (`lesson.play.dragmode.<name>`).
    public var name: String { self == .immediate ? "immediate" : "hold" }

    /// Rounding of measured heights.
    public static let fitTolerance: CGFloat = 1

    /// Hold before a lift (both modes).
    public var holdDuration: Double { PlayDragMetrics.holdDuration }

    /// How far the finger may wander during the hold: in `immediate` a move of 12 pt is already a
    /// drag; in `hold` up to 20 pt.
    public var holdSlop: CGFloat {
        self == .immediate ? PlayDragMetrics.dragStart : PlayDragMetrics.holdSlop
    }

    /// A move of 12 pt lifts the picture without the hold.
    public var liftsOnMove: Bool { self == .immediate }

    /// The page does not scroll (it would bounce and take the finger).
    public var disablesScroll: Bool { self == .immediate }
}

extension PlayShelfLayout.Shelf {
    /// The grid's height for `itemCount` pictures: rows of `cell`, `gap` between them.
    public func height(itemCount: Int) -> CGFloat {
        let rows = max(1, Int((Double(itemCount) / Double(max(1, columns))).rounded(.up)))
        return CGFloat(rows) * cell + CGFloat(rows - 1) * PlayShelfLayout.gap
    }
}

/// The words on the big view's Pick button (SK-073 C3): an app line, printed in the profile's
/// language mode like the hint (read from each `.lproj`). English: "Pick it"; Tiếng Việt: "Chọn";
/// "Cả hai": Explorer both on one line, Discoverer English only (A2).
public enum PlayPickTitle {
    public static let key = "lesson.play.zoom.pick"

    public static func title(en: String, vi: String, mode: LanguageMode, isExplorer: Bool) -> String {
        switch mode {
        case .enFirst: en
        case .viFirst: vi
        case .bilingual: isExplorer ? "\(en) · \(vi)" : en
        }
    }
}
