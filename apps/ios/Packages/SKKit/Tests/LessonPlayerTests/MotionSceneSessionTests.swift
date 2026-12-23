import ContentModel
import DesignSystem
import Foundation
import LessonEngine
import Profiles
import SwiftUI
import Testing
@testable import LessonPlayer

/// SK-188: the motion scene page in Học (Discoverer) on the pilot fixtures
/// (`apps/ios/TestContent/discoverer/fixture-discoverer-scene`): where the page sits, its gate,
/// what it says, that the guess changes nothing of the attempt, and its iPad layout (no iPad
/// simulator run: the layout is pure).
@MainActor
@Suite struct MotionSceneSessionTests {
    static let fixedID = UUID(uuidString: "00000000-0000-4000-8000-000000018800")!
    static let moonURL = Repo.find("apps/ios/TestContent/discoverer/fixture-discoverer-scene/01-fixture-discoverer-scene-moon.json")

    /// The moon lesson; `withoutPlay` drops its game so `play(_:quizTries:)` reaches the reward.
    static func moon(withoutPlay: Bool = false) throws -> Lesson {
        var data = try Data(contentsOf: moonURL)
        if withoutPlay {
            var object = try #require(try JSONSerialization.jsonObject(with: data) as? [String: Any])
            object.removeValue(forKey: "play")
            data = try JSONSerialization.data(withJSONObject: object)
        }
        return try ContentDecoder().decodeLesson(from: data)
    }

    static func session(_ lesson: Lesson, presentation: LessonPresentation = .discoverer, mode: LanguageMode = .bilingual) throws -> LessonSession {
        LessonSession(
            lesson: lesson, rules: try Repo.rules(),
            context: .init(childId: UUID(), timeZone: TimeZone(identifier: "Asia/Ho_Chi_Minh")!,
                           languageMode: mode, voiceMode: .both, presentation: presentation),
            store: AttemptStore(directory: FileManager.default.temporaryDirectory.appendingPathComponent("SK188-\(UUID().uuidString)"))
        )
    }

    // MARK: Place

    @Test func scenePageFollowsItsGroup() throws {
        let session = try Self.session(Self.moon())
        let scene = try #require(session.scenes.first)
        #expect(scene.afterGroup == "explore_moon_orbit")
        let pages = ExplorerLearnStep.pages(of: session)
        let groupIndex = try #require(pages.firstIndex { if case .group(let g) = $0 { g.key == scene.afterGroup } else { false } })
        #expect(pages[groupIndex + 1] == .scene(scene), "the scene right after the group it explains")
        #expect(pages.count == (session.exploreBlock?.groups.count ?? 0) + 2, "groups, the scene, Từ mới")
        if case .words = try #require(pages.last) {} else { Issue.record("Từ mới stays last") }
        var object = try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: Self.moonURL)) as? [String: Any])
        object["learn"] = (object["learn"] as? [[String: Any]])?.filter { $0["type"] as? String != "motion_scene" }
        let without = try Self.session(ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object)))
        #expect(session.phases == without.phases, "the step bar does not change")
    }

    @Test func explorerPresentationHasNoScenePage() throws {
        let session = try Self.session(Self.moon(), presentation: .explorer)
        #expect(session.scenes.isEmpty)
        #expect(!ExplorerLearnStep.pages(of: session).contains { if case .scene = $0 { true } else { false } })
    }

    @Test func sceneWithAMissingGroupHasNoPage() throws {
        var object = try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: Self.moonURL)) as? [String: Any])
        var learn = try #require(object["learn"] as? [[String: Any]])
        let index = try #require(learn.firstIndex { $0["type"] as? String == "motion_scene" })
        learn[index]["after_group"] = "explore_nowhere"
        object["learn"] = learn
        let lesson = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
        let session = try Self.session(lesson)
        #expect(session.scenes.isEmpty, "no page rather than a page in the wrong place")
    }

    // MARK: Gate

    @Test func gateOpensWithTheGuessAndTheEnd() throws {
        let session = try Self.session(Self.moon())
        let scene = try #require(session.scenes.first)
        #expect(!session.sceneOpens(scene))
        session.markSceneFinished(scene)
        #expect(!session.sceneOpens(scene), "watched to the end without a guess: still locked")
        let fresh = try Self.session(Self.moon())
        fresh.guessScene(scene, option: "guess_lit")
        #expect(!fresh.sceneOpens(scene), "a guess without the end: locked")
        fresh.markSceneFinished(scene)
        #expect(fresh.sceneOpens(scene))
    }

    @Test func guessIsPickedOnce() throws {
        let session = try Self.session(Self.moon())
        let scene = try #require(session.scenes.first)
        session.guessScene(scene, option: "nope")
        #expect(session.sceneGuess(scene) == nil, "an option the scene does not have is ignored")
        session.guessScene(scene, option: "guess_shadow")
        session.guessScene(scene, option: "guess_lit")
        #expect(session.sceneGuess(scene) == "guess_shadow", "no second guess")
    }

    // MARK: Voice

    @Test func lastCueReadsTheExplanationOfTheGuess() throws {
        let session = try Self.session(Self.moon(), mode: .enFirst)
        let scene = try #require(session.scenes.first)
        let last = scene.cues.count - 1
        #expect(session.sceneCueUtterance(scene, cue: last).id == "learn.scene.\(scene.key).cue.\(scene.cues[last].key)")
        let before = session.sceneCueUtterance(scene, cue: last).clips.count
        session.guessScene(scene, option: "guess_shadow")
        let wrong = session.sceneCueUtterance(scene, cue: last)
        // Clips only exist with a pack (none in the fixture): the explanation adds lines, never removes.
        #expect(wrong.clips.count >= before)
        #expect(scene.predict.explanation(for: "guess_shadow") == scene.predict.explanationWrong)
        #expect(scene.predict.explanation(for: "guess_lit") == scene.predict.explanationCorrect)
        #expect(session.sceneCueUtterance(scene, cue: 0).id != wrong.id, "every cue its own utterance")
        #expect(session.sceneQuestionUtterance(scene).id == "learn.scene.\(scene.key).question")
    }

    @Test func silentReadingTimeStaysInItsRange() throws {
        let scene = try #require(try Self.session(Self.moon()).scenes.first)
        for cue in scene.cues {
            let seconds = SceneDriver.silentReadingTime(cue.say, language: .en)
            #expect(SceneDriver.silentRange.contains(seconds))
        }
    }

    // MARK: Nothing scored

    /// A right guess, a wrong guess and no guess give the same stars, XP, score and record: the
    /// guess is not scored, not saved and not sent (ticket: "Đoán trước không tính sao, XP").
    @Test func guessChangesNothingOfTheAttempt() throws {
        let lesson = try Self.moon(withoutPlay: true)
        var results: [LessonSummary] = []
        var encodedProgress: [Data] = []
        for guess in ["guess_lit", "guess_cloud", nil] {
            let session = try Self.session(lesson)
            let scene = try #require(session.scenes.first)
            if let guess {
                session.guessScene(scene, option: guess)
                session.markSceneFinished(scene)
            }
            let encoder = JSONEncoder()
            encoder.outputFormatting = .sortedKeys
            // Vòng 3 (tester lỗi B): each session has its own child and attempt ids and clock;
            // compare what the guess could change, with those four fixed.
            var saved = session.progress
            saved.attemptId = Self.fixedID
            saved.childId = Self.fixedID
            saved.startedAt = .distantPast
            saved.updatedAt = .distantPast
            let progress = try encoder.encode(saved)
            #expect(!String(decoding: progress, as: UTF8.self).contains("guess_"), "the guess is not in the saved attempt")
            encodedProgress.append(progress)
            play(session) { [rightTry($0)] }
            let summary = try #require(session.summary)
            let record = String(decoding: try encoder.encode(summary.record), as: UTF8.self)
            #expect(!record.contains("guess_") && !record.contains("scene"), "nothing of the scene in what is sent")
            results.append(summary)
        }
        #expect(Set(encodedProgress).count == 1, "the same saved attempt, guess or not")
        #expect(results.map(\.stars) == Array(repeating: results[0].stars, count: 3))
        #expect(results.map(\.xp) == Array(repeating: results[0].xp, count: 3))
        #expect(results.map(\.score) == Array(repeating: results[0].score, count: 3))
    }

    // MARK: Sheets (vòng 3, tester góp ý 1)

    /// The three fixtures start with the sheets' picture over the whole frame, so the echo's wave
    /// rings are cut to the sheets' paper; a scene whose first layer is not such a picture has none.
    @Test func sheetsArePictureOverTheWholeFrame() throws {
        let folder = Self.moonURL.deletingLastPathComponent()
        for file in ["01-fixture-discoverer-scene-moon.json", "02-fixture-discoverer-scene-echo.json", "03-fixture-discoverer-scene-storm.json"] {
            let lesson = try ContentDecoder().decodeLesson(from: Data(contentsOf: folder.appendingPathComponent(file)))
            let scene = try #require(try Self.session(lesson).scenes.first)
            #expect(SceneSheet.index(in: scene) == 0, "\(file): the sheets are its first layer")
        }
        var object = try #require(try JSONSerialization.jsonObject(with: Data(contentsOf: folder.appendingPathComponent("02-fixture-discoverer-scene-echo.json"))) as? [String: Any])
        var learn = try #require(object["learn"] as? [[String: Any]])
        let at = try #require(learn.firstIndex { $0["type"] as? String == "motion_scene" })
        var layers = try #require(learn[at]["layers"] as? [[String: Any]])
        layers.removeFirst()
        learn[at]["layers"] = layers
        object["learn"] = learn
        let without = try ContentDecoder().decodeLesson(from: JSONSerialization.data(withJSONObject: object))
        let scene = try #require(try Self.session(without).scenes.first)
        #expect(SceneSheet.index(in: scene) == nil, "a ring first: no sheets, the rings cut by the frame only")
    }

    // MARK: iPad layout (B7.10; no iPad simulator)

    struct Window: Sendable {
        let name: String
        let width: CGFloat
        let height: CGFloat
    }

    nonisolated static let windows = [
        Window(name: "iPad Pro 11 portrait", width: 834, height: 1194),
        Window(name: "iPad Pro 11 landscape", width: 1194, height: 834),
        Window(name: "iPad Pro 13 portrait", width: 1032, height: 1376),
        Window(name: "iPad Pro 13 landscape", width: 1376, height: 1032),
        Window(name: "iPad mini portrait", width: 744, height: 1133),
        Window(name: "iPad mini landscape", width: 1133, height: 744),
        Window(name: "iPad 13 Split View 1/2", width: 678, height: 1032),
    ]

    @Test(arguments: windows.map(\.name))
    func ipadLayoutFits(_ name: String) throws {
        let window = try #require(Self.windows.first { $0.name == name })
        let metrics = LayoutMetrics(widthClass: .regular, containerWidth: window.width, containerHeight: window.height)
        let aspect: CGFloat = 300.0 / 360.0
        let layout = try #require(ScenePageLayout.ipad(metrics, aspect: aspect))
        let inner = window.width - 2 * Tokens.Layout.Ipad.marginX
        let page = ScenePageLayout.pageHeight(metrics)
        #expect(layout.sceneWidth <= ScenePageLayout.sceneMaxWidth)
        #expect(layout.sceneWidth >= 360, "\(name): the scene is never smaller than its frame (\(layout.sceneWidth))")
        #expect(layout.sceneWidth * aspect <= page, "\(name): the scene fits under the header")
        if layout.twoColumns {
            #expect(metrics.ipadZones == .landscape)
            #expect(layout.sceneWidth + layout.gap + layout.controlsWidth <= inner + 0.5, "\(name): both columns in the window")
            #expect(layout.controlsWidth >= Tokens.Layout.Ipad.leadWidthMin)
        } else {
            #expect(layout.controlsWidth <= Tokens.Layout.paperFrameMax, "\(name): one column at most 600 wide")
            #expect(layout.sceneWidth <= layout.controlsWidth)
            #expect(layout.sceneWidth * aspect + ScenePageLayout.controlsEstimate + ScenePageLayout.footerEstimate + 2 * layout.gap <= page + 0.5,
                    "\(name): scene, controls and arrow under the header")
        }
    }

    @Test func compactWidthUsesThePhoneLayout() {
        for width in [320.0, 375, 390, 393, 440] {
            let metrics = LayoutMetrics(widthClass: .compact, containerWidth: width, containerHeight: 844)
            #expect(ScenePageLayout.ipad(metrics, aspect: 300.0 / 360.0) == nil, "Slide Over, Split 1/3 and iPhone: the phone page")
        }
    }

    @Test func fittedWidthKeepsTheShape() {
        #expect(ScenePageLayout.fittedWidth(in: CGSize(width: 350, height: 1000), aspect: 300.0 / 360.0) == 350)
        #expect(abs(ScenePageLayout.fittedWidth(in: CGSize(width: 350, height: 250), aspect: 300.0 / 360.0) - 300) < 1e-9)
        #expect(ScenePageLayout.fittedWidth(in: .zero, aspect: 1) == 0)
    }

    /// Vòng 2 (tester lỗi 2): the scene takes what the controls leave, never under its least nor
    /// over the full width; SK-196: under the least scene the controls take the room left (they
    /// scroll), so the page is never taller than its room.
    @Test func sceneColumnGivesTheSceneTheRoomLeft() {
        let range: ClosedRange<CGFloat> = 220...290
        let fits = SceneColumnMath.heights(controls: 289, gap: 10, sceneRange: range, proposed: 526)
        #expect(fits.scene == 227 && fits.controls == 289, "the room left: \(fits)")
        let roomy = SceneColumnMath.heights(controls: 289, gap: 10, sceneRange: range, proposed: 900)
        #expect(roomy.scene == 290 && roomy.controls == 289, "never over the full width")
        let tight = SceneColumnMath.heights(controls: 378, gap: 10, sceneRange: range, proposed: 526)
        #expect(tight.scene == 220 && tight.controls == 296, "never under its least: the controls scroll in what is left")
        let ideal = SceneColumnMath.heights(controls: 378, gap: 10, sceneRange: range, proposed: nil)
        #expect(ideal.scene == 220 && ideal.controls == 378)
        let none = SceneColumnMath.heights(controls: 378, gap: 10, sceneRange: range, proposed: 200)
        #expect(none.scene == 220 && none.controls == 0)
    }

    /// Vòng 2 (tester lỗi 3): the slider takes only a sideways drag; a touch that goes up or down
    /// first is the page's (it scrolls); a touch that barely moves is a tap.
    @Test func sliderTakesOnlyASidewaysDrag() {
        #expect(SliderDrag.direction(of: CGSize(width: 2, height: 3)) == nil, "not decided yet")
        #expect(SliderDrag.direction(of: CGSize(width: 8, height: 2)) == .horizontal)
        #expect(SliderDrag.direction(of: CGSize(width: -8, height: 5)) == .horizontal)
        #expect(SliderDrag.direction(of: CGSize(width: 3, height: -12)) == .vertical)
        #expect(SliderDrag.direction(of: CGSize(width: 6, height: 6)) == .vertical, "a diagonal is left to the page")
        #expect(SliderDrag.fraction(x: 13, thumbWidth: 26, usable: 300) == 0)
        #expect(SliderDrag.fraction(x: 163, thumbWidth: 26, usable: 300) == 0.5)
        #expect(SliderDrag.fraction(x: 999, thumbWidth: 26, usable: 300) == 1)
    }

    /// Vòng 2 (tester lỗi 1): no swipe turns a scene page, back included; other pages turn.
    @Test func scenePageDoesNotTurnOnASwipe() throws {
        let session = try Self.session(try Self.moon())
        let pages = ExplorerLearnStep.pages(of: session)
        let scene = try #require(pages.firstIndex { if case .scene = $0 { true } else { false } })
        #expect(!ExplorerLearnStep.swipes(on: pages, current: scene))
        #expect(ExplorerLearnStep.swipes(on: pages, current: scene - 1))
        for direction in [ExplorerLearnStep.SwipeDirection.back, .forward] {
            for held in [true, false] {
                #expect(ExplorerLearnStep.swipeAction(direction, current: scene, pageCount: pages.count, held: held, onScene: true) == .stay)
            }
        }
        #expect(ExplorerLearnStep.swipeAction(.back, current: scene, pageCount: pages.count, held: false) == .turn(to: scene - 1), "elsewhere back still turns")
    }

    @Test func sceneColoursAreTokens() {
        // Every palette key the contract allows maps to a token (unknown keys fall back, no hex).
        for key in SceneColors.knownKeys {
            #expect(SceneColors.color(key) != SceneColors.color("not_a_colour") || key == "giay_lom", "\(key)")
        }
    }
}
