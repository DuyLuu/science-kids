#if DEBUG
import Foundation
import Profiles
import Sync

/// SK-182 (B12): the server of the account UI tests, `-SKFakeAccount YES`. Debug builds only;
/// Release never has it. Kept in `Application Support/debug-fake-account.json` so a relaunch inside
/// a test sees the same accounts (the second launch opens "Ai đang học?").
///
/// - Guests (one profile) and parent accounts by email (two profiles, `parentLimit`).
/// - The right code is always `123456`. `000000` → expired code, `111111` → no internet, any other
///   six digits → wrong code.
/// - Email `offline@example.com` → no internet when sending; `busy@example.com` → too many tries.
/// - Seeded: `family@example.com` (user `parent-family`) with Lan (grade 2) and Bin (grade 1).
/// - Attempts are stored once by id, only for the account's own profiles.
actor FakeAccountServer: AccountTransport {
    static let fileName = "debug-fake-account.json"
    static let rightCode = "123456"
    static let familyEmail = "family@example.com"

    struct Session: Codable, Hashable {
        var userId: String
        var email: String?
        var isGuest: Bool
    }

    struct State: Codable {
        var session: Session?
        var accounts: [String: String] = [:]
        var profiles: [String: [ServerChildProfile]] = [:]
        var rows: [String: AttemptPayload] = [:]
        var guests = 0
        var guestLimit = 1
        var parentLimit = 2

        static func seeded() -> State {
            var state = State()
            state.accounts[FakeAccountServer.familyEmail] = "parent-family"
            state.profiles["parent-family"] = [
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a001", name: "Lan", avatar: "meo", grade: 2, group: "discoverer"),
                Self.profile("b1a2c3d4-0000-4000-8000-00000000a002", name: "Bin", avatar: "ga", grade: 1, group: "explorer"),
            ]
            return state
        }

        static func profile(_ id: String, name: String, avatar: String, grade: Int, group: String) -> ServerChildProfile {
            ServerChildProfile(
                id: UUID(uuidString: id)!, displayName: name, avatar: avatar, grade: grade, ageGroup: group,
                languageMode: "bilingual", voiceMode: "both", timezone: "Asia/Ho_Chi_Minh", createdAt: "2026-12-01T02:00:00Z"
            )
        }
    }

    private let url: URL
    private var state: State

    init(directory: URL, reset: Bool) {
        url = directory.appendingPathComponent(Self.fileName)
        if reset { try? FileManager.default.removeItem(at: url) }
        if let data = try? Data(contentsOf: url), let saved = try? JSONDecoder().decode(State.self, from: data) {
            state = saved
        } else {
            state = .seeded()
        }
    }

    private func save() {
        try? JSONEncoder().encode(state).write(to: url, options: [.atomic])
    }

    private func owner() throws -> Session {
        guard let session = state.session else { throw SyncError.auth("no session") }
        return session
    }

    private func limit(_ session: Session) -> Int { session.isGuest ? state.guestLimit : state.parentLimit }

    // MARK: SyncTransport

    func signIn() async throws -> String {
        if let session = state.session { return session.userId }
        state.guests += 1
        let made = Session(userId: "guest-\(state.guests)", email: nil, isGuest: true)
        state.session = made
        save()
        return made.userId
    }

    func createChildProfile(_ profile: ProfilePayload) async throws -> RPCResponse<ServerProfile> {
        let session = try owner()
        var list = state.profiles[session.userId] ?? []
        if list.contains(where: { $0.id == profile.id }) {
            return RPCResponse(success: true, data: ServerProfile(id: profile.id, voiceMode: profile.voiceMode, timezone: profile.timezone, created: false))
        }
        guard list.count < limit(session) else { return .failure("profile_limit", "fake") }
        list.append(ServerChildProfile(
            id: profile.id, displayName: profile.displayName, avatar: profile.avatar, grade: profile.grade,
            ageGroup: (Grade.ageGroup(for: profile.grade) ?? .discoverer).rawValue, languageMode: profile.languageMode,
            voiceMode: profile.voiceMode, timezone: profile.timezone, createdAt: AttemptPayload.timestamp(Date())
        ))
        state.profiles[session.userId] = list
        save()
        return RPCResponse(success: true, data: ServerProfile(id: profile.id, voiceMode: profile.voiceMode, timezone: profile.timezone, created: true))
    }

    func activeProfiles() async throws -> [ServerProfile] {
        (state.profiles[try owner().userId] ?? []).map(\.serverProfile)
    }

    func submitAttempts(_ attempts: [AttemptPayload]) async throws -> RPCResponse<SubmitResult> {
        let session = try owner()
        let own = Set((state.profiles[session.userId] ?? []).map(\.id))
        var results: [SubmitResult.Item] = []
        for (index, attempt) in attempts.enumerated() {
            let id = attempt.id.uuidString.lowercased()
            guard own.contains(attempt.childId) else {
                results.append(.init(index: index, id: id, status: .rejected, errorCode: "child_not_found"))
                continue
            }
            let duplicate = state.rows[id] != nil
            state.rows[id] = attempt
            results.append(.init(index: index, id: id, status: duplicate ? .duplicate : .inserted, lessonId: attempt.lessonId, xp: attempt.xp, stars: attempt.score * 3 >= attempt.maxScore * 2 ? 2 : 1))
        }
        save()
        return RPCResponse(success: true, data: SubmitResult(results: results))
    }

    func getHome(childId: UUID) async throws -> RPCResponse<HomeData> {
        let session = try owner()
        guard (state.profiles[session.userId] ?? []).contains(where: { $0.id == childId }) else { return .failure("child_not_found") }
        let own = state.rows.values.filter { $0.childId == childId }
        var best: [UUID: Int] = [:]
        for row in own { best[row.lessonId] = max(best[row.lessonId] ?? 0, row.score * 3 >= row.maxScore * 2 ? 2 : 1) }
        let today = localToday()
        return RPCResponse(success: true, data: HomeData(
            today: today, lessons: best.map { LessonProgress(childId: childId, lessonId: $0.key, stars: $0.value) },
            totalStars: best.values.reduce(0, +), totalXP: own.map(\.xp).reduce(0, +), lastLessonId: own.first?.lessonId,
            streak: nil, minutesToday: 0
        ))
    }

    private func localToday() -> String {
        let formatter = DateFormatter()
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.timeZone = TimeZone(identifier: "Asia/Ho_Chi_Minh")
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter.string(from: Date())
    }

    // MARK: AccountTransport

    func currentAccount() async -> AccountSnapshot? {
        state.session.map { AccountSnapshot(userId: $0.userId, email: $0.email, isGuest: $0.isGuest) }
    }

    func requestCode(email: String, purpose: CodePurpose) async throws {
        if email == "offline@example.com" { throw AccountError.offline }
        if email == "busy@example.com" { throw AccountError.tooManyRequests }
        switch purpose {
        case .linkEmail:
            guard state.session != nil else { throw AccountError.noSession }
            if state.accounts[email] != nil { throw AccountError.emailTaken }
        case .signIn:
            if state.accounts[email] == nil { throw AccountError.noAccount }
        }
    }

    func verifyCode(email: String, code: String, purpose: CodePurpose) async throws -> AccountSnapshot {
        switch code {
        case Self.rightCode: break
        case "000000": throw AccountError.expiredCode
        case "111111": throw AccountError.offline
        default: throw AccountError.wrongCode
        }
        switch purpose {
        case .linkEmail:
            guard var current = state.session else { throw AccountError.noSession }
            current.email = email
            current.isGuest = false
            state.session = current
            state.accounts[email] = current.userId
        case .signIn:
            guard let user = state.accounts[email] else { throw AccountError.noAccount }
            state.session = Session(userId: user, email: email, isGuest: false)
        }
        save()
        return AccountSnapshot(userId: state.session!.userId, email: email, isGuest: false)
    }

    func signOutLocal() async throws {
        state.session = nil
        save()
    }

    func listChildProfiles() async throws -> RPCResponse<ProfileList> {
        let session = try owner()
        return RPCResponse(success: true, data: ProfileList(isGuest: session.isGuest, limit: limit(session), profiles: state.profiles[session.userId] ?? []))
    }
}
#endif
