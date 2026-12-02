import ContentModel
import Foundation
import LessonEngine
import os

// SK-101: the Scientist parts of a lesson attempt (Đọc, Thí nghiệm tại nhà, Câu hỏi mở). None of
// them is scored and none goes into the stars (D6). Kept on the device: the open question's
// `revealed` and the number of ideas marked, whether the experiment reached Giải thích, and the
// "Thí nghiệm để dành" mark (`SavedExperimentStore`). Predictions, observations, Dừng lại nghĩ and
// the grown-up box are never saved (D5, D6).

/// Where the home experiment stands (designer 02/12: four stages in one folder card).
public enum ExperimentStage: Hashable, Sendable {
    case prepare
    case predict
    /// Step `index` (0-based) of `HomeExperiment.steps`.
    case doing(Int)
    case observe

    /// 1…4, as the folder tab prints it ("1 · Chuẩn bị").
    public var number: Int {
        switch self {
        case .prepare: 1
        case .predict: 2
        case .doing: 3
        case .observe: 4
        }
    }

    /// "Làm sau" is offered in the first three stages, not in Quan sát (D5).
    public var offersLater: Bool { self != .observe }
}

/// The page shown in Đọc (SK-101 D1, D2): paragraphs in order, Dừng lại nghĩ after paragraph
/// `after_paragraph`, then Từ vựng (the lesson's `word_list`).
public enum ReadPage: Hashable, Sendable {
    case paragraph(Int)
    case stop
    case words
}

extension LessonSession {
    // MARK: Đọc

    /// The pages of Đọc in order. A `stop_and_think` whose `after_paragraph` falls outside
    /// 1 … paragraphs − 1 is left out (validate refuses it; the app does not crash on it).
    public var readPages: [ReadPage] {
        guard let read = readPassage else { return [] }
        var pages: [ReadPage] = []
        for index in read.paragraphs.indices {
            pages.append(.paragraph(index))
            if let stop = read.stopAndThink, stop.afterParagraph == index + 1, index + 1 < read.paragraphs.count,
               (2...3).contains(stop.options.count) {
                pages.append(.stop)
            }
        }
        if let list = wordList, !list.termKeys.isEmpty { pages.append(.words) }
        return pages
    }

    /// The vocabulary word a bold word points at.
    public func vocab(_ key: String) -> VocabTerm? {
        lesson.vocab.first { $0.key == key }
    }

    /// Dừng lại nghĩ: the child's pick, shown with the "Đã chọn" seal; not scored, not saved.
    public func chooseThink(_ key: String) {
        readThinkChoice = key
    }

    // MARK: Thí nghiệm

    /// Turns the "Em làm cùng người lớn" box (required before the experiment starts; asked again
    /// each time the experiment opens).
    public func toggleExperimentAdult() {
        experimentAdultChecked.toggle()
    }

    public func choosePrediction(_ key: String) {
        experimentPrediction = key
    }

    /// Quan sát: the child's pick opens Giải thích; reaching it earns `xp_experiment` and clears
    /// the "Thí nghiệm để dành" mark.
    public func chooseObservation(_ key: String) {
        experimentObservation = key
        guard progress.experimentDone != true else { return }
        progress.experimentDone = true
        savedExperiments?.clear(lessonId: lesson.id, childId: context.childId)
        save()
    }

    /// Whether the main button of the stage goes on (the grown-up box; a prediction; an
    /// observation). A step page always goes on.
    public var experimentCanGoOn: Bool {
        switch experimentStage {
        case .prepare: experimentAdultChecked
        case .predict: experimentPrediction != nil
        case .doing: true
        case .observe: experimentObservation != nil
        }
    }

    /// The main button: the next stage or step; after Giải thích, the quiz.
    public func experimentNext() {
        guard let experiment, experimentCanGoOn else { return }
        switch experimentStage {
        case .prepare: experimentStage = .predict
        case .predict: experimentStage = experiment.steps.isEmpty ? .observe : .doing(0)
        case .doing(let index):
            experimentStage = index + 1 < experiment.steps.count ? .doing(index + 1) : .observe
        case .observe:
            advance()
        }
    }

    /// "Bước trước" on a step page (the first step goes back to Dự đoán).
    public func experimentBack() {
        switch experimentStage {
        case .doing(let index): experimentStage = index > 0 ? .doing(index - 1) : .predict
        case .predict: experimentStage = .prepare
        case .prepare, .observe: break
        }
    }

    /// "Làm sau" (D5): straight to the quiz, nothing lost, no question asked; the lesson card
    /// shows "Thí nghiệm để dành" (on this device only).
    public func experimentLater() {
        guard step == .experiment, experimentStage.offersLater else { return }
        if progress.experimentDone != true {
            savedExperiments?.mark(lessonId: lesson.id, childId: context.childId)
        }
        advance()
    }

    /// The experiment starts again from Chuẩn bị each time it opens (the box asked again).
    func openExperiment() {
        experimentStage = .prepare
        experimentAdultChecked = false
        experimentPrediction = nil
        experimentObservation = nil
    }

    /// The device-only file of "Thí nghiệm để dành" next to the attempts; `nil` without a store.
    var savedExperiments: SavedExperimentStore? {
        attemptDirectory.map { SavedExperimentStore(directory: $0) }
    }

    // MARK: Câu hỏi mở

    /// The child opened "Xem câu trả lời mẫu" in this attempt.
    public var openRevealed: Bool { progress.openResponseRevealed == true }

    public func revealOpenAnswer() {
        guard step == .openResponse, !openRevealed else { return }
        progress.openResponseRevealed = true
        progress.openResponsePoints = openChecked.count
        save()
    }

    /// Marks or unmarks an idea of the model answer (self-check, not scored).
    public func toggleOpenPoint(_ key: String) {
        guard openRevealed, let open = openResponse, open.points.contains(where: { $0.key == key }) else { return }
        if openChecked.contains(key) { openChecked.remove(key) } else { openChecked.insert(key) }
        progress.openResponsePoints = openChecked.count
        save()
    }

    /// The chip of the model answer ("+10 XP"): `xp_open_response`; `nil` when the rules give none.
    public var openResponseXP: Int? {
        guard !isExplorer, rules.xp.openResponse > 0 else { return nil }
        return rules.xp.openResponse
    }

    /// What Tổng kết and the XP count of the open question; `nil` without one.
    public var openResponseOutcome: OpenResponseOutcome? {
        guard let open = openResponse, steps.contains(.openResponse) else { return nil }
        return OpenResponseOutcome(
            revealed: openRevealed, pointsChecked: min(progress.openResponsePoints ?? 0, open.points.count),
            pointsTotal: open.points.count
        )
    }

    /// XP of the attempt (SK-101 `compute_xp`): the open question and the experiment add their
    /// fixed effort XP; an input the engine refuses keeps the B4.4 parts only (logged).
    func lessonXP(score: LessonScore) -> XPAward {
        if isExplorer { return XPAward(correct: 0, gameComplete: 0, lessonComplete: 0) }
        switch computeLessonXP(
            score: score, gameCompleted: progress.playCompleted, openResponse: openResponseOutcome,
            experimentDone: progress.experimentDone == true && steps.contains(.experiment), rules: rules.xp
        ) {
        case .success(let award):
            return award
        case .failure(let error):
            log.error("open question XP refused: \(error.code, privacy: .public)")
            return computeXP(score: score, gameCompleted: progress.playCompleted, rules: rules.xp)
        }
    }
}

/// "Thí nghiệm để dành" (SK-101 D5): the lessons whose home experiment the child put off with
/// "Làm sau", per child, in `saved_experiments.json` beside the attempts. Only on this device: not
/// synced, no notification. Cleared once the experiment reaches Giải thích.
public struct SavedExperimentStore: Sendable {
    public static let fileName = "saved_experiments.json"
    public let url: URL
    private static let log = Logger(subsystem: "vn.sciencekids.app", category: "lesson")

    public init(directory: URL) {
        url = directory.appendingPathComponent(Self.fileName)
    }

    public func isSaved(lessonId: UUID, childId: UUID) -> Bool {
        load()[childId.uuidString.lowercased()]?.contains(lessonId.uuidString.lowercased()) == true
    }

    /// Every lesson of the child with an experiment put off.
    public func lessons(childId: UUID) -> Set<UUID> {
        Set((load()[childId.uuidString.lowercased()] ?? []).compactMap(UUID.init(uuidString:)))
    }

    public func mark(lessonId: UUID, childId: UUID) {
        update(childId: childId) { $0.insert(lessonId.uuidString.lowercased()) }
    }

    public func clear(lessonId: UUID, childId: UUID) {
        update(childId: childId) { $0.remove(lessonId.uuidString.lowercased()) }
    }

    private func update(childId: UUID, _ change: (inout Set<String>) -> Void) {
        var all = load()
        let child = childId.uuidString.lowercased()
        var lessons = Set(all[child] ?? [])
        let before = lessons
        change(&lessons)
        guard lessons != before else { return }
        all[child] = lessons.isEmpty ? nil : lessons.sorted()
        do {
            try FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
            let encoder = JSONEncoder()
            encoder.outputFormatting = [.sortedKeys]
            try encoder.encode(all).write(to: url, options: .atomic)
        } catch {
            Self.log.error("saved experiments not written: \(error.localizedDescription, privacy: .public)")
        }
    }

    private func load() -> [String: [String]] {
        guard let data = try? Data(contentsOf: url) else { return [:] }
        return (try? JSONDecoder().decode([String: [String]].self, from: data)) ?? [:]
    }
}
