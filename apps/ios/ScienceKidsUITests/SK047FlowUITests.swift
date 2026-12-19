import XCTest

/// SK-047 (tester 15/11): the lesson flow with Tổng kết, the hint button, the locked cards of
/// `order_sequence` and the chart names, played on one simulator with the built pack.
///
/// The lessons, their right answers and their texts come from `content/.build/pack` (the pack the
/// app embeds), never from the test. `LessonUITests` still assumes the pre-A2 screens (SK-043),
/// so this file drives the A2 screens on its own and does not touch it.
///
/// Screenshots go to `SK_SHOT_DIR` (`TEST_RUNNER_SK_SHOT_DIR` for xcodebuild).
@MainActor
final class SK047FlowUITests: XCTestCase {
    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
        pack = try Pack.load()
    }

    // MARK: - Tests

    /// SK-070 (no `-SKLearnGateOff`): Học's first page holds its arrow while it reads itself; a tap
    /// and a swipe forward do not turn the page; once the voice ends the arrow opens and turns it.
    /// Back to page 1 (heard) and forward again turns at once. Interface English, Song ngữ ("Cả
    /// hai": the gate waits for the English voice only). Needs the pack's clips.
    func testLearnWaitsForTheVoice() throws {
        let lesson = try pack.lesson("vi-sao-ta-phai-tho")
        let groups = lesson.exploreGroupKeys
        XCTAssertGreaterThanOrEqual(groups.count, 2, "two Học pages at least")
        let app = launch(openLesson: lesson.id, reset: true, gateOff: false)
        open(lesson, in: app)
        for item in lesson.warmup {
            answerRight(item, in: app)
            tapNext(app)
        }
        let first = element(app, "lesson.learn.group.\(groups[0])")
        let second = element(app, "lesson.learn.group.\(groups[1])")
        XCTAssertTrue(first.waitForExistence(timeout: 10), "Học page 1; \(screenNow(app))")
        let next = app.buttons["lesson.explorer.next"].firstMatch
        XCTAssertTrue(next.waitForExistence(timeout: 5))
        let openedAt = Date()
        let heldValue = next.value as? String ?? ""
        guard !heldValue.isEmpty else {
            throw XCTSkip("Học page 1 is not held: no clips in this build's pack (the gate lets it through)")
        }
        XCTAssertEqual(heldValue, "Listening", "held arrow's VoiceOver value")
        shot(app, "sk070-01-learn-held")

        // Held: the arrow and the swipe forward stay on page 1.
        next.tap()
        sleep(1)
        XCTAssertTrue(first.exists, "a tap on the held arrow turned the page")
        XCTAssertFalse(second.exists)
        app.swipeLeft()
        sleep(1)
        XCTAssertTrue(first.exists, "a swipe forward turned the held page")
        XCTAssertFalse(second.exists)

        // The voice ends (or the safety delay, at most 25 s): the arrow opens.
        var waited = 0
        while !(next.value as? String ?? "").isEmpty, waited < 300 {
            usleep(100_000)
            waited += 1
        }
        let openSeconds = Date().timeIntervalSince(openedAt)
        print("SK-070 gate: page 1 held for \(String(format: "%.1f", openSeconds)) s")
        XCTAssertTrue((next.value as? String ?? "").isEmpty, "the arrow never opened (\(openSeconds) s)")
        XCTAssertLessThanOrEqual(openSeconds, 26, "held past the 25 s cap")
        shot(app, "sk070-02-learn-open")
        next.tap()
        XCTAssertTrue(second.waitForExistence(timeout: 5), "the open arrow did not turn to page 2")

        // Back is never held; page 1 was heard, so forward again is open at once.
        app.buttons["lesson.learn.prev"].firstMatch.tap()
        XCTAssertTrue(first.waitForExistence(timeout: 5), "back to page 1")
        XCTAssertTrue((next.value as? String ?? "").isEmpty, "page 1 heard: not held again")
        next.tap()
        XCTAssertTrue(second.waitForExistence(timeout: 5), "page 1 heard: forward at once")
        app.terminate()

        // Explorer (*Bắc Cực*): the first Học page is held the same way (shot for the ticket).
        let arctic = try pack.lesson("bac-cuc")
        let explorer = launch(openLesson: arctic.id, reset: true, gateOff: false)
        open(arctic, in: explorer)
        for item in arctic.warmup {
            _ = element(explorer, "lesson.explorer.bubble").waitForExistence(timeout: 15)
            answerRight(item, in: explorer)
            tapNext(explorer)
        }
        let arcticFirst = element(explorer, "lesson.learn.group.\(arctic.exploreGroupKeys.first ?? "")")
        XCTAssertTrue(arcticFirst.waitForExistence(timeout: 10), "Bắc Cực Học; \(screenNow(explorer))")
        let arcticNext = explorer.buttons["lesson.explorer.next"].firstMatch
        XCTAssertEqual(arcticNext.value as? String ?? "", "Listening", "Explorer page 1 held")
        sleep(2)
        shot(explorer, "sk070-03-explorer-held")
    }

    /// The golden flow of a Discoverer lesson: Khởi động → Học → Quiz (SK-078: no Chơi) → Tổng kết
    /// (2 pages) → Thưởng, with the hint opened on q4 (SK-047: the point still counts).
    func testDiscovererGoldenFlowWithHintAndRecap() throws {
        let lesson = try pack.lesson("vi-sao-ta-phai-tho")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app)

        var shotTrueFalse = false
        for item in lesson.quiz {
            // E4b 30/11: the thumbs up / down of a Discoverer true / false (screenshot only).
            if item.format == "true_false", !shotTrueFalse,
               app.buttons["lesson.tf.true"].firstMatch.waitForExistence(timeout: 10) {
                sleep(1)
                shot(app, "tf-discoverer-ho-hap-01-\(item.key)")
                shotTrueFalse = true
            }
            if item.key == "q4" {
                let hint = app.buttons["lesson.hint.button"].firstMatch
                XCTAssertTrue(hint.waitForExistence(timeout: 10), "no hint button on q4")
                hint.tap()
                XCTAssertTrue(element(app, "lesson.hint.slip").waitForExistence(timeout: 5), "the hint slip did not open")
            }
            answerRight(item, in: app)
            tapNext(app)
        }

        // Tổng kết page 1: one card per key point, the title of the page is only for VoiceOver.
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết page 1 did not open after the last question")
        for index in lesson.keyPoints.indices {
            let card = element(app, "lesson.recap.key_point.\(index + 1)")
            XCTAssertTrue(card.exists, "no key point card \(index + 1)")
            XCTAssertEqual(card.label, lesson.keyPoints[index], "key point \(index + 1)")
        }
        XCTAssertFalse(element(app, "lesson.recap.key_point.\(lesson.keyPoints.count + 1)").exists, "one card too many")
        shot(app, "r-d1-ho-hap-01")

        app.buttons["lesson.recap.next"].firstMatch.tap()

        // Page 2: the myth card (Na's claim struck, the truth), the new words, the objective.
        XCTAssertTrue(element(app, "lesson.recap.myth").waitForExistence(timeout: 5), "no myth card on page 2")
        XCTAssertEqual(element(app, "lesson.recap.claim").label, lesson.statement(of: "q6"), "claim")
        XCTAssertEqual(element(app, "lesson.recap.truth").label, lesson.explanationCorrect(of: "q6"), "truth")
        for word in lesson.words {
            XCTAssertTrue(element(app, "lesson.recap.word.\(word)").exists, "no word \(word) in the strip")
        }
        XCTAssertEqual(element(app, "lesson.recap.objective").label, lesson.objective, "objective")
        shot(app, "r-d2-ho-hap-01")

        app.buttons["lesson.recap.to_reward"].firstMatch.tap()
        XCTAssertTrue(element(app, "lesson.reward.stars").waitForExistence(timeout: 10), "Thưởng did not open")
        shot(app, "reward-ho-hap-01")
    }

    /// Closing the app on Tổng kết page 1: the lesson is already scored and saved, so it opens
    /// again as a new attempt and the topic shows its stars (`history.json` checked outside).
    func testClosingAtRecapKeepsTheLesson() throws {
        let lesson = try pack.lesson("tho-khi-chay-nhay")
        // SK-060: fresh, or a lesson another test of this class left in the middle (B7.6) opens at
        // the second launch instead of Home.
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app)
        for item in lesson.quiz {
            answerRight(item, in: app)
            tapNext(app)
        }
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết did not open")
        // `ho-hap/03`: Na is right, so the card nods and nothing is struck.
        app.buttons["lesson.recap.next"].firstMatch.tap()
        XCTAssertTrue(element(app, "lesson.recap.nod").waitForExistence(timeout: 5), "the card should nod when Na is right")
        XCTAssertFalse(element(app, "lesson.recap.shake").exists, "nothing should shake when Na is right")
        shot(app, "r-d2-nod-ho-hap-03")
        app.buttons["lesson.recap.prev"].firstMatch.tap()
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 5), "back to page 1")

        app.terminate()
        let again = launch()
        openTopic(of: lesson, in: again)
        shot(again, "topic-after-closing-at-recap")
        again.buttons["topic.lesson.\(try pack.number(of: lesson))"].firstMatch.tap()
        // A saved attempt would open where it stopped; the lesson starts again instead.
        XCTAssertTrue(element(again, "lesson.prompt").waitForExistence(timeout: 10) || element(again, "lesson.statement").waitForExistence(timeout: 1),
                      "the lesson did not open on its first question")
        XCTAssertFalse(element(again, "lesson.recap.key_point.1").exists, "it opened on Tổng kết again")
    }

    /// `order_sequence` (`da-va-dat/08` q4, file `07-…` since SK-062): a wrong try keeps the cards
    /// that are in their right place (locked) and sends the others back; the second try is right
    /// but earns no point.
    func testOrderSequenceLocksCardsInPlace() throws {
        let lesson = try pack.lesson("hoa-thach-hinh-thanh-the-nao")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app)

        for item in lesson.quiz {
            if item.format == "order_sequence" {
                let answer = item.answerOrder
                XCTAssertEqual(answer.count, 4, "the ticket's question has four cards")
                // Swap the two middle cards: places 1 and 4 are right, 2 and 3 are not.
                let wrong = [answer[0], answer[2], answer[1], answer[3]]
                for key in wrong { tapElement(app, "lesson.order.card.\(key)") }

                let locked = app.descendants(matching: .any)["lesson.order.place.1"].firstMatch
                XCTAssertTrue(locked.waitForExistence(timeout: 5), "no place 1 after the wrong try")
                shot(app, "o-d-retry-da-va-dat-08")
                XCTAssertEqual(locked.value as? String, "In the right place, locked", "place 1 should be locked")
                XCTAssertEqual(app.descendants(matching: .any)["lesson.order.place.4"].firstMatch.value as? String,
                               "In the right place, locked", "place 4 should be locked")
                // A tap on a locked place does nothing: its card stays (the button is there but
                // takes no hit, so `isHittable` is not the check).
                app.buttons["lesson.order.place.1"].firstMatch.tap()
                XCTAssertEqual(app.descendants(matching: .any)["lesson.order.place.1"].firstMatch.value as? String,
                               "In the right place, locked", "a tap took the locked card out")
                XCTAssertTrue(app.buttons["lesson.order.card.\(answer[1])"].firstMatch.exists, "the wrong card came back to the bank")
                XCTAssertTrue(app.buttons["lesson.order.card.\(answer[2])"].firstMatch.exists, "the wrong card came back to the bank")

                tapElement(app, "lesson.order.card.\(answer[1])")
                tapElement(app, "lesson.order.card.\(answer[2])")
                XCTAssertTrue(element(app, "lesson.result.explanation").waitForExistence(timeout: 10), "the second try was not scored")
                XCTAssertFalse(element(app, "lesson.result.xp").exists, "a question right on try 2 earns no XP")
                shot(app, "o-d-right-da-va-dat-08")
            } else {
                answerRight(item, in: app)
            }
            tapNext(app)
        }
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết did not open")
    }

    /// `picture_bar_chart` (`da-va-dat/14` q4, file `11-…` since SK-062): the names under the bars
    /// show from the start (the picture is checked on the screenshot: the names are hidden from
    /// VoiceOver by design).
    func testChartQuestionShowsItsBars() throws {
        let lesson = try pack.lesson("nuoc-tham-qua-dat-nao-nhanh-hon")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app)

        for item in lesson.quiz {
            if item.format == "picture_bar_chart" {
                XCTAssertTrue(element(app, "lesson.prompt").waitForExistence(timeout: 10))
                XCTAssertEqual(element(app, "lesson.prompt").label, item.prompt, "the chart question asks for data")
                for key in item.optionKeys {
                    XCTAssertTrue(app.buttons["lesson.bar.\(key)"].firstMatch.exists, "no bar \(key)")
                }
                shot(app, "c-ask-da-va-dat-14")
                tapElement(app, "lesson.bar.\(item.rightKeys[0])")
                XCTAssertTrue(element(app, "lesson.result.explanation").waitForExistence(timeout: 10), "the chart was not scored")
                shot(app, "c-right-da-va-dat-14")
            } else {
                answerRight(item, in: app)
            }
            tapNext(app)
        }
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết did not open")
        shot(app, "r-d1-da-va-dat-14")
    }

    /// Explorer: `/08` (q6 true / false, answer false) has the myth card, `/06` (q6 single choice)
    /// has none, and both pages 2 keep their words and their objective. Explorer has no hint button.
    func testExplorerRecapWithAndWithoutMythCard() throws {
        for (slug, hasMyth) in [("oc-bach-tuoc-va-con-vat-bien", true), ("con-vat-an-gi", false)] {
            let lesson = try pack.lesson(slug)
            let app = launch(openLesson: lesson.id, reset: true)
            open(lesson, in: app)
            playWarmupLearnPlay(lesson, in: app)
            for item in lesson.quiz {
                if item.key == "q1" {
                    XCTAssertFalse(app.buttons["lesson.hint.button"].firstMatch.exists, "Explorer has no hint button (\(slug))")
                }
                answerRight(item, in: app)
                tapNext(app)
            }
            XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết page 1 (\(slug))")
            shot(app, "r-x1-\(slug)")
            app.buttons["lesson.recap.next"].firstMatch.tap()
            XCTAssertTrue(element(app, "lesson.recap.objective").waitForExistence(timeout: 5), "page 2 (\(slug))")
            XCTAssertEqual(element(app, "lesson.recap.myth").exists, hasMyth, "myth card on \(slug)")
            for word in lesson.words {
                XCTAssertTrue(element(app, "lesson.recap.word.\(word)").exists, "no word \(word) (\(slug))")
            }
            shot(app, "r-x2-\(slug)")
            app.buttons["lesson.recap.to_reward"].firstMatch.tap()
            XCTAssertTrue(element(app, "lesson.reward.stars").waitForExistence(timeout: 15), "Thưởng (\(slug))")
            app.terminate()
        }
    }

    /// SK-112 B on iPad: an Explorer lesson (`/08`, with the myth card) through Học, Tổng kết and
    /// Thưởng, each in portrait and landscape (`SK_SHOT_DIR`: `sk112-x-*`). Checks the words zone
    /// and the content zone, and Tổng kết as an open book in landscape.
    func testSK112ExplorerLearnRecapRewardOnIPad() throws {
        try XCTSkipUnless(UIDevice.current.userInterfaceIdiom == .pad, "iPad layouts only")
        XCUIDevice.shared.orientation = .portrait
        defer { XCUIDevice.shared.orientation = .portrait }
        let lesson = try pack.lesson("oc-bach-tuoc-va-con-vat-bien")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        for item in lesson.warmup {
            answerRight(item, in: app)
            tapNext(app)
        }
        func bothWays(_ name: String, check: () -> Void = {}) {
            check()
            shot(app, "sk112-x-\(name)-portrait")
            XCUIDevice.shared.orientation = .landscapeLeft
            sleep(1)
            check()
            shot(app, "sk112-x-\(name)-landscape")
            XCUIDevice.shared.orientation = .portrait
            sleep(1)
        }
        XCTAssertTrue(element(app, "lesson.learn.page").waitForExistence(timeout: 10), "Học did not open; \(screenNow(app))")
        XCTAssertTrue(app.buttons["lesson.explorer.bubble"].firstMatch.exists, "the page's sentence in the bubble")
        bothWays("learn") { IPadZoneCheck.check(app, lead: "lesson.explorer.bubble", button: "lesson.explorer.next", "Explorer Học") }
        let words = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH %@", "lesson.word_list."))
        var turns = 0
        while !words.firstMatch.exists, turns < 10 {
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            turns += 1
            _ = words.firstMatch.waitForExistence(timeout: 2)
        }
        if words.firstMatch.exists { bothWays("learn-words") { IPadZoneCheck.check(app, lead: "ipad.lead.line", button: "lesson.explorer.next", "Explorer Từ mới") } }
        while element(app, "lesson.learn.page").waitForExistence(timeout: 2), turns < 14 {
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            turns += 1
        }
        if !lesson.sortCards.isEmpty {
            XCTAssertTrue(element(app, "lesson.play.message").waitForExistence(timeout: 10), "Chơi did not open; \(screenNow(app))")
            PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        }
        for item in lesson.quiz {
            answerRight(item, in: app)
            tapNext(app)
        }
        XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết; \(screenNow(app))")
        bothWays("recap") {
            let window = app.windows.firstMatch.frame
            if window.width > window.height {
                XCTAssertTrue(element(app, "lesson.recap.objective").waitForExistence(timeout: 5), "landscape: both sheets")
                XCTAssertLessThan(element(app, "lesson.recap.key_point.1").frame.maxX, window.midX)
                XCTAssertGreaterThan(element(app, "lesson.recap.objective").frame.minX, window.midX)
            }
        }
        app.buttons["lesson.recap.next"].firstMatch.tap()
        XCTAssertTrue(element(app, "lesson.recap.objective").waitForExistence(timeout: 5), "page 2")
        shot(app, "sk112-x-recap-page2-portrait")
        app.buttons["lesson.recap.to_reward"].firstMatch.tap()
        XCTAssertTrue(element(app, "lesson.reward.stars").waitForExistence(timeout: 15), "Thưởng")
        bothWays("reward") { IPadZoneCheck.check(app, lead: "lesson.reward.title", button: "lesson.reward.home", "Explorer Thưởng") }
    }

    /// One lesson of every other Discoverer topic: the shuffle, the hint and Tổng kết run on the
    /// content of this wave (the four topics not used by the tests above). SK-062: Ăn uống lành
    /// mạnh (`thuc-an-cho-ta-nhung-gi`) left the syllabus, its content archived: not played.
    func testOneLessonOfEveryOtherDiscovererTopic() throws {
        for slug in ["dat-va-nuoc-tren-trai-dat", "trai-dat-rat-lau-ve-truoc", "nao-dieu-khien-co-the", "nang-mua-gio-may"] {
            let lesson = try pack.lesson(slug)
            let app = launch(openLesson: lesson.id, reset: true)
            open(lesson, in: app)
            playWarmupLearnPlay(lesson, in: app)
            for (index, item) in lesson.quiz.enumerated() {
                if index == 0 {
                    let hint = app.buttons["lesson.hint.button"].firstMatch
                    XCTAssertTrue(hint.waitForExistence(timeout: 10), "no hint button on q1 of \(slug)")
                    hint.tap()
                    XCTAssertTrue(element(app, "lesson.hint.slip").waitForExistence(timeout: 5), "no hint slip on q1 of \(slug)")
                }
                answerRight(item, in: app)
                tapNext(app)
            }
            XCTAssertTrue(element(app, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết page 1 (\(slug))")
            shot(app, "r-d1-\(slug)")
            app.buttons["lesson.recap.next"].firstMatch.tap()
            XCTAssertTrue(element(app, "lesson.recap.objective").waitForExistence(timeout: 5), "page 2 (\(slug))")
            shot(app, "r-d2-\(slug)")
            app.buttons["lesson.recap.to_reward"].firstMatch.tap()
            XCTAssertTrue(element(app, "lesson.reward.stars").waitForExistence(timeout: 15), "Thưởng (\(slug))")
            app.terminate()
        }
    }

    // MARK: - SK-062 / SK-064 run-through (ios-dev 22/11)

    /// SK-062 and SK-064 (ios-dev 22/11): the run-through on the built pack, with screenshots. Home
    /// Discoverer: 14 topics in 3 stages (5 · 5 · 4), #1–#10 every lesson playable (67; #10 *Sông,
    /// hồ và vòng tuần hoàn nước* from SK-068, 25/11; #9 *Nước đổi dạng* from SK-067, 60; #8 *Đại
    /// dương* from SK-066, 53; #7 *Hệ Mặt Trời* from SK-065, 45; was #1–#6, 37), #11–#14 "Sắp có",
    /// no *Ăn uống lành mạnh*; the new
    /// lessons of #3, #4, #5 open on their pictures; #6 lesson 14 played to Thưởng; the Explorer map in 2 stages. Vietnamese interface, Song ngữ.
    ///
    /// SK-187 (ios-dev 19/12): #11–#14 have every lesson in the pack now (SK-095…SK-098), so no
    /// Discoverer stop is "Sắp có" any more. The rule stays, read from the pack instead of a
    /// count: a stop reads "Sắp có" exactly when its topic has no lesson in the pack, and every
    /// lesson of every topic with lessons is a playable row, none "Sắp có" (97 on the 18/12 pack;
    /// the expected number is the pack's, `Pack.lessons(ofTopic:)`).
    ///
    /// Skipped unless `SK_SHOT_DIR` is set, like `SK061SkyRunUITests`
    /// (`TEST_RUNNER_SK_SHOT_DIR=<dir> xcodebuild test … -only-testing:ScienceKidsUITests/SK047FlowUITests/testSK062RunThrough`).
    func testSK062RunThrough() throws {
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"], !dir.isEmpty else {
            throw XCTSkip("SK_SHOT_DIR not set")
        }
        print("SK-062 run-through: shots in \(dir)")
        continueAfterFailure = true
        let discoverer = try pack.syllabusTopics("discoverer")
        XCTAssertEqual(discoverer.count, 14)

        // Home, Discoverer: every stop and every stage post, read while scrolling down the map.
        let app = launchVietnamese()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 20), "Home; \(screenNow(app))")
        shot(app, "sk062-01-home-discoverer-top")
        var labels: [String: String] = [:]
        var posts: [Int: String] = [:]
        func look() {
            for topic in discoverer {
                let stop = app.buttons["home.topic.\(topic.key)"].firstMatch
                if labels[topic.key] == nil, stop.exists { labels[topic.key] = stop.label }
            }
            for number in 1...4 {
                let post = element(app, "home.segment.\(number)")
                if posts[number] == nil, post.exists { posts[number] = post.label }
            }
        }
        look()
        for index in 0..<8 {
            app.swipeUp(velocity: .slow)
            look()
            if index == 2 { shot(app, "sk062-02-home-discoverer-stage-2") }
        }
        shot(app, "sk062-03-home-discoverer-finish")
        print("SK-062 run-through posts: \(posts.sorted { $0.key < $1.key })")
        XCTAssertEqual(Set(posts.keys), [1, 2, 3], "3 stage posts (SK-064): \(posts)")
        XCTAssertFalse(posts.values.contains { $0.contains("Year") }, "no Year on a post: \(posts)")
        for (index, topic) in discoverer.enumerated() {
            let label = labels[topic.key] ?? "<not on the map>"
            print("SK-062 run-through stop \(index + 1) \(topic.key): \(label)")
            XCTAssertNotEqual(label, "<not on the map>", topic.key)
            // SK-187: "Sắp có" only for a topic without a lesson in the pack (none since SK-098).
            XCTAssertEqual(label.contains("Sắp có"), pack.lessons(ofTopic: topic.key).isEmpty, "\(topic.key): '\(label)'")
            XCTAssertFalse(label.contains("?."), "\(topic.key): '\(label)'")
        }
        XCTAssertFalse(app.buttons["home.topic.healthy-eating"].exists || app.buttons["home.topic.an-uong-lanh-manh"].exists, "Ăn uống lành mạnh on the map")

        // Every topic with lessons in the pack (SK-187: all 14): every lesson of the syllabus is a
        // playable row, none "Sắp có".
        var playable = 0
        let withLessons = discoverer.filter { !pack.lessons(ofTopic: $0.key).isEmpty }
        let expected = withLessons.reduce(0) { $0 + pack.lessons(ofTopic: $1.key).count }
        for topic in withLessons {
            XCTAssertEqual(pack.lessons(ofTopic: topic.key).count, topic.lessons, "\(topic.key): every syllabus lesson in the pack")
            openTopicOnMap(topic.key, in: app)
            for number in 1...topic.lessons {
                let row = app.buttons["topic.lesson.\(number)"].firstMatch
                if !row.exists { app.swipeUp(velocity: .slow) }
                XCTAssertTrue(row.exists, "\(topic.key) lesson \(number) playable")
                if row.exists { playable += 1 }
                XCTAssertFalse(app.buttons["topic.lesson.soon.\(number)"].exists, "\(topic.key) lesson \(number) Sắp có")
            }
            if topic.key == "rocks-and-soils" { shot(app, "sk062-04-topic-rocks-and-soils") }
            app.buttons["header.back"].firstMatch.tap()
            XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 5))
        }
        print("SK-062 run-through playable: \(playable) of \(expected) in \(withLessons.count) topics")
        XCTAssertEqual(playable, expected, "playable lessons = the pack's lessons of the Discoverer topics")

        // Explorer: two stages of five (SK-064).
        app.buttons["home.group.explorer"].firstMatch.tap()
        var explorerPosts = Set<Int>()
        for _ in 0..<6 {
            for number in 1...3 where element(app, "home.segment.\(number)").exists { explorerPosts.insert(number) }
            app.swipeUp(velocity: .slow)
        }
        for number in 1...3 where element(app, "home.segment.\(number)").exists { explorerPosts.insert(number) }
        XCTAssertEqual(explorerPosts, [1, 2], "Explorer posts")
        for _ in 0..<8 { app.swipeDown(velocity: .fast) }
        shot(app, "sk062-05-home-explorer")
        app.terminate()

        // The new lessons of #3, #4, #5: the first screen and Học, with their pictures.
        for slug in ["moi-loai-tho-mot-kieu", "giac-quan-cua-con-vat", "giong-sam-va-set", "sat-lo-dat-va-lu-quet"] {
            let lesson = try pack.lesson(slug)
            let opened = launchVietnamese(openLesson: lesson.id)
            open(lesson, in: opened)
            sleep(2)
            shot(opened, "sk062-06-\(slug)-warmup")
            for item in lesson.warmup {
                answerRight(item, in: opened)
                tapNext(opened)
            }
            XCTAssertTrue(element(opened, "lesson.learn.page").waitForExistence(timeout: 10), "Học of \(slug)")
            sleep(2)
            shot(opened, "sk062-07-\(slug)-learn")
            opened.terminate()
        }

        // #6 lesson 14, *Xuống tới lõi Trái Đất*, played to Thưởng.
        let core = try pack.lesson("xuong-toi-loi-trai-dat")
        let played = launchVietnamese(openLesson: core.id)
        open(core, in: played)
        playWarmupLearnPlay(core, in: played)
        for item in core.quiz {
            answerRight(item, in: played)
            tapNext(played)
        }
        XCTAssertTrue(element(played, "lesson.recap.key_point.1").waitForExistence(timeout: 10), "Tổng kết of lesson 14")
        shot(played, "sk062-08-core-recap")
        played.buttons["lesson.recap.next"].firstMatch.tap()
        played.buttons["lesson.recap.to_reward"].firstMatch.tap()
        XCTAssertTrue(element(played, "lesson.reward.stars").waitForExistence(timeout: 15), "Thưởng of lesson 14")
        sleep(2)
        shot(played, "sk062-09-core-reward")
        print("SK-062 run-through reward: \(element(played, "lesson.reward.score").label) · \(element(played, "lesson.reward.stars").label)")
    }

    /// Vietnamese interface, Song ngữ test profile (`-SKTestProfile YES`: Lớp 3, Discoverer), fresh.
    private func launchVietnamese(openLesson: String? = nil) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKSyncOff", "YES", "-SKReduceMotion", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES"] + PlayDrag.noHint + LearnGate.off
        if let openLesson { app.launchArguments += ["-SKOpenLesson", openLesson] }
        app.launch()
        return app
    }

    /// Scrolls the map to the topic `key` (up first: the map opens on the child's place) and opens it.
    private func openTopicOnMap(_ key: String, in app: XCUIApplication) {
        let topic = app.buttons["home.topic.\(key)"].firstMatch
        var swipes = 0
        // SK-187: up to 13 swipes up after the 7 down, so #11–#14 at the map's end are reached too.
        while !(topic.exists && topic.isHittable), swipes < 20 {
            swipes < 7 ? app.swipeDown(velocity: .slow) : app.swipeUp(velocity: .slow)
            swipes += 1
        }
        topic.tap()
        XCTAssertTrue(app.staticTexts["topic.title"].waitForExistence(timeout: 5), "topic \(key) did not open")
    }

    // MARK: - Flow helpers

    /// English interface (the tests read a few interface labels), no server, motion off.
    /// `openLesson`: `-SKOpenLesson`, so a test does not have to find its lesson on the journey
    /// map (a lesson left half way reopens at launch, `AppModel.reopenCutOffLesson`, and then Home
    /// is not on the screen at all).
    ///
    /// SK-078: the tray tests of SK-059, SK-072 and SK-073 (shelf, drag, Pick button, first hint)
    /// went with the tray; the baskets keep the shared shelf, zoom and drag (`SK071SortUITests`,
    /// `SK071RealLessonUITests`).
    /// `reset`: as after a fresh install (`-SKResetProfile`, then `-SKTestProfile` saves the test
    /// profile again), so a lesson another test left in the middle is not opened again at launch (B7.6).
    /// `gateOff`: `-SKLearnGateOff YES` (SK-070), on except in the test of the gate.
    /// SK-073: `reduceMotion: false` runs with the system's setting (off on the simulator);
    /// `profile`: the test profile's language mode (`bilingual`, `en_first`, `vi_first`).
    /// T3, T8: `hint` runs without `-SKNoPlayHint` (the first-time hint shows); `contentSize` sets
    /// the text size; `-SKPlayProbe` is always on (`lesson.play.dragmode.*`, `lesson.play.hint.hand`).
    private func launch(openLesson: String? = nil, reset: Bool = false, gateOff: Bool = true,
                        reduceMotion: Bool = true, profile: String = "YES", hint: Bool = false,
                        contentSize: String? = nil) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES", "-SKTestProfile", profile]
            + (reduceMotion ? ["-SKReduceMotion", "YES"] : [])
            + (hint ? [] : PlayDrag.noHint) + (gateOff ? LearnGate.off : []) + PlayDrag.probe
        if let contentSize { app.launchArguments += ["-UIPreferredContentSizeCategoryName", contentSize] }
        if reset { app.launchArguments += ["-SKResetProfile", "YES"] }
        if let openLesson { app.launchArguments += ["-SKOpenLesson", openLesson] }
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    /// The journey map scrolls to the child's place and draws its cards lazily, so a topic above
    /// or below that place is not in the hierarchy until the map is scrolled to it.
    private func openTopic(of lesson: Pack.Lesson, in app: XCUIApplication) {
        let key = (try? pack.topicKey(of: lesson)) ?? ""
        let topic = app.buttons["home.topic.\(key)"].firstMatch
        var swipes = 0
        while !topic.waitForExistence(timeout: swipes == 0 ? 20 : 1), swipes < 12 {
            // Down first (the lessons written so far are at the top of the journey), then up.
            swipes < 6 ? app.swipeDown() : app.swipeUp()
            swipes += 1
        }
        XCTAssertTrue(topic.waitForExistence(timeout: 5), "no topic \(key) on Home after \(swipes) swipes; on screen: \(screenNow(app))")
        for _ in 0..<3 where !topic.isHittable { app.swipeUp() }
        topic.tap()
    }

    /// The lesson is already open (`-SKOpenLesson`): waits for its first screen.
    private func open(_ lesson: Pack.Lesson, in app: XCUIApplication) {
        // Discoverer prints the question; Explorer says it in the mascot's bubble.
        let onScreen = app.descendants(matching: .any)["lesson.prompt"].firstMatch.waitForExistence(timeout: 20)
            || app.descendants(matching: .any)["lesson.statement"].firstMatch.exists
            || app.descendants(matching: .any)["lesson.explorer.bubble"].firstMatch.exists
            || app.buttons["lesson.back"].firstMatch.exists
        XCTAssertTrue(onScreen, "lesson \(lesson.slug) did not open; on screen: \(screenNow(app))")
    }

    /// Khởi động (every question right), the picture book (every page), and the baskets when the
    /// lesson has them, up to the first quiz question. SK-078: a lesson without `play` goes from
    /// Học straight to the quiz.
    /// `playAnchor`: what shows when Chơi opens (`lesson.play.hint` while the first-time hint shows).
    private func playWarmupLearnPlay(_ lesson: Pack.Lesson, in app: XCUIApplication, stopAtPlay: Bool = false,
                                     playAnchor: String = "lesson.play.message") {
        for item in lesson.warmup {
            answerRight(item, in: app)
            tapNext(app)
        }
        var turns = 0
        while element(app, "lesson.learn.page").waitForExistence(timeout: turns == 0 ? 10 : 2), turns < 12 {
            app.buttons["lesson.explorer.next"].firstMatch.tap()
            turns += 1
        }
        // SK-071 (SK-074 đợt 4): Explorer #1 plays baskets: every card through its small basket.
        if !lesson.sortCards.isEmpty {
            XCTAssertTrue(element(app, playAnchor).waitForExistence(timeout: 10), "Chơi did not open (\(lesson.slug)); \(screenNow(app))")
            if stopAtPlay { return }
            // SK-071 step 2: either screen (every basket at once, or one basket at a time).
            PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
            return
        }
        // SK-080: Explorer thinking picture, one place at a time. SK-117 (SK-134 vòng 2): a
        // Discoverer board is card → place, one check (`ho-hap/03` axis, `khung-long/01` row).
        if !lesson.arrangeCards.isEmpty {
            XCTAssertTrue(element(app, playAnchor).waitForExistence(timeout: 10), "Chơi did not open (\(lesson.slug)); \(screenNow(app))")
            if stopAtPlay { return }
            PackPlay.playBoard(lesson, of: pack, in: app, test: self)
            return
        }
        XCTAssertFalse(lesson.hasPlay, "\(lesson.slug): a play this test cannot run")
        XCTAssertFalse(element(app, playAnchor).waitForExistence(timeout: 1), "no Chơi without play (\(lesson.slug))")
    }

    /// Answers one question right, in the order the content gives (the screen shuffles).
    private func answerRight(_ item: Pack.Item, in app: XCUIApplication) {
        switch item.format {
        case "true_false":
            tapElement(app, "lesson.tf.\(item.isTrue)")
        case "fill_blank_bank":
            for key in item.rightKeys { tapElement(app, "lesson.bank.\(key)") }
        case "order_sequence":
            for key in item.answerOrder { tapElement(app, "lesson.order.card.\(key)") }
        case "picture_bar_chart":
            tapElement(app, "lesson.bar.\(item.rightKeys[0])")
        case "multi_choice":
            for key in item.rightKeys { tapElement(app, "lesson.choice.\(key)") }
            tapElement(app, "lesson.check")
        default:
            tapElement(app, "lesson.choice.\(item.rightKeys[0])")
        }
    }

    /// The arrow of the result sheet (Discoverer) or of the Explorer screen.
    private func tapNext(_ app: XCUIApplication) {
        let discoverer = app.buttons["lesson.result.next"].firstMatch
        if discoverer.waitForExistence(timeout: 10) {
            discoverer.tap()
            return
        }
        let explorer = app.buttons["lesson.explorer.next"].firstMatch
        XCTAssertTrue(explorer.waitForExistence(timeout: 5), "no arrow after the question; on screen: \(screenNow(app))")
        explorer.tap()
    }

    /// Taps a button, scrolling it into view first when it is below the fold.
    private func tapElement(_ app: XCUIApplication, _ identifier: String, file: StaticString = #filePath, line: UInt = #line) {
        let target = app.buttons[identifier].firstMatch
        if !target.waitForExistence(timeout: 10) {
            XCTFail("no button \(identifier); on screen: \(screenNow(app))", file: file, line: line)
            return
        }
        // SK-047 (ios-dev 16/11): `isHittable` is true while only a sliver of the button shows,
        // and the bottom bar of Chơi covers the last ~100 pt, so a tap there lands on the bar.
        // Scroll until the whole frame sits above it.
        let bottom = app.windows.firstMatch.frame.maxY - 100
        var swipes = 0
        // SK-073: a Chơi page that fits does not scroll, and a swipe on it drags a picture (then
        // locks touches 0.3 s): a shelf picture is tapped as soon as it is hittable.
        let onShelf = identifier.hasPrefix("lesson.shelf.")
        while swipes < 4, !target.isHittable || (!onShelf && target.frame.maxY > bottom) {
            app.swipeUp(velocity: .slow)
            swipes += 1
        }
        guard target.isHittable else {
            XCTFail("button \(identifier) never came into view", file: file, line: line)
            return
        }
        target.tap()
    }

    private func screenNow(_ app: XCUIApplication) -> String {
        let anchors = ["lesson.prompt", "lesson.statement", "lesson.learn.page", "lesson.play.message", "lesson.recap.title", "lesson.reward.title", "home.greeting"]
            .filter { element(app, $0).exists }
        return "anchors \(anchors), buttons \(app.buttons.allElementsBoundByIndex.prefix(30).map(\.identifier))"
    }

    private func shot(_ app: XCUIApplication, _ name: String) {
        let image = XCUIScreen.main.screenshot()
        let attachment = XCTAttachment(screenshot: image)
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
        guard let dir = ProcessInfo.processInfo.environment["SK_SHOT_DIR"] else { return }
        try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try? image.pngRepresentation.write(to: URL(fileURLWithPath: dir).appendingPathComponent("\(name).png"))
    }
}

// MARK: - The pack

/// The lessons of the built pack (`content/.build/pack`), read from the repo through `#filePath`,
/// plus the syllabus place of each lesson (the topic button and the row on the topic screen).
struct Pack {
    struct Item {
        let raw: [String: Any]
        var key: String { raw["key"] as? String ?? "" }
        var format: String { raw["format"] as? String ?? "" }
        var prompt: String { (raw["prompt"] as? [String: Any])?["en"] as? String ?? "" }
        var isTrue: Bool { raw["answer"] as? Bool ?? false }
        var optionKeys: [String] { (raw["options"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String } }
        var rightKeys: [String] {
            switch format {
            case "fill_blank_bank": return raw["answers"] as? [String] ?? []
            default: return (raw["options"] as? [[String: Any]] ?? []).filter { $0["correct"] as? Bool == true }.compactMap { $0["key"] as? String }
            }
        }
        var answerOrder: [String] { raw["answer"] as? [String] ?? [] }
    }

    struct Lesson {
        let raw: [String: Any]
        var id: String { (raw["id"] as? String ?? "").lowercased() }
        var slug: String { raw["slug"] as? String ?? "" }
        /// `archived: true` lessons stay in the pack but the app leaves them out (`ContentPack`).
        var archived: Bool { raw["archived"] as? Bool == true }
        var objective: String { (raw["objective"] as? [String: Any])?["en"] as? String ?? "" }
        var keyPoints: [String] { (raw["key_points"] as? [[String: Any]] ?? []).compactMap { $0["en"] as? String } }
        var warmup: [Item] { (raw["warmup"] as? [[String: Any]] ?? []).map(Item.init) }
        var quiz: [Item] { (raw["quiz"] as? [[String: Any]] ?? []).map(Item.init) }
        var learn: [[String: Any]] { raw["learn"] as? [[String: Any]] ?? [] }
        /// Keys of the Học pages (`explore_groups`), in order.
        var exploreGroupKeys: [String] {
            let explore = learn.first { $0["type"] as? String == "explore_groups" }
            return (explore?["groups"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        }
        var words: [String] {
            guard let list = learn.first(where: { $0["type"] as? String == "word_list" }) else { return [] }
            return list["term_keys"] as? [String] ?? []
        }
        private var play: [String: Any]? { raw["play"] as? [String: Any] }
        /// SK-071: the cards of a `sort_into_groups` Chơi and their baskets (empty without one).
        var sortCards: [(key: String, group: String)] {
            guard play?["type"] as? String == "sort_into_groups" else { return [] }
            return (play?["items"] as? [[String: Any]] ?? []).map { ($0["key"] as? String ?? "", $0["group"] as? String ?? "") }
        }
        /// SK-080: the cards a child puts on an `arrange_board` Chơi, in place order, fixed places
        /// left out (empty without one).
        var arrangeCards: [String] {
            guard play?["type"] as? String == "arrange_board" else { return [] }
            let fixed = Set(play?["fixed"] as? [String] ?? [])
            return (play?["slots"] as? [[String: Any]] ?? [])
                .filter { !fixed.contains($0["key"] as? String ?? "") }
                .compactMap { $0["answer"] as? String }
        }
        /// SK-078: whether the lesson has a `play` key (no tray any more: baskets or nothing).
        var hasPlay: Bool { play != nil }
        func item(_ key: String) -> Item? { (warmup + quiz).first { $0.key == key } }
        func statement(of key: String) -> String {
            guard let item = item(key) else { return "" }
            return (item.raw["statement"] as? [String: Any])?["en"] as? String ?? item.prompt
        }
        func explanationCorrect(of key: String) -> String {
            (item(key)?.raw["explanation_correct"] as? [String: Any])?["en"] as? String ?? ""
        }
    }

    private let lessons: [String: Lesson]
    private let places: [String: (topic: String, number: Int)]
    /// Topics of each age group of the syllabus, in order, with their lesson counts (SK-062).
    private let groups: [String: [(key: String, lessons: Int)]]

    static func load(file: String = #filePath) throws -> Pack {
        let root = try repoRoot(from: file)
        let packDir = root.appendingPathComponent("content/.build/pack/topics")
        var lessons: [String: Lesson] = [:]
        guard let enumerator = FileManager.default.enumerator(at: packDir, includingPropertiesForKeys: nil) else {
            throw NSError(domain: "Pack", code: 5, userInfo: [NSLocalizedDescriptionKey: "cannot read \(packDir.path)"])
        }
        for case let url as URL in enumerator where url.lastPathComponent == "pack.json" {
            let json = try JSONSerialization.jsonObject(with: Data(contentsOf: url)) as? [String: Any] ?? [:]
            for raw in json["lessons"] as? [[String: Any]] ?? [] {
                let lesson = Lesson(raw: raw)
                lessons[lesson.slug] = lesson
            }
        }
        let syllabus = try JSONSerialization.jsonObject(with: Data(contentsOf: root.appendingPathComponent("content/syllabus.json"))) as? [String: Any] ?? [:]
        var places: [String: (topic: String, number: Int)] = [:]
        var groups: [String: [(key: String, lessons: Int)]] = [:]
        for group in syllabus["groups"] as? [[String: Any]] ?? [] {
            for topic in group["topics"] as? [[String: Any]] ?? [] {
                groups[group["age_group"] as? String ?? "", default: []]
                    .append((topic["key"] as? String ?? "", (topic["lessons"] as? [[String: Any]] ?? []).count))
                for entry in topic["lessons"] as? [[String: Any]] ?? [] {
                    guard let id = (entry["lesson_id"] as? String)?.lowercased() else { continue }
                    places[id] = (topic["key"] as? String ?? "", entry["number"] as? Int ?? 0)
                }
            }
        }
        guard !lessons.isEmpty else {
            throw NSError(domain: "Pack", code: 1, userInfo: [NSLocalizedDescriptionKey: "no pack.json under \(packDir.path): build the pack first"])
        }
        return Pack(lessons: lessons, places: places, groups: groups)
    }

    func lesson(_ slug: String) throws -> Lesson {
        guard let lesson = lessons[slug] else {
            throw NSError(domain: "Pack", code: 2, userInfo: [NSLocalizedDescriptionKey: "no lesson \(slug) in the pack"])
        }
        return lesson
    }

    /// The syllabus topics of `ageGroup`, in order.
    func syllabusTopics(_ ageGroup: String) throws -> [(key: String, lessons: Int)] {
        guard let topics = groups[ageGroup], !topics.isEmpty else {
            throw NSError(domain: "Pack", code: 6, userInfo: [NSLocalizedDescriptionKey: "no \(ageGroup) topic in syllabus.json"])
        }
        return topics
    }

    /// SK-071 (29/11): the lessons of the syllabus topic `key` the app shows (not archived), by
    /// their number in the topic.
    func lessons(ofTopic key: String) -> [(number: Int, lesson: Lesson)] {
        lessons.values
            .compactMap { lesson in places[lesson.id].flatMap { $0.topic == key && !lesson.archived ? ($0.number, lesson) : nil } }
            .sorted { $0.number < $1.number }
    }

    /// SK-116: every lesson the app shows whose Chơi is an `arrange_board`, with its age group,
    /// topic and number, in syllabus order (age group, topic, lesson).
    func arrangeLessons() -> [(group: String, topic: String, number: Int, lesson: Lesson)] {
        let order = ["explorer", "discoverer", "scientist"]
        var found: [(group: String, topic: String, number: Int, lesson: Lesson)] = []
        for group in order {
            for topic in groups[group] ?? [] {
                for (number, lesson) in lessons(ofTopic: topic.key) where (lesson.raw["play"] as? [String: Any])?["type"] as? String == "arrange_board" {
                    found.append((group, topic.key, number, lesson))
                }
            }
        }
        return found
    }

    /// SK-134: the age group (`explorer`, `discoverer`, `scientist`) of the lesson's syllabus
    /// topic, nil when the lesson is in no topic.
    func ageGroup(of lesson: Lesson) -> String? {
        guard let topic = places[lesson.id]?.topic else { return nil }
        return groups.first { $0.value.contains { $0.key == topic } }?.key
    }

    func topicKey(of lesson: Lesson) throws -> String {
        guard let place = places[lesson.id] else {
            throw NSError(domain: "Pack", code: 3, userInfo: [NSLocalizedDescriptionKey: "lesson \(lesson.slug) is in no topic of syllabus.json"])
        }
        return place.topic
    }

    func number(of lesson: Lesson) throws -> Int {
        guard let place = places[lesson.id] else {
            throw NSError(domain: "Pack", code: 3, userInfo: [NSLocalizedDescriptionKey: "lesson \(lesson.slug) is in no topic of syllabus.json"])
        }
        return place.number
    }

    static func repoRoot(from file: String = #filePath) throws -> URL {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/" {
            if FileManager.default.fileExists(atPath: dir.appendingPathComponent("content/syllabus.json").path) { return dir }
            dir.deleteLastPathComponent()
        }
        throw NSError(domain: "Pack", code: 4, userInfo: [NSLocalizedDescriptionKey: "no repo root above \(file)"])
    }
}

extension PackPlay {
    /// SK-134 vòng 2 (ios-dev 08/12): Chơi `arrange_board` (already open) the way the lesson's age
    /// group plays it, then the arrow. Explorer: one place at a time, a tap on a card answers the
    /// lit place (`PlayDrag.arrangeAll`, SK-080). Discoverer (SK-117) and Scientist: a card, then
    /// its place, every free place, one check (`arrangeBoard`); `PlayDrag.arrangeAll` never fills
    /// such a board, so `lesson.play.done` never comes. A lesson in no syllabus topic: the screen
    /// decides (only the card → place board has `lesson.arrange.check`).
    static func playBoard(_ lesson: Pack.Lesson, of pack: Pack, in app: XCUIApplication, test: XCTestCase,
                          file: StaticString = #filePath, line: UInt = #line) {
        let explorer = pack.ageGroup(of: lesson).map { $0 == "explorer" }
            ?? !app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 3)
        if explorer {
            PlayDrag.arrangeAll(app, lesson.arrangeCards, slug: lesson.slug, file: file, line: line)
        } else {
            arrangeBoard(lesson, in: app, test: test, shot: "board-filled-\(lesson.slug)", file: file, line: line)
        }
    }
}
