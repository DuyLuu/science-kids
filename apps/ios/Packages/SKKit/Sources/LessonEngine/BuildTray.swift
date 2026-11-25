/// The rules part of a `build_tray` block (vector `build-tray` `input.block`; SK-001): how many
/// places the tray has, the groups with their role, the items with their group. Display text
/// (labels, messages) stays in the content; the engine only needs keys.
public struct TrayRules: Hashable, Sendable {
    public struct Group: Hashable, Sendable {
        public var key: String
        public var role: Role

        public init(key: String, role: Role) {
            self.key = key
            self.role = role
        }
    }

    public struct Item: Hashable, Sendable {
        public var key: String
        public var group: String

        public init(key: String, group: String) {
            self.key = key
            self.group = group
        }
    }

    /// `required`: the tray needs one item of the group; `limit`: one item of the group spoils the
    /// tray; `neutral` (and any role added later): no effect.
    public enum Role: Hashable, Sendable {
        case required
        case limit
        case neutral

        /// The schema's role name; unknown names count as `neutral`.
        public init(_ name: String) {
            switch name {
            case "required": self = .required
            case "limit": self = .limit
            default: self = .neutral
            }
        }
    }

    /// `success_when` of the block (SK-072): when the tray is done.
    public enum SuccessRule: Hashable, Sendable {
        /// Discoverer: one item of each `required` group, no `limit` item.
        case allRequiredAndNoLimit
        /// Explorer: `capacity` items, none of a `limit` group; the groups do not matter.
        case fillNoLimit

        /// The schema's name; an unknown name counts as `all_required_and_no_limit`, the stricter rule.
        public init(_ name: String) {
            self = name == "fill_no_limit" ? .fillNoLimit : .allRequiredAndNoLimit
        }

        public var code: String {
            switch self {
            case .allRequiredAndNoLimit: "all_required_and_no_limit"
            case .fillNoLimit: "fill_no_limit"
            }
        }
    }

    public var capacity: Int
    /// In the block's order: `missing` and the missing message follow it (Duy, 29/10).
    public var groups: [Group]
    public var items: [Item]
    public var successWhen: SuccessRule

    public init(capacity: Int, groups: [Group], items: [Item], successWhen: SuccessRule = .allRequiredAndNoLimit) {
        self.capacity = capacity
        self.groups = groups
        self.items = items
        self.successWhen = successWhen
    }
}

/// Key of the message the tray shows (vector `expected.message`); the text is in the block's
/// `messages` (`start`, `full`, `balanced`, `has_limited`, `missing.<group>`).
public enum TrayMessage: Hashable, Sendable {
    case start
    case full
    case balanced
    case hasLimited
    case missing(group: String)

    /// The vector's spelling: `start`, `full`, `balanced`, `has_limited`, `missing.<group key>`.
    public var code: String {
        switch self {
        case .start: "start"
        case .full: "full"
        case .balanced: "balanced"
        case .hasLimited: "has_limited"
        case .missing(let group): "missing.\(group)"
        }
    }
}

/// The tray after the taps (vector `expected`).
public struct TrayState: Hashable, Sendable {
    /// Item keys in the order they were put on the tray.
    public var tray: [String]
    /// The last tap tried to add a new item (not of a `limit` group) to a tray already at
    /// `capacity` (the tray did not change). About the last tap only: never true with `refused`.
    public var full: Bool
    /// The last tap tried to add a new item of a `limit` group: refused, the tray did not change
    /// (SK-072). About the last tap only: never true with `full`.
    public var refused: Bool
    /// Required groups with no item on the tray, in `groups` order; always empty with
    /// `fill_no_limit`.
    public var missing: [String]
    /// An item of a `limit` group is on the tray (only from the starting tray since SK-072).
    public var hasLimited: Bool
    /// The block's `success_when` holds.
    public var success: Bool
    public var message: TrayMessage

    public init(
        tray: [String], full: Bool, refused: Bool = false, missing: [String], hasLimited: Bool, success: Bool,
        message: TrayMessage
    ) {
        self.tray = tray
        self.full = full
        self.refused = refused
        self.missing = missing
        self.hasLimited = hasLimited
        self.success = success
        self.message = message
    }
}

/// Broken input (T4): never guessed, never scored.
public enum TrayError: String, Error, Hashable, Sendable, CaseIterable {
    /// An item key the block does not have, on the starting tray or in the taps.
    case unknownItem = "unknown_item"
    /// The starting tray has an item twice or more items than `capacity`.
    case invalidTray = "invalid_tray"

    public var code: String { rawValue }
}

/// The meal tray of `build_tray` (SK-012, vector `build-tray`; Duy 29/10; SK-072).
///
/// Each tap: an item already on the tray comes off (a `limit` one from the starting tray too); a
/// new item of a `limit` group is refused, before any room check (`refused`, the tray does not
/// change); a new item on a tray at `capacity` changes nothing and raises `full`; any other new
/// item goes on at the end. `refused` and `full` describe the last tap only: a tap that changes
/// the tray lowers both. With no taps the tray is only evaluated.
///
/// Success follows `successWhen`: `all_required_and_no_limit` (one item of each required group,
/// no limit item) or `fill_no_limit` (`capacity` items, no limit item; `missing` stays empty).
///
/// Message, first that applies: `balanced` when the tray succeeds (even right after a refused or
/// a full tap), `has_limited` after a refused tap, `full`, `has_limited` while a limit item is on
/// the tray, `start` on an empty tray, then `missing.<first missing group in groups order>`
/// (`start` with `fill_no_limit`). The order of groups comes from the block, never from code.
public func buildTray(block: TrayRules, tray: [String], taps: [String]) -> Result<TrayState, TrayError> {
    var groupOf: [String: String] = [:]
    for item in block.items { groupOf[item.key] = item.group }
    guard (tray + taps).allSatisfy({ groupOf[$0] != nil }) else { return .failure(.unknownItem) }
    guard Set(tray).count == tray.count, tray.count <= block.capacity else { return .failure(.invalidTray) }
    let limitGroups = Set(block.groups.filter { $0.role == .limit }.map(\.key))
    func isLimit(_ key: String) -> Bool { groupOf[key].map(limitGroups.contains) ?? false }

    var current = tray
    var full = false
    var refused = false
    for key in taps {
        if let index = current.firstIndex(of: key) {
            current.remove(at: index)
            full = false
            refused = false
        } else if isLimit(key) {
            refused = true
            full = false
        } else if current.count >= block.capacity {
            full = true
            refused = false
        } else {
            current.append(key)
            full = false
            refused = false
        }
    }

    let present = Set(current.compactMap { groupOf[$0] })
    let hasLimited = !present.isDisjoint(with: limitGroups)
    let missing: [String]
    let success: Bool
    switch block.successWhen {
    case .allRequiredAndNoLimit:
        missing = block.groups.filter { $0.role == .required && !present.contains($0.key) }.map(\.key)
        success = missing.isEmpty && !hasLimited
    case .fillNoLimit:
        missing = []
        success = current.count == block.capacity && !hasLimited
    }

    let message: TrayMessage
    if success {
        message = .balanced
    } else if refused {
        message = .hasLimited
    } else if full {
        message = .full
    } else if hasLimited {
        message = .hasLimited
    } else if current.isEmpty {
        message = .start
    } else if let first = missing.first {
        message = .missing(group: first)
    } else {
        // `fill_no_limit` not yet full; with `all_required_and_no_limit` not reachable (not
        // success, no limit item, not empty means a required group is missing).
        message = .start
    }
    return .success(TrayState(
        tray: current, full: full, refused: refused, missing: missing, hasLimited: hasLimited, success: success,
        message: message
    ))
}
