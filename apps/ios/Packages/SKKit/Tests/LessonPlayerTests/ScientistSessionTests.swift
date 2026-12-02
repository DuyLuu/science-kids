import ContentKit
import ContentModel
import Foundation
import LessonEngine
import Testing
@testable import LessonPlayer

/// SK-101: a Scientist lesson with Đọc, Thí nghiệm and Câu hỏi mở (`fixtures/variants/
/// scientist-blocks.json`), scored with `rules.json › scientist`.
@MainActor
@Suite struct ScientistSessionTests {
    nonisolated static let lessonURL = Repo.find("packages/content-schema/fixtures/variants/scientist-blocks.json")

    struct Harness {
        let lesson: Lesson
        let rules: LessonRules
        let store: AttemptStore
        let child = UUID()
        let directory: URL

        init(rules: LessonRules? = nil, edit: ((inout [String: Any]) -> Void)? = nil) throws {
            var data = try Data(contentsOf: ScientistSessionTests.lessonURL)
            if let edit {
                var object = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
                edit(&object)
                data = try JSONSerialization.data(withJSONObject: object)
            }
            lesson = try ContentDecoder().decodeLesson(from: data)
            self.rules = try rules ?? LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: "scientist")
            directory = FileManager.default.temporaryDirectory.appendingPathComponent("ScientistSessionTests-\(UUID().uuidString)")
            store = AttemptStore(directory: directory)
        }

        @MainActor func session() -> LessonSession {
            LessonSession(
                lesson: lesson, rules: rules,
                context: .init(childId: child, timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!, languageMode: .bilingual,
                               voiceMode: .both, presentation: .discoverer, ageGroup: "scientist"),
                store: store
            )
        }

        func cleanUp() { try? FileManager.default.removeItem(at: directory) }
    }

    /// Plays every step but the experiment and the open question, which `experiment` and `open`
    /// decide; stops at `.recap`.
    func play(_ session: LessonSession, experiment: (LessonSession) -> Void, open: (LessonSession) -> Void) {
        var guardCount = 0
        while session.step != .recap, guardCount < 40 {
            guardCount += 1
            switch session.step {
            case .warmup(let index): session.submit(rightTry(session.warmupItems[index]), for: session.warmupItems[index], in: .warmup)
            case .quiz(let index): session.submit(rightTry(session.quizItems[index]), for: session.quizItems[index], in: .quiz)
            case .experiment:
                experiment(session)
                continue
            case .openResponse:
                open(session)
            case .learn, .play, .recap, .reward: break
            }
            if session.step == .experiment { continue }
            session.advance()
        }
    }

    @Test func stepsAndSquares() throws {
        let harness = try Harness()
        defer { harness.cleanUp() }
        let session = harness.session()
        #expect(session.readPassage != nil && session.experiment != nil && session.openResponse != nil)
        // No playable game in the fixture: Khởi động · Đọc · Thí nghiệm · Quiz (D1, 4 squares).
        #expect(session.phases == [.warmup, .read, .experiment, .quiz])
        #expect(session.steps.firstIndex(of: .experiment)! < session.steps.firstIndex(of: .quiz(index: 0))!)
        #expect(session.steps.suffix(3) == [.openResponse, .recap, .reward])
        #expect(session.readPages == [.paragraph(0), .stop, .paragraph(1), .paragraph(2), .words])
        #expect(session.learnComplete, "Đọc never blocks")
    }

    /// Without an experiment the header has no Thí nghiệm square.
    @Test func noExperimentNoSquare() throws {
        let harness = try Harness { $0["experiment"] = nil }
        defer { harness.cleanUp() }
        let session = harness.session()
        #expect(session.phases == [.warmup, .read, .quiz])
        #expect(!session.steps.contains(.experiment))
    }

    /// The experiment: the grown-up box first (not remembered), a guess, every step, then an
    /// observation opens Giải thích and earns `xp_experiment`; the open question's XP comes with
    /// the model answer, whatever is ticked; the stars stay on the 6 questions (D6).
    @Test func fullRunEarnsEffortXP() throws {
        var rules = try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: "scientist")
        rules.xp.experiment = 10
        let harness = try Harness(rules: rules)
        defer { harness.cleanUp() }
        let session = harness.session()
        play(session, experiment: { session in
            #expect(session.experimentStage == .prepare)
            session.experimentNext()
            #expect(session.experimentStage == .prepare, "the grown-up box is required")
            session.toggleExperimentAdult()
            session.experimentNext()
            #expect(session.experimentStage == .predict)
            session.experimentNext()
            #expect(session.experimentStage == .predict, "a guess first")
            session.choosePrediction(session.experiment!.predict.options[0].key)
            session.experimentNext()
            for index in session.experiment!.steps.indices {
                #expect(session.experimentStage == .doing(index))
                session.experimentNext()
            }
            #expect(session.experimentStage == .observe)
            session.chooseObservation(session.experiment!.observe.options[1].key)
            #expect(session.progress.experimentDone == true)
            session.experimentNext()
        }, open: { session in
            session.toggleOpenPoint("open_energy")
            #expect(session.openChecked.isEmpty, "ideas are ticked after the model answer only")
            session.revealOpenAnswer()
            session.toggleOpenPoint("open_energy")
        })
        let summary = try #require(session.summary)
        #expect(summary.score.correct == 6 && summary.score.max == 6)
        #expect(summary.xp.openResponse == rules.xp.openResponse)
        #expect(summary.xp.experiment == 10)
        #expect(summary.xp.total == 6 * rules.xp.perCorrect + rules.xp.lessonComplete + rules.xp.openResponse + 10)
        #expect(summary.openResponse == OpenResponseOutcome(revealed: true, pointsChecked: 1, pointsTotal: 2))
        #expect(summary.record.answers.count == 6, "the open question is not a quiz answer")
        #expect(!SavedExperimentStore(directory: harness.directory).isSaved(lessonId: harness.lesson.id, childId: harness.child))
    }

    /// "Làm sau": straight to the quiz, 0 experiment XP, the lesson marked "Thí nghiệm để dành"
    /// on this device; an open question left without the model answer earns nothing.
    @Test func laterSkipsWithoutLoss() throws {
        var rules = try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: "scientist")
        rules.xp.experiment = 10
        let harness = try Harness(rules: rules)
        defer { harness.cleanUp() }
        let session = harness.session()
        play(session, experiment: { session in
            session.toggleExperimentAdult()
            session.experimentNext()
            session.experimentLater()
            #expect(session.step == .quiz(index: 0))
        }, open: { _ in })
        let summary = try #require(session.summary)
        #expect(summary.xp.experiment == 0)
        #expect(summary.xp.openResponse == 0)
        #expect(summary.openResponse == OpenResponseOutcome(revealed: false, pointsChecked: 0, pointsTotal: 2))
        #expect(summary.stars.stars >= 1, "no star lost")
        #expect(SavedExperimentStore(directory: harness.directory).isSaved(lessonId: harness.lesson.id, childId: harness.child))
    }

    /// The experiment opens again from Chuẩn bị, with the box unticked (D5).
    @Test func experimentStartsOverWhenOpenedAgain() throws {
        let harness = try Harness()
        defer { harness.cleanUp() }
        let session = harness.session()
        while session.step != .experiment { session.advance() }
        session.toggleExperimentAdult()
        session.experimentNext()
        session.pause()
        let again = harness.session()
        #expect(again.step == .experiment)
        #expect(again.experimentStage == .prepare && !again.experimentAdultChecked && again.experimentPrediction == nil)
    }

    /// Only `revealed` and the number of ideas are saved (no keys, no words of the child).
    @Test func savedProgressHoldsOnlyTheCount() throws {
        let harness = try Harness()
        defer { harness.cleanUp() }
        let session = harness.session()
        play(session, experiment: { $0.toggleExperimentAdult(); $0.experimentNext(); $0.experimentLater() }, open: { _ in })
        // Play again up to the open question and stop there.
        let second = harness.session()
        var count = 0
        while second.step != .openResponse, count < 40 {
            count += 1
            switch second.step {
            case .warmup(let index): second.submit(rightTry(second.warmupItems[index]), for: second.warmupItems[index], in: .warmup)
            case .quiz(let index): second.submit(rightTry(second.quizItems[index]), for: second.quizItems[index], in: .quiz)
            case .experiment: second.experimentLater(); continue
            default: break
            }
            second.advance()
        }
        second.revealOpenAnswer()
        second.toggleOpenPoint("open_missing")
        let saved = try #require(harness.store.inProgress(lessonId: harness.lesson.id, childId: harness.child, now: Date()))
        #expect(saved.openResponseRevealed == true && saved.openResponsePoints == 1)
        let file = try String(contentsOf: harness.store.inProgressURL(lessonId: harness.lesson.id), encoding: .utf8)
        #expect(!file.contains("open_missing") && !file.contains("exp_pred"), "no keys of picks in the file")
    }

    /// `xp_open_response` and `xp_experiment` read from the rules; missing keys are 0.
    @Test func xpRulesReadEffortKeys() throws {
        let rules = try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: "scientist")
        #expect(rules.xp.openResponse == 10)
        #expect(rules.xp.experiment == 10, "rules.json › scientist.xp_experiment (pm Q2, dev 02/12)")
        let discoverer = try LessonRules.load(from: Data(contentsOf: Repo.rulesURL), ageGroup: "discoverer")
        #expect(discoverer.xp.openResponse == 0 && discoverer.xp.experiment == 0)
    }

    /// pm (f): with `explore_groups` the recap matches the key points to the Học groups; without,
    /// to the `read_passage` paragraphs (lead sentence, paragraph picture), as `recapGroups` of
    /// `content-cli`.
    @Test func recapUsesTheParagraphsWithoutExploreGroups() throws {
        let withGroups = try Harness()
        defer { withGroups.cleanUp() }
        let grouped = withGroups.session()
        #expect(grouped.recapGroups.count == grouped.exploreBlock?.groups.count)
        #expect(grouped.recapGroups.map(\.sentence) == grouped.exploreBlock?.groups.map(\.sentence.en))

        let harness = try Harness { object in
            object["learn"] = (object["learn"] as? [[String: Any]])?.filter { $0["type"] as? String != "explore_groups" }
        }
        defer { harness.cleanUp() }
        let session = harness.session()
        #expect(session.exploreBlock == nil)
        let paragraphs = try #require(session.readPassage?.paragraphs)
        #expect(session.recapGroups.map(\.label) == ["", "", ""])
        #expect(session.recapGroups.map(\.sentence) == [
            "Food gives us energy.", "Rice and bread give us energy to run and play.", "Fish and eggs help our bodies grow.",
        ])
        let recap = session.recap
        #expect(recap.keyPoints.count == 3)
        #expect(recap.keyPoints.allSatisfy { point in point.image != nil && paragraphs.contains { $0.image == point.image } },
                "every key point gets a paragraph picture")
        #expect(Set(recap.keyPoints.compactMap(\.image)).count == 3, "each paragraph once")
    }

    /// `leadSentence` of `content-cli` (`age-rules.ts`): up to the first `.`/`!`/`?` followed by
    /// white space or the end; the whole text without one.
    @Test func leadSentence() {
        #expect(KeyPointPictures.leadSentence("Every year, the seasons come back. In many places, summer is hot.") == "Every year, the seasons come back.")
        #expect(KeyPointPictures.leadSentence("  Is 3.5 big? Yes.") == "Is 3.5 big?")
        #expect(KeyPointPictures.leadSentence("Wow! Look.") == "Wow!")
        #expect(KeyPointPictures.leadSentence("Earth's axis (e.g.tilted) leans.") == "Earth's axis (e.g.tilted) leans.")
        #expect(KeyPointPictures.leadSentence("No stop at all ") == "No stop at all")
        #expect(KeyPointPictures.leadSentence("Ends here.\nNext line") == "Ends here.")
        #expect(KeyPointPictures.leadSentence("") == "")
    }

    /// The step codes of the progress file.
    @Test func newStepsRoundTrip() throws {
        for step in [AttemptProgress.Step.experiment, .openResponse] {
            let data = try AttemptStore.encoder.encode(step)
            #expect(try AttemptStore.decoder.decode(AttemptProgress.Step.self, from: data) == step)
        }
    }
}
