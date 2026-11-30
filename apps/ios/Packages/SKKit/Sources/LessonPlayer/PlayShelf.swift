import CoreGraphics
import Foundation
import os

// SK-059 (Duy 19/11): on the Chơi shelf a tap opens the picture big ("xem to"), a long press then
// a drag picks it. The pieces here have no SwiftUI so they can be tested: the shelf's columns and
// the first-time hint. SK-078: the tray's drop rules went with the tray; the baskets
// (`SortStep`) keep the shelf and the hint.

/// The shelf's grid (designer 19/11, "Ghi chú designer" of SK-059).
///
/// - iPhone, 6 items or fewer: 2 columns; a cell is as high as the room left under the chips
///   allows for its rows (`(room − gaps) ÷ rows`), between 96 and 132. Below 96: 3 columns of 96.
/// - iPhone, more than 6: 3 columns of 96 (`110 × 96`, as before).
/// - iPad, 6 or fewer: 3 columns of 150; more: 4 columns of 124.
public enum PlayShelfLayout {
    public struct Shelf: Equatable, Sendable {
        public let columns: Int
        /// Cell height in points.
        public let cell: CGFloat
    }

    /// The most items shown in the big layouts.
    public static let bigLayoutMaxItems = 6
    public static let gap: CGFloat = 10
    public static let compactCellMin: CGFloat = 96
    public static let compactCellMax: CGFloat = 132
    /// Two-column cell when the room is not measured yet (the canvas `x59-shelf2`: `167 × 112`).
    public static let compactCellDefault: CGFloat = 112
    public static let regularCellBig: CGFloat = 150
    public static let regularCellDense: CGFloat = 124

    /// `room`: height left for the shelf on the first screen (under the chips, above the bottom
    /// bar), `nil` before it is measured.
    public static func shelf(itemCount: Int, isRegular: Bool, room: CGFloat?) -> Shelf {
        let big = itemCount <= bigLayoutMaxItems
        if isRegular {
            return big ? Shelf(columns: 3, cell: regularCellBig) : Shelf(columns: 4, cell: regularCellDense)
        }
        guard big else { return Shelf(columns: 3, cell: compactCellMin) }
        let rows = max(1, Int((Double(itemCount) / 2).rounded(.up)))
        guard let room, room > 0 else { return Shelf(columns: 2, cell: compactCellDefault) }
        let raw = (room - gap * CGFloat(rows - 1)) / CGFloat(rows)
        if raw < compactCellMin { return Shelf(columns: 3, cell: compactCellMin) }
        return Shelf(columns: 2, cell: min(raw, compactCellMax))
    }
}

/// The mascot's hint on Chơi (SK-059 §4): the first time a child profile opens Chơi on this
/// device, and once again in an attempt when three big views closed without any pick.
public struct PlayHintState: Equatable, Sendable {
    public enum Line: Equatable, Sendable {
        case first, again

        /// SK-073 D2 (T5, 27/11): the hand shows what the words say. `first` no longer speaks of
        /// dragging (tap a picture, then the tick): the hand only taps, no step numbers. `again`
        /// still says "or drag one into a circle": the hand taps, then drags (steps 1, 2).
        public var handDrags: Bool { self == .again }
    }

    /// Big views (closed) before the reminder.
    public static let zoomsBeforeReminder = 3

    public private(set) var showing: Line?
    public private(set) var zoomsClosed = 0
    public private(set) var reminded = false
    public private(set) var picked = false

    public init(firstTime: Bool) {
        showing = firstTime ? .first : nil
    }

    /// The child did something (tap, drag): the hint stops, the bubble shows the lesson's message.
    public mutating func dismiss() {
        showing = nil
    }

    /// A card went into its basket.
    public mutating func didPick() {
        picked = true
        showing = nil
    }

    /// A big view closed; the third with no pick yet shows the reminder, once.
    public mutating func zoomClosed() {
        zoomsClosed += 1
        if !picked, !reminded, zoomsClosed >= Self.zoomsBeforeReminder {
            reminded = true
            showing = .again
        }
    }
}

/// Which child profiles saw the Chơi hint on this device: a small file next to the attempts,
/// never sent to the server (B10: child data stays minimal).
///
/// SK-073 D3: the way to pick changed (the big view's Pick button), so the hint has new lines and
/// every child sees it once more: the flag file has a new name (`play_hint_seen_v2.json`). The
/// SK-059 file (`play_hint_seen.json`) is no longer read and is removed when the new flag is saved.
public struct PlayHintStore: Sendable {
    public static let fileName = "play_hint_seen_v2.json"
    /// SK-071: the baskets' hint (`sort_into_groups`), its own flag: another game, other words.
    public static let sortFileName = "play_sort_hint_seen.json"
    /// Earlier versions of the (retired) tray's flag, deleted on the next save of that flag.
    public static let retiredFileNames = ["play_hint_seen.json"]
    public let url: URL
    private static let log = Logger(subsystem: "vn.sciencekids.app", category: "lesson")

    public init(directory: URL, fileName: String = PlayHintStore.fileName) {
        url = directory.appendingPathComponent(fileName)
    }

    public func seen(childId: UUID) -> Bool {
        load().contains(childId.uuidString.lowercased())
    }

    public func markSeen(childId: UUID) {
        var ids = load()
        guard ids.insert(childId.uuidString.lowercased()).inserted else { return }
        do {
            try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            try JSONEncoder().encode(ids.sorted()).write(to: url, options: .atomic)
            let directory = url.deletingLastPathComponent()
            for name in Self.retiredFileNames where url.lastPathComponent == Self.fileName {
                try? FileManager.default.removeItem(at: directory.appendingPathComponent(name))
            }
        } catch {
            Self.log.error("play hint flag not saved: \(error.localizedDescription, privacy: .public)")
        }
    }

    private func load() -> Set<String> {
        guard let data = try? Data(contentsOf: url) else { return [] }
        return Set((try? JSONDecoder().decode([String].self, from: data)) ?? [])
    }
}
