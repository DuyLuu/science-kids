import Foundation
import XCTest

/// The sample lesson and the rules, read from the repo through `#filePath`: the built pack the app
/// embeds (`content/.build/pack`) and `content/rules.json`. The tests take the right and wrong
/// answers and the expected texts from here, so no lesson text is written in the tests either.
///
/// SK-062: the sample lesson is Discoverer #1 lesson 1, *Đất và nước trên Trái Đất*
/// (`content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md`). Until then it was lesson
/// 1 of Ăn uống lành mạnh, read from the schema fixture; that topic left the syllabus and its content
/// is archived, so the app no longer shows it. The schema fixture is not in the pack: the lesson is
/// read from the pack, and the tests need the pack built (as `SK047FlowUITests`).
///
/// SK-035 (tester 10/11 #1): the tests open this lesson through its topic (`open(in:)`), where the
/// syllabus (`content/syllabus.json`) puts it. "Học tiếp" on Home opens the first written lesson
/// of the journey, which may move as content is written.
struct LessonFixture {
    /// Id of the sample lesson (front matter `id` of its markdown file).
    static let lessonID = "87429abc-33e3-403c-a228-4d4510da6e53"

    struct Question {
        let key: String
        let format: String
        /// Keys (choices, bank words) or `"true"` / `"false"` that answer it right.
        let right: [String]
        /// Two different wrong answers, for two wrong tries.
        let wrongs: [[String]]
        /// Every choice key in the content's order (single and multi choice).
        let options: [String]
        let hintEN: String
        let hintVI: String
        /// What the slip prints (EN) after the first wrong try (`wrongs[0]`) with a try left: the
        /// `feedback` of what it picked when the content has one, else the hint (A2 point 4, SK-044).
        let retryEN: String
        let explanationWrongEN: String
        /// SK-214: the question's own `instruction` (EN), "" without one.
        let instructionEN: String
        /// How many strings the question says by itself (`LessonSpeech.questionSpoken`):
        /// instruction, prompt, and the sentence of a fill-in or the statement of a true/false.
        let spokenCount: Int
    }

    let warmup: [Question]
    let quiz: [Question]
    /// Keys of the explore groups.
    let exploreGroups: [String]
    /// SK-078: whether the lesson has a `play` key (the sample lesson's tray left the pack: no).
    let hasPlay: Bool
    /// SK-079 (29/11 pack `63dac8bca3f4`): the cards of its baskets and their basket (the sample
    /// lesson has baskets again); empty without `sort_into_groups`.
    let sortCards: [(key: String, group: String)]
    let xpPerCorrect: Int
    let xpLessonComplete: Int
    let xpGameComplete: Int
    let passNum: Int
    let passDen: Int
    /// The syllabus topic that holds the lesson (`new-earth-surface`) and its number there (1).
    let topicKey: String
    let lessonNumber: Int
    /// The pack topic's title and big question, EN and VI (Topic screen), and the lesson's title.
    let topicTitleEN: String
    let topicTitleVI: String
    let topicQuestionEN: String
    let topicQuestionVI: String
    let lessonTitleVI: String

    static func load(file: String = #filePath) throws -> LessonFixture {
        let packTopics = try find("content/.build/pack/topics", from: file)
        let rulesURL = try find("content/rules.json", from: file)
        let (topic, lesson) = try packLesson(id: lessonID, in: packTopics)
        let rules = try object(Data(contentsOf: rulesURL))
        let syllabus = try object(Data(contentsOf: try find("content/syllabus.json", from: file)))
        var place: (topic: String, number: Int)?
        for group in syllabus["groups"] as? [[String: Any]] ?? [] {
            for topic in group["topics"] as? [[String: Any]] ?? [] {
                for entry in topic["lessons"] as? [[String: Any]] ?? []
                where (entry["lesson_id"] as? String)?.lowercased() == lessonID {
                    place = (topic["key"] as? String ?? "", entry["number"] as? Int ?? 0)
                }
            }
        }
        guard let place else {
            throw NSError(domain: "LessonFixture", code: 2, userInfo: [NSLocalizedDescriptionKey: "lesson \(lessonID) is in no topic of content/syllabus.json"])
        }
        let discoverer = rules["discoverer"] as? [String: Any] ?? [:]
        let explore = (lesson["learn"] as? [[String: Any]] ?? []).first { $0["type"] as? String == "explore_groups" }
        let threshold = discoverer["pass_threshold"] as? [String: Any] ?? [:]
        return LessonFixture(
            warmup: (lesson["warmup"] as? [[String: Any]] ?? []).map(question),
            quiz: (lesson["quiz"] as? [[String: Any]] ?? []).map(question),
            exploreGroups: (explore?["groups"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String },
            hasPlay: lesson["play"] != nil && !(lesson["play"] is NSNull),
            sortCards: sortCards(of: lesson),
            xpPerCorrect: discoverer["xp_per_correct"] as? Int ?? 0,
            xpLessonComplete: discoverer["xp_lesson_complete"] as? Int ?? 0,
            xpGameComplete: discoverer["xp_game_complete"] as? Int ?? 0,
            passNum: threshold["num"] as? Int ?? 0,
            passDen: threshold["den"] as? Int ?? 1,
            topicKey: place.topic,
            lessonNumber: place.number,
            topicTitleEN: en(topic["title"]),
            topicTitleVI: vi(topic["title"]),
            topicQuestionEN: en(topic["question"]),
            topicQuestionVI: vi(topic["question"]),
            lessonTitleVI: vi(lesson["title"])
        )
    }

    /// The topic and the lesson `id` of the pack's `pack.json` files.
    private static func packLesson(id: String, in topics: URL) throws -> (topic: [String: Any], lesson: [String: Any]) {
        guard let enumerator = FileManager.default.enumerator(at: topics, includingPropertiesForKeys: nil) else {
            throw NSError(domain: "LessonFixture", code: 3, userInfo: [NSLocalizedDescriptionKey: "cannot read \(topics.path)"])
        }
        for case let url as URL in enumerator where url.lastPathComponent == "pack.json" {
            let pack = try object(Data(contentsOf: url))
            for lesson in pack["lessons"] as? [[String: Any]] ?? [] where (lesson["id"] as? String)?.lowercased() == id {
                return (pack["topic"] as? [String: Any] ?? [:], lesson)
            }
        }
        throw NSError(domain: "LessonFixture", code: 4, userInfo: [NSLocalizedDescriptionKey: "lesson \(id) is in no pack.json under \(topics.path): build the pack first"])
    }

    private static func sortCards(of lesson: [String: Any]) -> [(key: String, group: String)] {
        guard let play = lesson["play"] as? [String: Any], play["type"] as? String == "sort_into_groups" else { return [] }
        return (play["items"] as? [[String: Any]] ?? []).map { ($0["key"] as? String ?? "", $0["group"] as? String ?? "") }
    }

    private static func en(_ spoken: Any?) -> String { (spoken as? [String: Any])?["en"] as? String ?? "" }
    private static func vi(_ spoken: Any?) -> String { (spoken as? [String: Any])?["vi"] as? String ?? "" }

    private static func question(_ item: [String: Any]) -> Question {
        let format = item["format"] as? String ?? ""
        let options = item["options"] as? [[String: Any]] ?? []
        let rightOptions = options.filter { $0["correct"] as? Bool == true }.compactMap { $0["key"] as? String }
        let wrongOptions = options.filter { $0["correct"] as? Bool == false }.compactMap { $0["key"] as? String }
        let bank = item["bank"] as? [[String: Any]] ?? []
        var right: [String] = []
        var wrongs: [[String]] = []
        switch format {
        case "single_choice":
            right = Array(rightOptions.prefix(1))
            wrongs = wrongOptions.prefix(2).map { [$0] }
        case "multi_choice":
            right = rightOptions
            // Try 1: one wrong option alone; try 2: that option and another wrong one (still wrong).
            wrongs = [Array(wrongOptions.prefix(1)), Array(wrongOptions.prefix(2))]
        case "true_false":
            let answer = item["answer"] as? Bool ?? false
            right = [String(answer)]
            wrongs = [[String(!answer)], [String(!answer)]]
        case "fill_blank_bank":
            right = item["answers"] as? [String] ?? []
            wrongs = bank.compactMap { $0["key"] as? String }.filter { !right.contains($0) }.prefix(2).map { [$0] }
        default:
            break
        }
        // `LessonSpeech.feedback`: the first wrong option (or bank word) of the try that has one.
        let firstTry = Set(wrongs.first ?? [])
        let feedback: Any? = switch format {
        case "single_choice", "multi_choice":
            options.first { firstTry.contains($0["key"] as? String ?? "") && $0["correct"] as? Bool == false && $0["feedback"] != nil }?["feedback"]
        case "fill_blank_bank":
            bank.first { firstTry.contains($0["key"] as? String ?? "") && $0["feedback"] != nil }?["feedback"]
        default:
            nil
        }
        var spoken = item["instruction"] == nil ? 0 : 1
        switch format {
        case "fill_blank_bank": spoken += 2
        case "true_false": spoken += item["statement"] == nil ? 1 : 2
        default: spoken += 1
        }
        let hint = item["hint"] as? [String: Any] ?? [:]
        let retry = en(feedback)
        return Question(
            key: item["key"] as? String ?? "", format: format, right: right, wrongs: wrongs,
            options: options.compactMap { $0["key"] as? String },
            hintEN: hint["en"] as? String ?? "", hintVI: hint["vi"] as? String ?? "",
            retryEN: retry.isEmpty ? hint["en"] as? String ?? "" : retry,
            explanationWrongEN: en(item["explanation_wrong"]),
            instructionEN: en(item["instruction"]),
            spokenCount: spoken
        )
    }

    private static func object(_ data: Data) throws -> [String: Any] {
        try JSONSerialization.jsonObject(with: data) as? [String: Any] ?? [:]
    }

    private static func find(_ relative: String, from file: String) throws -> URL {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/" {
            let candidate = dir.appendingPathComponent(relative)
            if FileManager.default.fileExists(atPath: candidate.path) { return candidate }
            dir.deleteLastPathComponent()
        }
        throw NSError(domain: "LessonFixture", code: 1, userInfo: [NSLocalizedDescriptionKey: "\(relative) not found above \(file)"])
    }
}

extension LessonFixture {
    /// Opens the fixture's lesson from Home: its topic on the journey (the tap scrolls the map to
    /// it), then its row. `landing` is an element of the screen it should open on: since SK-043
    /// (A2) a Discoverer lesson opens on its first Khởi động question, whose header carries
    /// `lesson.progress` (no title screen any more); a lesson left half way opens where it
    /// stopped. Leaving the lesson with its close button goes back to the topic, not to Home.
    @MainActor
    func open(in app: XCUIApplication, landing: String = "lesson.progress", file: StaticString = #filePath, line: UInt = #line) {
        let topic = app.buttons["home.topic.\(topicKey)"].firstMatch
        XCTAssertTrue(topic.waitForExistence(timeout: 10), "no topic \(topicKey) on Home", file: file, line: line)
        topic.tap()
        let row = app.buttons["topic.lesson.\(lessonNumber)"].firstMatch
        XCTAssertTrue(row.waitForExistence(timeout: 5), "no lesson \(lessonNumber) in \(topicKey)", file: file, line: line)
        row.tap()
        XCTAssertTrue(
            app.descendants(matching: .any)[landing].firstMatch.waitForExistence(timeout: 5),
            "lesson did not open on \(landing)", file: file, line: line
        )
    }
}

/// The Discoverer lesson screens after SK-043 (A2) and SK-047, for the UI tests written before
/// them (SK-060): the identifiers and the order of the screens, in one place.
///
/// - A question: `lesson.choice.<key>`, `lesson.bank.<key>`, `lesson.tf.<true|false>`; the tap is
///   the answer, except multi choice, which has the arrow-only "Xong" (`lesson.check`).
/// - Wrong with a try left: the folded slip (`lesson.hint`) prints the feedback or the hint; there
///   is no "Thử lại" button, the child just answers again (a tried card cannot be tapped).
/// - Right or out of tries: the result sheet, `lesson.result.explanation`, the XP of a quiz
///   question right on the first try (`lesson.result.xp`) and the arrow `lesson.result.next`.
/// - Học is a picture book: `lesson.learn.page`, the arrow `lesson.explorer.next` turns the pages
///   (each page marks its group seen) and, after the last, goes to Chơi.
/// - After the last quiz question, Tổng kết (two pages), then Thưởng.
@MainActor
enum A2Lesson {
    static func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    /// The identifier of the answer `key` of a question in `format`.
    static func answerID(_ format: String, _ key: String) -> String {
        switch format {
        case "true_false": "lesson.tf.\(key)"
        case "fill_blank_bank": "lesson.bank.\(key)"
        default: "lesson.choice.\(key)"
        }
    }

    /// Taps the answer `keys`; multi choice then "Xong" (`check: false` leaves it chosen only).
    static func answer(_ question: LessonFixture.Question, _ keys: [String], check: Bool = true, in app: XCUIApplication,
                       file: StaticString = #filePath, line: UInt = #line) {
        for key in keys { tap(app, answerID(question.format, key), file: file, line: line) }
        if check, question.format == "multi_choice" {
            // SK-213: after a wrong try the button waits 0.8 s; a tap before that is not taken.
            _ = app.buttons["lesson.check"].firstMatch.wait(for: \.isEnabled, toEqual: true, timeout: 3)
            tap(app, "lesson.check", file: file, line: line)
        }
    }

    /// The result sheet of the question showing (right, or out of tries).
    static func waitResult(_ app: XCUIApplication, _ what: String, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(app.buttons["lesson.result.next"].firstMatch.waitForExistence(timeout: 10),
                      "\(what): no result sheet; on screen: \(screenNow(app))", file: file, line: line)
    }

    /// The result sheet's arrow, then the sheet gone.
    ///
    /// SK-187: once the arrow is taken the sheet leaves at once (the next step has no result
    /// sheet until it is answered), so a sheet still on screen 3 s after the tap means the tap was
    /// lost: SK-186's full run had one, `testLesson3RebuiltAxisToReward` (the sheet of w1 on
    /// screen, its arrow enabled and hittable, the synthesized tap on the arrow's centre, and no
    /// change for 20 s). The arrow is tapped again then (twice at most), each time only if the
    /// sheet is still there, so a slow step can never be skipped.
    static func next(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        tap(app, "lesson.result.next", timeout: 10, file: file, line: line)
        let arrow = app.buttons["lesson.result.next"].firstMatch
        var again = 0
        while again < 2, !arrow.waitForNonExistence(timeout: 3), arrow.exists, arrow.isHittable {
            again += 1
            print("A2Lesson.next: the result sheet is still on screen 3 s after its arrow was tapped; tap \(again + 1) (SK-187)")
            arrow.tap()
        }
    }

    /// SK-078: Học of a lesson without Chơi: turns every page; the last page's arrow (VoiceOver
    /// "Go to the quiz") leaves Học, and no Chơi opens. The caller waits for its quiz screen
    /// (`waitQuiz`, Discoverer; the Explorer quiz has no printed prompt).
    static func learnToQuiz(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        let page = element(app, "lesson.learn.page")
        XCTAssertTrue(page.waitForExistence(timeout: 10), "Học did not open; on screen: \(screenNow(app))", file: file, line: line)
        var turns = 0
        while page.exists, turns < 12 {
            tap(app, "lesson.explorer.next", file: file, line: line)
            turns += 1
            _ = page.waitForNonExistence(timeout: 1)
        }
        XCTAssertFalse(page.exists, "Học did not end after \(turns) pages; on screen: \(screenNow(app))", file: file, line: line)
        XCTAssertFalse(element(app, "lesson.play.message").waitForExistence(timeout: 1),
                       "a lesson without play opened Chơi; on screen: \(screenNow(app))", file: file, line: line)
    }

    /// Học, then the baskets when the lesson has `cards` (every card through its small basket,
    /// `PlayDrag.sortAll`), up to the first quiz question; without cards Học goes to the quiz
    /// (SK-078). The 29/11 pack gave the sample lesson baskets again (SK-079).
    static func learnThroughPlay(_ app: XCUIApplication, cards: [(key: String, group: String)], slug: String,
                                 file: StaticString = #filePath, line: UInt = #line) {
        if cards.isEmpty {
            learnToQuiz(app, file: file, line: line)
        } else {
            learn(app, file: file, line: line)
            PlayDrag.sortAll(app, cards, slug: slug, file: file, line: line)
        }
        waitQuiz(app, file: file, line: line)
    }

    /// Học: turns every page, then goes on to Chơi (a lesson with baskets).
    static func learn(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học did not open; on screen: \(screenNow(app))", file: file, line: line)
        var turns = 0
        while !element(app, "lesson.play.message").exists, turns < 12 {
            tap(app, "lesson.explorer.next", file: file, line: line)
            turns += 1
            _ = element(app, "lesson.play.message").waitForExistence(timeout: 1)
        }
        XCTAssertTrue(element(app, "lesson.play.message").waitForExistence(timeout: 5), "Chơi did not open", file: file, line: line)
    }

    /// The quiz question number read by VoiceOver on the header squares ("Câu 3 trên 6").
    static func quizCounter(_ app: XCUIApplication) -> String {
        element(app, "lesson.progress").label
    }

    /// A quiz question is on screen (not Khởi động, which carries its tag).
    static func waitQuiz(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        let shows = element(app, "lesson.prompt").waitForExistence(timeout: 10) || element(app, "lesson.statement").exists
        XCTAssertTrue(shows && !element(app, "lesson.warmup.tag").exists, "Quiz did not open; on screen: \(screenNow(app))", file: file, line: line)
    }

    /// Tổng kết, both pages, then Thưởng.
    static func throughRecap(_ app: XCUIApplication, file: StaticString = #filePath, line: UInt = #line) {
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết did not open; on screen: \(screenNow(app))", file: file, line: line)
        tap(app, "lesson.recap.next", file: file, line: line)
        tap(app, "lesson.recap.to_reward", file: file, line: line)
        XCTAssertTrue(element(app, "lesson.reward.title").waitForExistence(timeout: 10), "Thưởng did not open", file: file, line: line)
    }

    static func tap(_ app: XCUIApplication, _ identifier: String, timeout: TimeInterval = 5, file: StaticString = #filePath, line: UInt = #line) {
        tap(app, app.buttons[identifier].firstMatch, "button \(identifier)", timeout: timeout, file: file, line: line)
    }

    /// A button with `.isToggle` (SK-101: "VI", the grown-up box, the open question's ideas):
    /// XCUI lists it under `switches`, not `buttons`.
    static func toggle(_ app: XCUIApplication, _ identifier: String, timeout: TimeInterval = 5, file: StaticString = #filePath, line: UInt = #line) {
        tap(app, app.switches[identifier].firstMatch, "switch \(identifier)", timeout: timeout, file: file, line: line)
    }

    private static func tap(_ app: XCUIApplication, _ target: XCUIElement, _ name: String, timeout: TimeInterval,
                            file: StaticString, line: UInt) {
        guard target.waitForExistence(timeout: timeout) else {
            XCTFail("no \(name) after \(Int(timeout)) s; on screen: \(screenNow(app))", file: file, line: line)
            return
        }
        // Below the fold (a long question, the bottom bar over the last cards): scroll it up.
        var swipes = 0
        while !target.isHittable, swipes < 3 {
            app.swipeUp(velocity: .slow)
            swipes += 1
        }
        target.tap()
    }

    static func screenNow(_ app: XCUIApplication) -> String {
        let anchors = ["lesson.warmup.tag", "lesson.progress", "lesson.prompt", "lesson.statement", "lesson.hint", "lesson.result.explanation",
                       "lesson.learn.page", "lesson.play.message", "lesson.recap.title", "lesson.reward.title", "home.greeting", "topic.title"]
            .filter { element(app, $0).exists }
        let buttons = app.buttons.allElementsBoundByIndex.prefix(40).map { "\($0.identifier)\($0.isHittable ? "" : "(not hittable)")" }
        let switches = app.switches.allElementsBoundByIndex.prefix(10).map(\.identifier)
        return "anchors \(anchors), buttons \(buttons)" + (switches.isEmpty ? "" : ", switches \(switches)")
    }
}
