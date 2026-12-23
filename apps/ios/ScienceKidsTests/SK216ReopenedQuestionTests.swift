import ContentKit
import ContentModel
import DesignSystem
import Foundation
import LessonEngine
import Profiles
import SwiftUI
import Testing
import UIKit
@testable import LessonPlayer

/// SK-216: a phone question opened again with a try left shows its slip whole, as right after the
/// wrong try; a question with no try opens at its top. The real screen (`LessonPlayerView`) in the
/// test host, on what an iPhone 16 leaves between the status bar and the home bar, and on a window
/// so low that a page of any format has to scroll; where the page stands is read from its scroll
/// view. The taps are in `SK213DoubleCheckUITests`.
@MainActor
@Suite struct SK216ReopenedQuestionTests {
    static let phone = CGSize(width: 393, height: 759)
    static let low = CGSize(width: 393, height: 290)
    static let metrics = LayoutMetrics(widthClass: .compact, containerWidth: phone.width, containerHeight: phone.height)

    /// A lesson on its own store: `open()` is the lesson opened again.
    struct Saved {
        let lesson: Lesson
        let rules: LessonRules
        let mode: LanguageMode
        let child = UUID()
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent("SK216-\(UUID().uuidString)")

        @MainActor init(_ file: String, mode: LanguageMode) throws {
            lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: SK214IPadRuleLayoutTests.repo("apps/ios/TestContent/discoverer/\(file).json")))
            rules = try LessonRules.load(from: Data(contentsOf: SK214IPadRuleLayoutTests.repo("content/rules.json")), ageGroup: "discoverer")
            self.mode = mode
        }

        @MainActor func open() -> LessonSession {
            LessonSession(
                lesson: lesson, rules: rules,
                context: .init(childId: child, timeZone: .current, languageMode: mode, voiceMode: .both),
                store: AttemptStore(directory: directory)
            )
        }

        @MainActor func view(_ session: LessonSession) -> some View {
            LessonPlayerView(
                session: session, heading: LessonHeading(topicTitle: lesson.title, lessonNumber: 1, lessonCount: 1),
                onExit: {}, onShowCards: {}
            )
        }
    }

    struct Question: CustomStringConvertible, Sendable {
        let file: String
        let key: String
        let format: String
        var description: String { "\(key) \(format)" }
    }

    /// One question of each format of the phone screen (text cards, photos, a word bank, an order,
    /// a board).
    nonisolated static let questions = [
        Question(file: "fixture-discoverer-multi/01-fixture-discoverer-multi-lesson", key: "w1", format: "multi_choice"),
        Question(file: "fixture-discoverer-multi/01-fixture-discoverer-multi-lesson", key: "q1", format: "fill_blank_bank"),
        Question(file: "fixture-discoverer-multi/01-fixture-discoverer-multi-lesson", key: "q2", format: "single_choice"),
        Question(file: "fixture-discoverer-multi/01-fixture-discoverer-multi-lesson", key: "q3", format: "true_false"),
        Question(file: "fixture-discoverer-scene/01-fixture-discoverer-scene-moon", key: "", format: "order_sequence"),
        Question(file: "fixture-discoverer-arrange/01-fixture-discoverer-arrange-stack", key: "q5", format: "arrange_board"),
    ]

    static func wrongTry(_ item: QuizItem) throws -> Try {
        switch item.answer {
        case .singleChoice(let choice): return .selected(try #require(choice.options.first { !$0.correct }).key)
        case .multiChoice(let choice): return .selectedSet(choice.options.filter { !$0.correct }.map(\.key))
        case .pictureBarChart(let chart): return .selected(try #require(chart.options.first { !$0.correct }).key)
        case .trueFalse(let tf): return .value(!tf.answer)
        case .fillBlankBank(let fill):
            let other = try #require(fill.bank.first { !fill.answers.contains($0.key) }).key
            return .filled(fill.answers.map { _ in other })
        case .orderSequence(let order): return .order(order.answer.reversed())
        case .arrangeBoard(let board):
            let right = board.answerBoard, slots = right.keys.sorted()
            return .board(Dictionary(uniqueKeysWithValues: zip(slots, slots.reversed().map { right[$0]! })))
        case .unknown: throw CancellationError()
        }
    }

    /// Puts the attempt on `question` and answers it wrong once when asked.
    static func leave(_ question: Question, in saved: Saved, wrong: Bool) throws -> QuestionPhase {
        let session = saved.open()
        let phase: QuestionPhase = session.warmupItems.contains { $0.key == question.key } ? .warmup : .quiz
        let items = phase == .warmup ? session.warmupItems : session.quizItems
        let index = try #require(items.firstIndex { question.key.isEmpty ? $0.format == question.format : $0.key == question.key })
        try #require(items[index].format == question.format)
        session.progress.step = phase == .warmup ? .warmup(index: index) : .quiz(index: index)
        if wrong { session.submit(try wrongTry(items[index]), for: items[index], in: phase) }
        session.pause()
        return phase
    }

    static func page(_ window: UIWindow) throws -> UIScrollView {
        func all(_ view: UIView) -> [UIScrollView] { ((view as? UIScrollView).map { [$0] } ?? []) + view.subviews.flatMap(all) }
        return try #require(all(window).max { $0.bounds.height < $1.bounds.height }, "no scroll view")
    }

    /// What is left of the page under the visible part, without its bottom margin: 0 or less once
    /// the last block (the slip) shows whole.
    static func below(_ page: UIScrollView) -> CGFloat {
        page.contentSize.height - metrics.contentInsets.bottom
            - (page.contentOffset.y + page.bounds.height - page.adjustedContentInset.bottom)
    }

    static func atTop(_ page: UIScrollView) -> Bool { abs(page.contentOffset.y + page.adjustedContentInset.top) < 1 }

    @Test(arguments: questions, [LanguageMode.bilingual, .viFirst])
    func theSlipShowsWhole(question: Question, mode: LanguageMode) async throws {
        let saved = try Saved(question.file, mode: mode)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        let phase = try Self.leave(question, in: saved, wrong: true)
        let again = saved.open()
        let index: Int = switch again.step { case .warmup(let index), .quiz(let index): index; default: -1 }
        let item = try #require(again.item(at: index, in: phase))
        // Two ways to answer: Đúng / Sai has a single try, so nothing to come back to.
        guard case .retry = again.status(of: item, in: phase) else {
            #expect(question.format == "true_false", "\(question): a try is left")
            return
        }
        for size in [Self.phone, Self.low] {
            let window = try HostedPicture.show(saved.view(saved.open()), size: size)
            defer { window.isHidden = true }
            try await Task.sleep(for: .seconds(1))
            let page = try Self.page(window)
            print("SK-216 \(question), \(mode.rawValue), \(size.height) high: page \(page.contentSize.height), offset \(page.contentOffset.y), left below \(Self.below(page))")
            #expect(Self.below(page) < 1, "\(question), \(mode.rawValue), \(size.height) high: \(Self.below(page)) pt are hidden")
        }
    }

    @Test(arguments: questions)
    func aQuestionWithNoTryOpensAtItsTop(question: Question) async throws {
        let saved = try Saved(question.file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        _ = try Self.leave(question, in: saved, wrong: false)
        let window = try HostedPicture.show(saved.view(saved.open()), size: Self.low)
        defer { window.isHidden = true }
        try await Task.sleep(for: .seconds(1))
        let page = try Self.page(window)
        #expect(Self.atTop(page), "\(question): offset \(page.contentOffset.y)")
    }

    /// Motion on: the page stands at the slip at once, it does not glide there.
    @Test func openingDoesNotGlide() async throws {
        let saved = try Saved(Self.questions[2].file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        _ = try Self.leave(Self.questions[2], in: saved, wrong: true)
        let window = try HostedPicture.show(saved.view(saved.open()), size: Self.low, reduceMotion: false)
        defer { window.isHidden = true }
        var offsets: [CGFloat] = []
        for _ in 0..<60 {
            try await Task.sleep(for: .milliseconds(16))
            if let page = try? Self.page(window) { offsets.append(page.contentOffset.y.rounded()) }
        }
        let places = Set(offsets)
        #expect(Self.below(try Self.page(window)) < 1)
        #expect(places.count <= 2, "stops on the way: \(places.sorted())")
    }

    /// w2 out of tries (fish, duck and hen, then fish alone), opened again; to look at.
    @Test(.enabled(if: HostedPicture.folder != nil)) func pictures() async throws {
        let saved = try Saved(Self.questions[0].file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        let first = saved.open()
        let w2 = first.warmupItems[1]
        first.progress.step = .warmup(index: 1)
        first.submit(.selectedSet(["w2_fish", "w2_duck", "w2_hen"]), for: w2, in: .warmup)
        first.submit(.selectedSet(["w2_fish"]), for: w2, in: .warmup)
        for (name, size) in SK214IPadRuleLayoutTests.sizes.prefix(2) {
            let view = saved.view(saved.open())
                .environment(\.layoutMetrics, SK214IPadRuleLayoutTests.metrics(size))
                .environment(\.horizontalSizeClass, .regular)
            try await HostedPicture.write(view, size: size, name: "sk216-done-\(name)")
        }
    }

    // MARK: Tester SK-216

    static func question(_ saved: Saved, _ question: Question, in session: LessonSession, _ phase: QuestionPhase) throws -> QuizItem {
        let index: Int = switch session.step { case .warmup(let index), .quiz(let index): index; default: -1 }
        return try #require(session.item(at: index, in: phase))
    }

    /// Wrong cards and a right one, then right on the second try: done and correct, and the ticks
    /// are the right cards, at once and when opened again.
    @Test func aSecondTryRightKeepsItsTicks() throws {
        let saved = try Saved(Self.questions[0].file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        let first = saved.open()
        let w1 = first.warmupItems[0], w2 = first.warmupItems[1]
        first.submit(.selectedSet(["w1_wells", "w1_cars"]), for: w1, in: .warmup)
        first.submit(.selectedSet(["w1_wells", "w1_fields"]), for: w1, in: .warmup)
        first.submit(.selectedSet(["w2_fish", "w2_duck", "w2_hen"]), for: w2, in: .warmup)
        first.submit(.selectedSet(["w2_duck", "w2_fish"]), for: w2, in: .warmup)
        for session in [first, saved.open()] {
            #expect(session.status(of: w1, in: .warmup) == .done(correct: true, firstTry: false, last: .selectedSet(["w1_wells", "w1_fields"])))
            #expect(MultiCheck.kept(w1, status: session.status(of: w1, in: .warmup)) == ["w1_wells", "w1_fields"])
            #expect(MultiCheck.kept(w2, status: session.status(of: w2, in: .warmup)) == ["w2_duck", "w2_fish"])
        }
    }

    /// Every format, after each try until done: the page opened again stands where the page stood
    /// right after that try. On the low window, so that every page scrolls.
    @Test(arguments: questions)
    func reopenedStandsWhereTheTryLeftIt(question: Question) async throws {
        let saved = try Saved(question.file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        let phase = try Self.leave(question, in: saved, wrong: false)
        let live = saved.open()
        let window = try HostedPicture.show(saved.view(live), size: Self.low)
        defer { window.isHidden = true }
        try await Task.sleep(for: .seconds(1))
        let item = try Self.question(saved, question, in: live, phase)
        var tries = 0
        while !live.status(of: item, in: phase).isDone, tries < 3 {
            live.submit(try Self.wrongTry(item), for: item, in: phase)
            tries += 1
            try await Task.sleep(for: .seconds(1.2))
            let after = try Self.page(window).contentOffset.y
            live.pause()
            let again = try HostedPicture.show(saved.view(saved.open()), size: Self.low)
            try await Task.sleep(for: .seconds(1.2))
            let reopened = try Self.page(again).contentOffset.y
            again.isHidden = true
            print("SK-216 tester \(question), try \(tries), done \(live.status(of: item, in: phase).isDone): live \(after), reopened \(reopened)")
            #expect(abs(after - reopened) < 1, "\(question), try \(tries): live \(after), reopened \(reopened)")
        }
        #expect(live.status(of: item, in: phase).isDone)
    }

    /// From a question that is done (page scrolled down) to the next one: it starts at its top,
    /// with motion on and off.
    @Test(arguments: [true, false])
    func theNextQuestionStartsAtItsTop(reduced: Bool) async throws {
        let saved = try Saved(Self.questions[0].file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        let phase = try Self.leave(Self.questions[0], in: saved, wrong: true)
        let live = saved.open()
        let item = try Self.question(saved, Self.questions[0], in: live, phase)
        live.submit(try Self.wrongTry(item), for: item, in: phase)
        try #require(live.status(of: item, in: phase).isDone)
        let window = try HostedPicture.show(saved.view(live), size: Self.low, reduceMotion: reduced)
        defer { window.isHidden = true }
        try await Task.sleep(for: .seconds(1.2))
        #expect(!Self.atTop(try Self.page(window)), "the done question stands down the page")
        live.advance()
        try await Task.sleep(for: .seconds(2))
        let page = try Self.page(window)
        #expect(Self.atTop(page), "w2, reduced \(reduced): offset \(page.contentOffset.y)")
    }

    /// Motion on, a question that is done: one place on the way, the last one; no second scroll
    /// within two seconds.
    @Test func openingADoneQuestionScrollsOnce() async throws {
        let saved = try Saved(Self.questions[0].file, mode: .bilingual)
        defer { try? FileManager.default.removeItem(at: saved.directory) }
        let phase = try Self.leave(Self.questions[0], in: saved, wrong: true)
        let session = saved.open()
        let item = try Self.question(saved, Self.questions[0], in: session, phase)
        session.submit(try Self.wrongTry(item), for: item, in: phase)
        session.pause()
        let window = try HostedPicture.show(saved.view(saved.open()), size: Self.low, reduceMotion: false)
        defer { window.isHidden = true }
        var offsets: [CGFloat] = []
        for _ in 0..<120 {
            try await Task.sleep(for: .milliseconds(16))
            if let page = try? Self.page(window) { offsets.append(page.contentOffset.y.rounded()) }
        }
        var steps: [CGFloat] = []
        for offset in offsets where steps.last != offset { steps.append(offset) }
        print("SK-216 tester done opening, places: \(steps)")
        #expect(steps.count <= 2, "places on the way: \(steps)")
    }
}
