import Foundation

/// SK-183 (B5): a guest being merged into an account, kept in Application Support so the app can
/// go on after a relaunch (M10): the ticket made with the guest's session, until when it works,
/// whose profiles the device had then.
///
/// Written before the sign-in code is verified, removed once `merge_guest` answered (or the
/// ticket is no use any more, or the parent went back before the code was right).
public struct PendingMerge: Codable, Hashable, Sendable {
    /// The token of `create_merge_ticket`. Never logged.
    public var ticket: String
    /// `expires_at` of the ticket; `nil` when the server's value did not parse.
    public var expiresAt: Date?
    /// The guest's user id (the session that made the ticket).
    public var guestUserId: String
    /// The device profiles of the guest when the ticket was made (one: a guest has one profile).
    public var guestChildIds: [UUID]
    /// `true` once the sign-in code was right: the session is the account's and the choice screen
    /// (Account-Merge) is what comes next.
    public var verified: Bool

    public init(ticket: String, expiresAt: Date?, guestUserId: String, guestChildIds: [UUID], verified: Bool = false) {
        self.ticket = ticket
        self.expiresAt = expiresAt
        self.guestUserId = guestUserId
        self.guestChildIds = guestChildIds
        self.verified = verified
    }

    /// The ticket still works at `date` with `margin` to spare (a call takes a moment).
    public func isUsable(at date: Date, margin: TimeInterval = 0) -> Bool {
        guard let expiresAt else { return true }
        return expiresAt.timeIntervalSince(date) > margin
    }

    enum CodingKeys: String, CodingKey {
        case ticket, verified
        case expiresAt = "expires_at"
        case guestUserId = "guest_user_id"
        case guestChildIds = "guest_child_ids"
    }
}

/// `merge-ticket.json` in Application Support (not under `sync/`: a sign-out or a reset of the
/// sync state must not leave a ticket behind, so the app removes it with the account's files).
public struct PendingMergeStore: Sendable {
    public static let fileName = "merge-ticket.json"

    public let directory: URL

    public init(directory: URL) {
        self.directory = directory
    }

    public static func applicationSupport() throws -> PendingMergeStore {
        let directory = try FileManager.default.url(
            for: .applicationSupportDirectory, in: .userDomainMask, appropriateFor: nil, create: true
        )
        return PendingMergeStore(directory: directory)
    }

    public var fileURL: URL { directory.appendingPathComponent(Self.fileName, isDirectory: false) }

    /// The merge under way; `nil` when there is none or the file does not decode (a broken ticket
    /// file is of no use: it is removed, the merge is then treated as lost).
    public func load() -> PendingMerge? {
        guard let data = try? Data(contentsOf: fileURL) else { return nil }
        guard let merge = try? Self.decoder.decode(PendingMerge.self, from: data) else {
            delete()
            return nil
        }
        return merge
    }

    public func save(_ merge: PendingMerge) throws {
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        encoder.outputFormatting = [.sortedKeys]
        try encoder.encode(merge).write(to: fileURL, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }

    public func delete() {
        try? FileManager.default.removeItem(at: fileURL)
    }

    static var decoder: JSONDecoder {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return decoder
    }
}
