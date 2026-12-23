// SK-208 mục 3: chạy `LessonSession` của app iOS với đúng attempt_id và câu trả lời mà
// `compare.mjs` đã đưa cho engine web. Đọc JSON lines ở stdin, in JSON lines ở stdout.
import ContentModel
import Foundation
import LessonEngine
import LessonPlayer
import Profiles

struct Case: Decodable {
    var id: String
    var file: String
    var ageGroup: String
    var rules: String
    var attemptId: UUID
    var childId: UUID
    var now: Double
    /// Lượt đầu của một bài: xoá lịch sử.
    var fresh: Bool
    var tries: [String: [Try]]
    var hints: [String]
    var playCompleted: Bool
    var experiment: Bool
    /// `nil`: không mở câu trả lời mẫu.
    var openPoints: Int?
}

struct LessonOnly: Decodable { var lesson: Lesson }

@MainActor
func run(_ c: Case, _ dir: URL) throws -> Data {
    let lesson = try JSONDecoder().decode(LessonOnly.self, from: Data(contentsOf: URL(fileURLWithPath: c.file))).lesson
    let rules = try LessonRules.load(from: Data(contentsOf: URL(fileURLWithPath: c.rules)), ageGroup: c.ageGroup)
    let store = AttemptStore(directory: dir)
    if c.fresh { try? FileManager.default.removeItem(at: dir) }
    try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
    let date = Date(timeIntervalSince1970: c.now)
    var progress = AttemptProgress(attemptId: c.attemptId, childId: c.childId, lessonId: lesson.id, now: date, firstStep: .warmup(index: 0))
    progress.playCompleted = c.playCompleted
    try store.save(progress)
    let context = LessonSession.Context(
        childId: c.childId, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: .bilingual, voiceMode: .both,
        presentation: LessonPresentation(ageGroup: c.ageGroup), ageGroup: c.ageGroup)
    let session = LessonSession(lesson: lesson, rules: rules, context: context, store: store, now: { date })
    precondition(session.progress.attemptId == c.attemptId, "không mở lại đúng lượt")

    var orders: [String: [String]] = [:]
    for item in session.warmupItems + session.quizItems {
        let shown: [String]
        switch item.answer {
        case .singleChoice, .multiChoice, .pictureBarChart: shown = session.shownOptions(item).map(\.key)
        case .fillBlankBank: shown = session.shownBank(item).map(\.key)
        case .orderSequence: shown = session.shownOrderCards(item).map(\.key)
        case .arrangeBoard: shown = session.shownArrangeCards(item).map(\.key)
        default: shown = []
        }
        orders[item.key] = shown
    }
    orders["#sort"] = session.sortShelfItems.map(\.key)
    orders["#arrange"] = session.arrangeBankCards.map(\.key)
    let steps = session.steps.map { step -> String in
        switch step {
        case .warmup(let i): "warmup:\(i)"
        case .quiz(let i): "quiz:\(i)"
        case .openResponse: "open_response"
        default: "\(step)"
        }
    }

    var itemXP: [String: Int] = [:]
    var guardCount = 0
    while session.summary == nil {
        guardCount += 1
        precondition(guardCount < 60, "bài không kết thúc")
        switch session.step {
        case .warmup(let i), .quiz(let i):
            let phase: QuestionPhase = if case .warmup = session.step { .warmup } else { .quiz }
            let item = session.item(at: i, in: phase)!
            if phase == .quiz, c.hints.contains(item.key) { session.markHintUsed(item, in: phase) }
            for attempt in c.tries[item.key] ?? [] { session.submit(attempt, for: item, in: phase) }
            if let xp = session.xpEarned(by: item, in: phase) { itemXP[item.key] = xp }
            session.advance()
        case .experiment:
            if c.experiment {
                session.toggleExperimentAdult()
                session.experimentNext()
                session.choosePrediction(session.experiment!.predict.options[0].key)
                session.experimentNext()
                for _ in session.experiment!.steps { session.experimentNext() }
                session.chooseObservation(session.experiment!.observe.options[0].key)
                session.experimentNext()
            } else {
                session.experimentLater()
            }
        case .openResponse:
            if let points = c.openPoints {
                session.revealOpenAnswer()
                for point in session.openResponse!.points.prefix(points) { session.toggleOpenPoint(point.key) }
            }
            session.advance()
        default:
            session.advance()
        }
    }
    let encoder = JSONEncoder()
    encoder.dateEncodingStrategy = .iso8601
    let record = try JSONSerialization.jsonObject(with: encoder.encode(session.summary!.record))
    return try JSONSerialization.data(
        withJSONObject: ["id": c.id, "orders": orders, "steps": steps, "itemXP": itemXP, "record": record] as [String: Any],
        options: [.sortedKeys])
}

let dir = FileManager.default.temporaryDirectory.appendingPathComponent("sk208-\(ProcessInfo.processInfo.processIdentifier)")
while let line = readLine(strippingNewline: true) {
    do {
        let c = try JSONDecoder().decode(Case.self, from: Data(line.utf8))
        let out = try MainActor.assumeIsolated { try run(c, dir) }
        print(String(decoding: out, as: UTF8.self))
    } catch {
        print("{\"error\":\(String(reflecting: String(describing: error)))}")
    }
}
try? FileManager.default.removeItem(at: dir)
