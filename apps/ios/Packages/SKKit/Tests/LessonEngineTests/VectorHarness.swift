import Foundation
@testable import LessonEngine

/// Reads `packages/content-schema/test-vectors/` straight from the repo, as its README says:
/// SwiftPM cannot declare resources outside the package, so walk up from `#filePath`.
enum TestVectors {
    static let directory: URL = {
        var dir = URL(fileURLWithPath: #filePath).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent("packages/content-schema/test-vectors")
            if FileManager.default.fileExists(atPath: candidate.appendingPathComponent("vector.schema.json").path) {
                return candidate
            }
            dir.deleteLastPathComponent()
        }
        fatalError("packages/content-schema/test-vectors not found above \(#filePath)")
    }()

    static func data(_ suite: String) throws -> Data {
        try Data(contentsOf: directory.appendingPathComponent("\(suite).json"))
    }
}

/// One vector file, kept as JSON so tests can edit a copy in memory.
struct VectorSuite {
    let name: String
    var file: [String: JSONValue]

    static func load(_ name: String) throws -> VectorSuite {
        guard let file = try JSONValue.parse(TestVectors.data(name)).object else {
            throw HarnessError("\(name).json is not an object")
        }
        return VectorSuite(name: name, file: file)
    }

    var defaultRules: [String: JSONValue] {
        get { file["default_rules"]?.object ?? [:] }
        set { file["default_rules"] = .object(newValue) }
    }

    var cases: [[String: JSONValue]] {
        get { file["cases"]?.array?.compactMap(\.object) ?? [] }
        set { file["cases"] = .array(newValue.map(JSONValue.object)) }
    }

    /// Edits the case with `id` in this in-memory copy.
    mutating func editCase(_ id: String, _ edit: (inout [String: JSONValue]) -> Void) {
        cases = cases.map { item in
            guard item["id"]?.string == id else { return item }
            var copy = item
            edit(&copy)
            return copy
        }
    }
}

struct HarnessError: Error, CustomStringConvertible {
    let description: String
    init(_ description: String) { self.description = description }
}

struct CaseOutcome {
    let id: String
    let status: String
    let passed: Bool
    /// Why it failed: expected vs actual, or an input the harness could not read.
    let detail: String
}

struct SuiteReport {
    let suite: String
    let outcomes: [CaseOutcome]

    var total: Int { outcomes.count }
    var passed: Int { outcomes.filter(\.passed).count }
    var failedIDs: [String] { outcomes.filter { !$0.passed }.map(\.id) }

    func total(status: String) -> Int { outcomes.filter { $0.status == status }.count }
    func passed(status: String) -> Int { outcomes.filter { $0.status == status && $0.passed }.count }

    var summary: String {
        "\(suite): \(passed)/\(total) pass · confirmed \(passed(status: "confirmed"))/\(total(status: "confirmed"))"
            + " · proposed \(passed(status: "proposed"))/\(total(status: "proposed"))"
    }
}

/// Runs vector cases through LessonEngine, following the harness steps of test-vectors/README.md:
/// 1. rules = `default_rules` shallow-merged with `case.rules`;
/// 2. call the function with the `input` fields (plus rules);
/// 3. compare with `expected` exactly; errors are `{"error": "<code>"}`;
/// 4. `description`, `status`, `decision`, `derived` are ignored (`proposed` cases run too).
enum Harness {
    static func run(_ suite: VectorSuite) -> SuiteReport {
        let defaults = suite.defaultRules
        let outcomes = suite.cases.map { item in run(item, suite: suite.name, defaultRules: defaults) }
        return SuiteReport(suite: suite.name, outcomes: outcomes)
    }

    static func run(_ item: [String: JSONValue], suite: String, defaultRules: [String: JSONValue]) -> CaseOutcome {
        let id = item["id"]?.string ?? "<no id>"
        let status = item["status"]?.string ?? "<no status>"
        do {
            guard let input = item["input"]?.object, let expected = item["expected"] else {
                throw HarnessError("case has no input or expected")
            }
            let rules = JSONValue.object(defaultRules.merging(item["rules"]?.object ?? [:]) { $1 })
            let actual = try evaluate(suite: suite, input: input, rules: rules)
            let passed = actual == expected
            return CaseOutcome(
                id: id, status: status, passed: passed,
                detail: passed ? "" : "expected \(expected), got \(actual)"
            )
        } catch {
            return CaseOutcome(id: id, status: status, passed: false, detail: "harness: \(error)")
        }
    }

    static func evaluate(suite: String, input: [String: JSONValue], rules: JSONValue) throws -> JSONValue {
        switch suite {
        case "item-scoring":
            let item = try scoringItem(try field("item", in: input))
            let tries = try field("tries", in: input).decode([Try].self)
            return json(scoreItem(item: item, tries: tries, rules: try rules.decode(Rules.self)))
        case "lesson-score":
            let quiz = try field("quiz_results", in: input).decode([ItemResult].self)
            let warmup = try field("warmup_results", in: input).decode([ItemResult].self)
            return json(scoreLesson(quizResults: quiz, warmupResults: warmup))
        case "stars":
            let attempts = try (field("attempts", in: input).array ?? []).map(attempt)
            return json(computeStars(attempts: attempts, rules: try rules.decode(Rules.self)))
        case "sort-into-groups":
            let block = try sortRules(try field("block", in: input))
            let placed = try placements(try field("placed", in: input))
            let heldValue = try field("held", in: input)
            let held: String? = heldValue == .null ? nil : heldValue.string
            if heldValue != .null, held == nil { throw HarnessError("held is neither a key nor null") }
            let actions = try (field("actions", in: input).array ?? []).map(sortAction)
            return json(sortIntoGroups(block: block, placed: placed, held: held, actions: actions, rules: try rules.decode(Rules.self)))
        case "arrange-board":
            let block = try arrangeRules(try field("block", in: input))
            guard let placedObject = try field("placed", in: input).object else { throw HarnessError("placed is not an object") }
            let placed = try placedObject.mapValues { value in
                guard let card = value.string else { throw HarnessError("placed value is not a card key: \(value)") }
                return card
            }
            let actions = try (field("actions", in: input).array ?? []).map(arrangeAction)
            return json(arrangeBoard(block: block, placed: placed, actions: actions, rules: try rules.decode(Rules.self)))
        case "arrange-board-scoring":
            let block = try arrangeRules(try field("block", in: input))
            let actions = try (field("actions", in: input).array ?? []).map(arrangeAction)
            return arrangeQuizScore(block: block, actions: actions, rules: try rules.decode(Rules.self))
        case "lesson-xp":
            // SK-101: `compute_xp(score, game_completed, open_response, experiment_done, rules)`.
            guard let scoreObject = try field("score", in: input).object,
                  let correct = scoreObject["correct"]?.int, let max = scoreObject["max"]?.int,
                  let completed = scoreObject["completed"]?.bool
            else { throw HarnessError("score is not {correct, max, completed}") }
            guard let game = try field("game_completed", in: input).bool else { throw HarnessError("game_completed is not a bool") }
            let openValue = try field("open_response", in: input)
            var open: OpenResponseOutcome?
            if openValue != .null {
                guard let object = openValue.object, let revealed = object["revealed"]?.bool,
                      let checked = object["points_checked"]?.int, let total = object["points_total"]?.int
                else { throw HarnessError("open_response is neither null nor {revealed, points_checked, points_total}") }
                open = OpenResponseOutcome(revealed: revealed, pointsChecked: checked, pointsTotal: total)
            }
            // SK-101 Q2: the home experiment reached Giải thích (`xp_experiment`).
            guard let experimentDone = try field("experiment_done", in: input).bool else { throw HarnessError("experiment_done is not a bool") }
            let score = LessonScore(correct: correct, max: max, completed: completed)
            switch computeLessonXP(score: score, gameCompleted: game, openResponse: open, experimentDone: experimentDone,
                                   rules: try rules.decode(XPRules.self)) {
            case .success(let award):
                return .object([
                    "correct": .number(Double(award.correct)),
                    "game_complete": .number(Double(award.gameComplete)),
                    "lesson_complete": .number(Double(award.lessonComplete)),
                    "open_response": .number(Double(award.openResponse)),
                    "experiment": .number(Double(award.experiment)),
                    "total": .number(Double(award.total)),
                ])
            case .failure(let error):
                return .object(["error": .string(error.code)])
            }
        case "streak":
            let dates = try strings(try field("studied_dates", in: input)).map(localDate)
            let today = try localDate(try field("today", in: input).string ?? "")
            return json(computeStreak(studiedDates: dates, today: today, rules: try rules.decode(StreakRules.self)))
        case "local-date":
            guard let text = try field("completed_at", in: input).string, let instant = parseInstant(text) else {
                throw HarnessError("completed_at is not an ISO 8601 instant")
            }
            guard let zone = try field("timezone", in: input).string else { throw HarnessError("timezone missing") }
            switch LessonEngine.localDate(at: instant, timeZone: zone) {
            case .success(let date): return .string(date.description)
            case .failure(let error): return .object(["error": .string(error.code)])
            }
        default:
            throw HarnessError("no engine function for suite \(suite)")
        }
    }

    /// `score_arrange_item(block, actions, rules)` (SK-080, the two tiers of an `arrange_board`
    /// question joined the way `ArrangeSession.arrangeQuizMove` joins them): the board starts
    /// empty; every check that counts (`tries` goes up) turns the board as it was at that check
    /// into one `Try.board`; the board must end `done`, then `scoreItem` scores the tries.
    /// Errors of the board tier pass through; `board_not_done` when it never finished.
    static func arrangeQuizScore(block: ArrangeRules, actions: [ArrangeAction], rules: Rules) -> JSONValue {
        func error(_ code: String) -> JSONValue { .object(["error": .string(code)]) }
        var replayed: [ArrangeAction] = []
        var state: ArrangeState
        switch arrangeBoard(block: block, placed: [:], actions: [], rules: rules) {
        case .success(let start): state = start
        case .failure(let failure): return error(failure.code)
        }
        var tries: [Try] = []
        for action in actions {
            replayed.append(action)
            switch arrangeBoard(block: block, placed: [:], actions: replayed, rules: rules) {
            case .success(let next):
                if action == .check, next.tries > state.tries { tries.append(.board(state.answer)) }
                state = next
            case .failure(let failure): return error(failure.code)
            }
        }
        guard state.done else { return error("board_not_done") }
        let answer = Dictionary(block.slots.map { ($0.key, $0.answer) }, uniquingKeysWith: { $1 })
        let score = json(scoreItem(item: .arrangeBoard(answer: answer), tries: tries, rules: rules))
        guard case .object(var fields) = score, fields["error"] == nil else { return score }
        fields["board_message"] = .string(state.message.code)
        fields["board_tries"] = .number(Double(state.tries))
        return .object(fields)
    }

    // MARK: Input: vector JSON → engine types

    static func field(_ key: String, in object: [String: JSONValue]) throws -> JSONValue {
        guard let value = object[key] else { throw HarnessError("input.\(key) missing") }
        return value
    }

    static func scoringItem(_ value: JSONValue) throws -> ScoringItem {
        guard let item = value.object, let format = item["format"]?.string else {
            throw HarnessError("item has no format")
        }
        func keys(_ key: String) throws -> [String] {
            guard let array = item[key]?.array else { throw HarnessError("item.\(key) missing") }
            return try array.map { element in
                if let text = element.string { return text }
                if let text = element["key"]?.string { return text }
                throw HarnessError("item.\(key) has an element without key")
            }
        }
        func options() throws -> [ScoringOption] {
            guard let array = item["options"]?.array else { throw HarnessError("item.options missing") }
            return try array.map { option in
                guard let key = option["key"]?.string, let correct = option["correct"]?.bool else {
                    throw HarnessError("option without key or correct")
                }
                return ScoringOption(key: key, correct: correct)
            }
        }
        switch format {
        case "single_choice": return .singleChoice(options: try options())
        case "multi_choice": return .multiChoice(options: try options())
        case "picture_bar_chart": return .pictureBarChart(options: try options())
        case "true_false":
            guard let answer = item["answer"]?.bool else { throw HarnessError("true_false without answer") }
            return .trueFalse(answer: answer)
        case "fill_blank_bank": return .fillBlankBank(bank: try keys("bank"), answers: try keys("answers"))
        case "order_sequence": return .orderSequence(items: try keys("items"), answer: try keys("answer"))
        default: throw HarnessError("unknown format \(format)")
        }
    }

    static func strings(_ value: JSONValue) throws -> [String] {
        guard let array = value.array else { throw HarnessError("expected an array of keys, got \(value)") }
        return try array.map { element in
            guard let text = element.string else { throw HarnessError("expected a key, got \(element)") }
            return text
        }
    }

    /// `input.block` of `sort-into-groups`: `groups[].key`, `items[].key/group` (SK-071).
    static func sortRules(_ value: JSONValue) throws -> SortRules {
        guard let block = value.object, let groups = block["groups"]?.array, let items = block["items"]?.array else {
            throw HarnessError("block misses groups or items")
        }
        return SortRules(
            groups: try groups.map { group in
                guard let key = group["key"]?.string else { throw HarnessError("group without key") }
                return key
            },
            items: try items.map { item in
                guard let key = item["key"]?.string, let group = item["group"]?.string else {
                    throw HarnessError("item without key or group")
                }
                return SortRules.Item(key: key, group: group)
            }
        )
    }

    static func placements(_ value: JSONValue) throws -> [SortPlacement] {
        guard let array = value.array else { throw HarnessError("placed is not an array") }
        return try array.map { element in
            guard let item = element["item"]?.string, let group = element["group"]?.string else {
                throw HarnessError("placement without item or group: \(element)")
            }
            return SortPlacement(item: item, group: group)
        }
    }

    /// `{"pick": k}`, `{"basket": g}` or `{"drag": k, "to": g | null}`; anything else (a "remove"
    /// move, say) is refused: the vector never has one.
    static func sortAction(_ value: JSONValue) throws -> SortAction {
        guard let object = value.object, object.count <= 2 else { throw HarnessError("bad action \(value)") }
        if object.count == 1, let item = object["pick"]?.string { return .pick(item) }
        if object.count == 1, let group = object["basket"]?.string { return .basket(group) }
        if let item = object["drag"]?.string, let to = object["to"] {
            if to == .null { return .drag(item, to: nil) }
            if let group = to.string { return .drag(item, to: group) }
        }
        throw HarnessError("bad action \(value)")
    }

    /// `input.block` of `arrange-board`: `layout`, `slots[].key/answer`, `cards[].key`, `fixed[]`
    /// (missing = none), `arrows[].from/to` (SK-080).
    static func arrangeRules(_ value: JSONValue) throws -> ArrangeRules {
        guard let block = value.object, let layout = block["layout"]?.string,
              let slots = block["slots"]?.array, let cards = block["cards"]?.array else {
            throw HarnessError("block misses layout, slots or cards")
        }
        return ArrangeRules(
            layout: layout,
            slots: try slots.map { slot in
                guard let key = slot["key"]?.string, let answer = slot["answer"]?.string else { throw HarnessError("slot without key or answer") }
                return ArrangeRules.Slot(key: key, answer: answer)
            },
            cards: try cards.map { card in
                guard let key = card["key"]?.string else { throw HarnessError("card without key") }
                return key
            },
            fixed: try block["fixed"].map(strings) ?? [],
            arrows: try (block["arrows"]?.array ?? []).map { arrow in
                guard let from = arrow["from"]?.string, let to = arrow["to"]?.string else { throw HarnessError("arrow without from or to") }
                return (from, to)
            }
        )
    }

    /// `{"card": k}`, `{"card": k, "to": s}`, `{"take": s}` or `{"check": true}`.
    static func arrangeAction(_ value: JSONValue) throws -> ArrangeAction {
        guard let object = value.object else { throw HarnessError("bad action \(value)") }
        if object.count == 1, let card = object["card"]?.string { return .card(card) }
        if object.count == 2, let card = object["card"]?.string, let to = object["to"]?.string { return .place(card, to: to) }
        if object.count == 1, let slot = object["take"]?.string { return .take(slot) }
        if object.count == 1, object["check"]?.bool == true { return .check }
        throw HarnessError("bad action \(value)")
    }

    static func attempt(_ value: JSONValue) throws -> LessonAttempt {
        guard let object = value.object,
              let id = object["attempt_id"]?.string,
              let completed = object["completed"]?.bool,
              let correct = object["correct"]?.int,
              let max = object["max"]?.int
        else { throw HarnessError("attempt \(value) misses a field") }
        var completion: LessonAttempt.Completion?
        if completed {
            guard let at = object["completed_at"]?.string.flatMap(parseInstant),
                  let local = object["local_date"]?.string.flatMap(LocalDate.init)
            else { throw HarnessError("completed attempt \(id) without completed_at or local_date") }
            completion = .init(at: at, localDate: local)
        }
        return LessonAttempt(attemptId: id, completion: completion, correct: correct, max: max)
    }

    static func localDate(_ text: String) throws -> LocalDate {
        guard let date = LocalDate(text) else { throw HarnessError("not a YYYY-MM-DD date: \(text)") }
        return date
    }

    /// ISO 8601 with `Z`, with or without fractional seconds.
    static func parseInstant(_ text: String) -> Date? {
        let plain = ISO8601DateFormatter()
        plain.formatOptions = [.withInternetDateTime]
        if let date = plain.date(from: text) { return date }
        let fractional = ISO8601DateFormatter()
        fractional.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return fractional.date(from: text)
    }

    // MARK: Output: engine types → vector JSON

    static func json(_ streak: StreakResult) -> JSONValue {
        .object([
            "studied_days": .number(Double(streak.studiedDays)),
            "chain_start": streak.chainStart.map { .string($0.description) } ?? .null,
            "rest_days": .array(streak.restDays.map { .string($0.description) }),
        ])
    }

    static func json(_ result: Result<ItemScore, ScoringError>) -> JSONValue {
        switch result {
        case .success(let score):
            .object([
                "points": .number(Double(score.points)),
                "try_results": .array(score.tryResults.map(JSONValue.bool)),
                "final_correct": .bool(score.finalCorrect),
                "tries_used": .number(Double(score.triesUsed)),
            ])
        case .failure(let error): .object(["error": .string(error.code)])
        }
    }

    static func json(_ result: Result<LessonScore, ScoringError>) -> JSONValue {
        switch result {
        case .success(let score):
            .object([
                "correct": .number(Double(score.correct)),
                "max": .number(Double(score.max)),
                "completed": .bool(score.completed),
            ])
        case .failure(let error): .object(["error": .string(error.code)])
        }
    }

    static func json(_ result: Result<SortState, SortError>) -> JSONValue {
        switch result {
        case .success(let state):
            .object([
                "placed": .array(state.placed.map { .object(["item": .string($0.item), "group": .string($0.group)]) }),
                "held": state.held.map(JSONValue.string) ?? .null,
                "wrong_counts": .object(Dictionary(uniqueKeysWithValues: state.wrongCounts.map { ($0.item, JSONValue.number(Double($0.count))) })),
                "hinted": .array(state.hinted.map(JSONValue.string)),
                "done": .bool(state.done),
                "message": .string(state.message.code),
            ].merging(state.mode == .oneGroupAtATime ? ["current_group": state.currentGroup.map(JSONValue.string) ?? .null] : [:]) { $1 })
        case .failure(let error): .object(["error": .string(error.code)])
        }
    }

    static func json(_ result: Result<ArrangeState, ArrangeError>) -> JSONValue {
        switch result {
        case .success(let state):
            .object([
                "placed": .object(Dictionary(uniqueKeysWithValues: state.placed.map { ($0.slot, JSONValue.string($0.card)) })),
                "locked": .array(state.locked.map(JSONValue.string)),
                "wrong_counts": .object(Dictionary(uniqueKeysWithValues: state.wrongCounts.map { ($0.card, JSONValue.number(Double($0.count))) })),
                "hinted": .array(state.hinted.map(JSONValue.string)),
                "tries": .number(Double(state.tries)),
                "done": .bool(state.done),
                "message": .string(state.message.code),
            ])
        case .failure(let error): .object(["error": .string(error.code)])
        }
    }

    static func json(_ result: StarsResult) -> JSONValue {
        .object([
            "stars": .number(Double(result.stars)),
            "first_pass_date": result.firstPassDate.map { .string($0.description) } ?? .null,
            "mastered_date": result.masteredDate.map { .string($0.description) } ?? .null,
        ])
    }
}
