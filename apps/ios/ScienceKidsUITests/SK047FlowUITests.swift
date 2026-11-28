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

    /// The golden flow of a Discoverer lesson: Khởi động → Học → Chơi → Quiz → Tổng kết (2 pages)
    /// → Thưởng, with the hint opened on q4 (SK-047: the point still counts).
    func testDiscovererGoldenFlowWithHintAndRecap() throws {
        let lesson = try pack.lesson("vi-sao-ta-phai-tho")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app)

        for item in lesson.quiz {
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
            XCTAssertEqual(label.contains("Sắp có"), index >= 10, "\(topic.key): '\(label)'")
            XCTAssertFalse(label.contains("?."), "\(topic.key): '\(label)'")
        }
        XCTAssertFalse(app.buttons["home.topic.healthy-eating"].exists || app.buttons["home.topic.an-uong-lanh-manh"].exists, "Ăn uống lành mạnh on the map")

        // #1–#10: every lesson of the syllabus is a playable row, none "Sắp có".
        var playable = 0
        for topic in discoverer.prefix(10) {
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
        XCTAssertEqual(playable, 67, "#1–#10 playable lessons (SK-068)")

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
        let app = XCUIApplication()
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
        while !(topic.exists && topic.isHittable), swipes < 14 {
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
    /// SK-059: a tap on a shelf picture opens it big (the tray does not change) and the close
    /// button shuts it; a long press then a drag onto the tray picks it; a picked picture still
    /// opens big; a drop outside the tray changes nothing; a drag from the tray to the shelf takes
    /// it off.
    func testShelfTapZoomsAndDragPicks() throws {
        let lesson = try pack.lesson("vi-sao-ta-phai-tho")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app, stopAtPlay: true)
        let keys = lesson.trayOneOfEachGroup
        XCTAssertGreaterThanOrEqual(keys.count, 2)
        let first = keys[0], second = keys[1]

        tapElement(app, "lesson.shelf.\(first)")
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "a tap opens the big view")
        XCTAssertFalse(app.buttons["lesson.tray.\(first)"].exists, "a tap does not pick")
        XCTAssertTrue(app.buttons["lesson.play.zoom.listen"].exists)
        tapElement(app, "lesson.play.zoom.close")
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3), "close shuts the big view")

        PlayDrag.pick(app, first)
        tapElement(app, "lesson.shelf.\(first)")
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForExistence(timeout: 3), "a picked picture opens big")
        tapElement(app, "lesson.play.zoom.close")
        XCTAssertTrue(app.buttons["lesson.tray.\(first)"].exists, "and stays picked")

        let shelfSecond = app.buttons["lesson.shelf.\(second)"].firstMatch
        shelfSecond.press(forDuration: 0.6, thenDragTo: app.buttons["lesson.shelf.\(first)"].firstMatch)
        XCTAssertFalse(app.buttons["lesson.tray.\(second)"].waitForExistence(timeout: 1.5), "a drop on the shelf does not pick")

        app.buttons["lesson.tray.\(first)"].firstMatch.press(forDuration: 0.6, thenDragTo: shelfSecond)
        XCTAssertTrue(app.buttons["lesson.tray.\(first)"].firstMatch.waitForNonExistence(timeout: 3), "a drag out of the tray takes it off")
    }

    /// SK-072 on Explorer *Bắc Cực* (`fill_no_limit`): no group chips; a `limit` item dropped on
    /// the tray never goes on it (no check on the shelf, the voice and the bubble say
    /// `has_limited`); three right items of one group fill the tray; a `limit` item after that
    /// still bounces back, the tray stays done (message `balanced`, arrow kept); a tap on a pick
    /// takes it off. Needs the pack built after SK-072 (skipped on an older pack).
    func testSK072ExplorerTrayRefusesWrongItems() throws {
        let lesson = try pack.lesson("bac-cuc")
        try XCTSkipUnless(lesson.traySuccessWhen == "fill_no_limit", "pack before SK-072: \(lesson.traySuccessWhen)")
        let app = launch(openLesson: lesson.id, reset: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app, stopAtPlay: true)
        let message = element(app, "lesson.play.message")
        func says(_ key: String) -> Bool {
            let text = lesson.trayMessage(key)
            return message.label.contains(text.en) || message.label.contains(text.vi)
        }
        XCTAssertTrue(app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.meter.'")).count == 0,
                      "Explorer: no group chips")
        let limit = try XCTUnwrap(lesson.trayGroups(role: "limit").first.flatMap { lesson.trayItems(of: $0).first }, "a trap item")
        let fullGroup = try XCTUnwrap(lesson.trayGroups(role: "required").first { lesson.trayItems(of: $0).count >= lesson.trayCapacity },
                                      "a group with \(lesson.trayCapacity) items")
        let same = Array(lesson.trayItems(of: fullGroup).prefix(lesson.trayCapacity))

        PlayDrag.pick(app, limit, expectOnTray: false)
        XCTAssertFalse(app.buttons["lesson.tray.\(limit)"].waitForExistence(timeout: 1.5), "the trap item never goes on the tray")
        XCTAssertFalse(app.buttons["lesson.shelf.\(limit)"].isSelected, "no check on the trap item")
        XCTAssertTrue(says("has_limited"), "refused: \(message.label)")
        shot(app, "sk072-01-explorer-refused")

        for key in same { PlayDrag.pick(app, key) }
        let done = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(done.waitForExistence(timeout: 5), "\(same) (one group) fill the tray")
        XCTAssertTrue(says("balanced"), "done: \(message.label)")
        PlayDrag.pick(app, limit, expectOnTray: false)
        XCTAssertFalse(app.buttons["lesson.tray.\(limit)"].waitForExistence(timeout: 1.5))
        XCTAssertTrue(done.exists, "a refused item after success keeps the arrow")
        XCTAssertTrue(says("balanced"), "the tray's message stays balanced: \(message.label)")
        shot(app, "sk072-02-explorer-done-refused")

        PlayDrag.unpick(app, same[0])
        XCTAssertTrue(app.buttons["lesson.tray.\(same[0])"].waitForNonExistence(timeout: 3), "a tap on a pick takes it off")
        XCTAssertTrue(says("start"), "fill_no_limit, not full: start (\(message.label))")
    }

    // MARK: - SK-073: no big view by mistake, easier drag, the big view's Pick button

    /// `nui-song-va-bien/03` (Explorer, 6 items, the page fits on iPhone 16): Chơi, fresh.
    /// `contentSize`: the text size (`UICTContentSizeCategory…`). Prints the drag mode the screen
    /// chose (`-SKPlayProbe`), so the run's log says which lesson dragged how (T3).
    private func openSK073Play(_ slug: String, reduceMotion: Bool, profile: String = "YES",
                               contentSize: String? = nil) throws -> (XCUIApplication, Pack.Lesson) {
        let lesson = try pack.lesson(slug)
        let app = launch(openLesson: lesson.id, reset: true, reduceMotion: reduceMotion, profile: profile, contentSize: contentSize)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app, stopAtPlay: true)
        sleep(1)  // the screen's reveal
        printDragMode(app, "\(slug) (\(profile)\(contentSize.map { ", \($0)" } ?? ""))")
        return (app, lesson)
    }

    /// T3: the drag mode Chơi chose now (`lesson.play.dragmode.<mode>` of `-SKPlayProbe`), `nil`
    /// without the probe.
    private func dragMode(_ app: XCUIApplication) -> (mode: String, detail: String)? {
        let probe = app.descendants(matching: .any).matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.play.dragmode.'")).firstMatch
        guard probe.waitForExistence(timeout: 3) else { return nil }
        return (probe.identifier.replacingOccurrences(of: "lesson.play.dragmode.", with: ""), probe.value as? String ?? "")
    }

    private func printDragMode(_ app: XCUIApplication, _ name: String) {
        let mode = dragMode(app)
        print("SK-073 play drag mode \(name): \(mode?.mode ?? "no probe") · \(mode?.detail ?? "")")
    }

    private func trayCount(_ app: XCUIApplication) -> Int {
        app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.tray.'")).count
    }

    /// A1/A2 and B1 (motion on): a press then a 40 pt sideways move, let go on the shelf, never
    /// opens the big view (the picture goes home, the tray stays empty); a quick tap opens it; a
    /// 0.05 s press then a drag picks; a still 0.25 s hold then a drag picks; a still 0.25 s hold
    /// let go opens nothing.
    func testSK073DragNeverOpensTheBigView() throws {
        let (app, _) = try openSK073Play("dong-bang-va-ruong-lua", reduceMotion: false)
        let zoom = element(app, "lesson.play.zoom")
        let tray = element(app, "lesson.play.tray")
        let field = app.buttons["lesson.shelf.tray_fields"].firstMatch
        XCTAssertTrue(field.waitForExistence(timeout: 5))

        let start = field.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5))
        start.press(forDuration: 0.05, thenDragTo: start.withOffset(CGVector(dx: 40, dy: 0)))
        XCTAssertFalse(zoom.waitForExistence(timeout: 1.5), "a sideways drag opened the big view")
        XCTAssertEqual(trayCount(app), 0, "a drop on the shelf picks nothing")
        usleep(PlayDrag.settle)

        field.tap()
        XCTAssertTrue(zoom.waitForExistence(timeout: 3), "a quick tap opens the big view")
        shot(app, "sk073-01-zoom-pick")
        tapElement(app, "lesson.play.zoom.close")
        XCTAssertTrue(zoom.waitForNonExistence(timeout: 3))
        XCTAssertEqual(trayCount(app), 0, "closing changes nothing")

        field.press(forDuration: 0.05, thenDragTo: tray)
        XCTAssertTrue(app.buttons["lesson.tray.tray_fields"].firstMatch.waitForExistence(timeout: 3), "0.05 s then a drag picks (page fits)")
        usleep(PlayDrag.settle)

        let village = app.buttons["lesson.shelf.tray_village"].firstMatch
        village.press(forDuration: 0.25)
        XCTAssertFalse(zoom.waitForExistence(timeout: 1.5), "a still hold let go does not open the big view")
        XCTAssertFalse(app.buttons["lesson.tray.tray_village"].exists)
        usleep(PlayDrag.settle)
        village.press(forDuration: 0.25, thenDragTo: tray)
        XCTAssertTrue(app.buttons["lesson.tray.tray_village"].firstMatch.waitForExistence(timeout: 3), "a 0.25 s hold then a drag picks")
    }

    /// C1–C4 (motion on): Pick in the big view picks without a drag; a picked item has no Pick;
    /// three right items by the button finish the tray (`balanced`, the arrow to the quiz).
    func testSK073PickButtonFillsTheTray() throws {
        let (app, lesson) = try openSK073Play("dong-bang-va-ruong-lua", reduceMotion: false)
        let zoom = element(app, "lesson.play.zoom")
        let pick = app.buttons["lesson.play.zoom.pick"].firstMatch
        let window = app.windows.firstMatch.frame

        tapElement(app, "lesson.shelf.tray_fields")
        XCTAssertTrue(pick.waitForExistence(timeout: 3), "an item not picked has Pick")
        XCTAssertGreaterThanOrEqual(pick.frame.height, 72, "Explorer touch target")
        XCTAssertTrue(window.contains(pick.frame), "Pick on the screen: \(pick.frame)")
        XCTAssertTrue(pick.isHittable)
        pick.tap()
        XCTAssertTrue(zoom.waitForNonExistence(timeout: 3), "the big view fades out")
        XCTAssertTrue(app.buttons["lesson.tray.tray_fields"].firstMatch.waitForExistence(timeout: 3), "on the tray")
        XCTAssertTrue(app.buttons["lesson.shelf.tray_fields"].isSelected, "the shelf cell has the check")
        usleep(PlayDrag.settle)

        tapElement(app, "lesson.shelf.tray_fields")
        XCTAssertTrue(zoom.waitForExistence(timeout: 3))
        XCTAssertFalse(pick.exists, "a picked item has no Pick")
        tapElement(app, "lesson.play.zoom.close")
        XCTAssertTrue(zoom.waitForNonExistence(timeout: 3))

        for key in ["tray_young_rice", "tray_village"] {
            tapElement(app, "lesson.shelf.\(key)")
            XCTAssertTrue(pick.waitForExistence(timeout: 3))
            pick.tap()
            XCTAssertTrue(app.buttons["lesson.tray.\(key)"].firstMatch.waitForExistence(timeout: 3), "\(key) on the tray")
            usleep(PlayDrag.settle)
        }
        XCTAssertTrue(app.buttons["lesson.play.done"].firstMatch.waitForExistence(timeout: 5), "three right items by the button")
        let message = element(app, "lesson.play.message").label
        let balanced = lesson.trayMessage("balanced")
        XCTAssertTrue(message.contains(balanced.en) || message.contains(balanced.vi), "balanced: \(message)")
        shot(app, "sk073-02-picked-by-button")
    }

    /// C1, C4 refused: the penguin of *Bắc Cực* has Pick like every item; pressed, the big view
    /// closes, nothing goes on the tray, no check, the bubble says `has_limited`.
    func testSK073PickButtonRefusesTheTrap() throws {
        let (app, lesson) = try openSK073Play("bac-cuc", reduceMotion: false)
        tapElement(app, "lesson.shelf.tray_penguin")
        let pick = app.buttons["lesson.play.zoom.pick"].firstMatch
        XCTAssertTrue(pick.waitForExistence(timeout: 3), "a trap item has Pick too (neutral shelf)")
        pick.tap()
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
        sleep(1)
        XCTAssertEqual(trayCount(app), 0, "refused")
        XCTAssertFalse(app.buttons["lesson.shelf.tray_penguin"].isSelected, "no check")
        let message = element(app, "lesson.play.message").label
        let limited = lesson.trayMessage("has_limited")
        XCTAssertTrue(message.contains(limited.en) || message.contains(limited.vi), "has_limited: \(message)")
        shot(app, "sk073-03-pick-refused")
    }

    /// C4 full (Discoverer *Khủng long là gì*): a tray full but not right (two giants and a
    /// small one), then Pick on one more: the tray stays, the message is `full`.
    func testSK073PickButtonOnAFullTray() throws {
        let (app, lesson) = try openSK073Play("khung-long-la-gi", reduceMotion: true)
        for key in ["tray_long_neck", "tray_t_rex", "tray_chicken_size"] { PlayDrag.pick(app, key) }
        tapElement(app, "lesson.shelf.tray_triceratops")
        let pick = app.buttons["lesson.play.zoom.pick"].firstMatch
        XCTAssertTrue(pick.waitForExistence(timeout: 3))
        XCTAssertGreaterThanOrEqual(pick.frame.height, 56, "Discoverer touch target")
        pick.tap()
        XCTAssertTrue(element(app, "lesson.play.zoom").waitForNonExistence(timeout: 3))
        sleep(1)
        XCTAssertEqual(trayCount(app), 3, "full: the tray stays")
        XCTAssertFalse(app.buttons["lesson.tray.tray_triceratops"].exists)
        let message = element(app, "lesson.play.message").label
        let full = lesson.trayMessage("full")
        XCTAssertTrue(message.contains(full.en) || message.contains(full.vi), "full: \(message)")
    }

    /// C4: a fast double tap on Pick adds one item. Reduce Motion: the item is on the tray at once.
    func testSK073PickButtonDoubleTapAndReduceMotion() throws {
        let (app, _) = try openSK073Play("dong-bang-va-ruong-lua", reduceMotion: true)
        tapElement(app, "lesson.shelf.tray_fields")
        let pick = app.buttons["lesson.play.zoom.pick"].firstMatch
        XCTAssertTrue(pick.waitForExistence(timeout: 3))
        pick.doubleTap()
        XCTAssertTrue(app.buttons["lesson.tray.tray_fields"].firstMatch.waitForExistence(timeout: 1), "Reduce Motion: at once")
        sleep(1)
        XCTAssertEqual(trayCount(app), 1, "a double tap adds one item")
    }

    /// T7: the same fast double tap with motion on (the sheet fades 0.24 s, the picture flies
    /// 0.22 s): one item on the tray, the big view gone, nothing else opened.
    func testSK073PickButtonDoubleTapWithMotion() throws {
        let (app, _) = try openSK073Play("dong-bang-va-ruong-lua", reduceMotion: false)
        tapElement(app, "lesson.shelf.tray_fields")
        let pick = app.buttons["lesson.play.zoom.pick"].firstMatch
        XCTAssertTrue(pick.waitForExistence(timeout: 3))
        pick.doubleTap()
        XCTAssertTrue(app.buttons["lesson.tray.tray_fields"].firstMatch.waitForExistence(timeout: 3), "on the tray after the flight")
        sleep(1)
        XCTAssertEqual(trayCount(app), 1, "a double tap adds one item")
        XCTAssertFalse(element(app, "lesson.play.zoom").exists, "the second tap opened nothing")
    }

    /// T3, B "the page scrolls" (Discoverer *Khủng long là gì*, 10 pictures, the largest text):
    /// a vertical swipe that starts on a picture scrolls the page and lifts nothing; a still 0.25 s
    /// hold then a drag puts a picture on the tray. Skipped when this device fits the page even
    /// then (the mode is then checked by `PlayDragModeTests` only).
    func testSK073HoldModeScrollsAndHoldDrags() throws {
        let (app, _) = try openSK073Play("khung-long-la-gi", reduceMotion: true,
                                         contentSize: "UICTContentSizeCategoryAccessibilityXXXL")
        let mode = dragMode(app)
        try XCTSkipUnless(mode?.mode == "hold", "the page fits at the largest text here: \(mode?.mode ?? "no probe") \(mode?.detail ?? "")")
        shot(app, "sk073-05-hold-top")
        let tray = element(app, "lesson.play.tray")
        let zoom = element(app, "lesson.play.zoom")
        let cells = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.shelf.'"))
        XCTAssertTrue(cells.firstMatch.waitForExistence(timeout: 5))
        XCTAssertGreaterThanOrEqual(cells.count, 3)

        // Hold still 0.25 s, then drag into the tray: picked.
        let held = cells.element(boundBy: 0)
        let heldKey = held.identifier.replacingOccurrences(of: "lesson.shelf.", with: "")
        held.press(forDuration: 0.25, thenDragTo: tray)
        XCTAssertTrue(app.buttons["lesson.tray.\(heldKey)"].firstMatch.waitForExistence(timeout: 3), "a 0.25 s hold then a drag picks")
        usleep(PlayDrag.settle)

        // A swipe up from another picture: the page scrolls, nothing lifts, nothing opens.
        let swiped = cells.element(boundBy: 1)
        let before = swiped.frame.minY
        swiped.swipeUp(velocity: .default)
        sleep(1)
        XCTAssertLessThan(swiped.frame.minY, before - 5, "the page did not scroll (\(before) → \(swiped.frame.minY))")
        XCTAssertEqual(trayCount(app), 1, "a swipe lifted a picture")
        XCTAssertFalse(zoom.exists, "a swipe opened the big view")
        shot(app, "sk073-06-hold-scrolled")
    }

    /// T8, D (no `-SKNoPlayHint`, a fresh profile): Chơi shows the new first hint in the bubble
    /// (the words of `lesson.play.hint.first.explorer` in the string catalog) with the hand, which
    /// only taps (D2 after T5); the hint then gives way to the lesson's message. The same child
    /// opening Chơi again sees no hint.
    func testSK073FirstHintOnceForANewProfile() throws {
        let lesson = try pack.lesson("dong-bang-va-ruong-lua")
        let expected = try StringCatalog.load().value(of: "lesson.play.hint.first.explorer")
        XCTAssertFalse(expected.en.isEmpty || expected.vi.isEmpty, "the catalog has both languages")
        let app = launch(openLesson: lesson.id, reset: true, hint: true)
        open(lesson, in: app)
        playWarmupLearnPlay(lesson, in: app, stopAtPlay: true, playAnchor: "lesson.play.hint")
        let bubble = element(app, "lesson.play.hint")
        XCTAssertTrue(bubble.exists, "the first hint in the bubble; \(screenNow(app))")
        XCTAssertTrue([expected.en, expected.vi].contains(bubble.label), "the new first hint, got: \(bubble.label)")
        let hand = element(app, "lesson.play.hint.hand")
        XCTAssertTrue(hand.waitForExistence(timeout: 3), "the hint's hand shows")
        XCTAssertEqual(hand.value as? String, "tap", "D2: the first hint's hand only taps")
        printDragMode(app, "\(lesson.slug) with the first hint")
        shot(app, "sk073-07-first-hint")
        // Reduce Motion: the still hand stays 6 s, then the lesson's own message.
        XCTAssertTrue(element(app, "lesson.play.message").waitForExistence(timeout: 12), "the hint gives way to the message")
        XCTAssertFalse(bubble.exists)
        XCTAssertFalse(hand.exists)
        app.terminate()

        // The same child, Chơi again (the attempt reopens where it stopped): no hint.
        let again = launch(openLesson: lesson.id, hint: true)
        let message = element(again, "lesson.play.message")
        let hint = element(again, "lesson.play.hint")
        var waited = 0
        while !message.exists, !hint.exists, waited < 200 {
            usleep(100_000)
            waited += 1
        }
        XCTAssertTrue(message.exists || hint.exists, "Chơi did not reopen; \(screenNow(again))")
        XCTAssertFalse(hint.exists, "the hint showed a second time")
        XCTAssertFalse(element(again, "lesson.play.hint.hand").exists, "the hand showed a second time")
        shot(again, "sk073-08-no-hint-again")
    }

    /// C3: the button is there in every language mode (the printed words, "Pick it · Chọn" /
    /// "Chọn" / "Pick it", are checked by `PlayPickTitleTests`; the VoiceOver label is the
    /// device's "Pick it"). Screenshots for the printed words.
    func testSK073PickButtonInEachLanguageMode() throws {
        for (slug, profile, name) in [("dong-bang-va-ruong-lua", "bilingual", "explorer-both"),
                                      ("dong-bang-va-ruong-lua", "vi_first", "explorer-vi"),
                                      ("khung-long-la-gi", "bilingual", "discoverer-both")] {
            let (app, _) = try openSK073Play(slug, reduceMotion: true, profile: profile)
            let first = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'lesson.shelf.'")).firstMatch
            XCTAssertTrue(first.waitForExistence(timeout: 5))
            first.tap()
            let pick = app.buttons["lesson.play.zoom.pick"].firstMatch
            XCTAssertTrue(pick.waitForExistence(timeout: 3), "\(name): Pick")
            XCTAssertEqual(pick.label, "Pick it", "\(name): VoiceOver label in the device's language")
            shot(app, "sk073-04-pick-\(name)")
            app.terminate()
        }
    }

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
        let app = XCUIApplication()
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

    /// Khởi động (every question right), the picture book (every page), and the tray (one food of
    /// every required group), up to the first quiz question.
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
            for card in lesson.sortCards {
                tapElement(app, "lesson.shelf.\(card.key)")
                let mini = app.buttons["lesson.play.zoom.sort.\(card.group)"].firstMatch
                XCTAssertTrue(mini.waitForExistence(timeout: 3), "small basket \(card.group) (\(lesson.slug))")
                mini.tap()
                XCTAssertTrue(app.buttons["lesson.shelf.\(card.key)"].firstMatch.waitForNonExistence(timeout: 3), "\(card.key) in its basket (\(lesson.slug))")
                usleep(PlayDrag.settle)
            }
            let sorted = app.buttons["lesson.play.done"].firstMatch
            XCTAssertTrue(sorted.waitForExistence(timeout: 5), "the baskets are not done (\(lesson.slug))")
            sorted.tap()
            return
        }
        if lesson.trayRequired.isEmpty { return }
        XCTAssertTrue(element(app, playAnchor).waitForExistence(timeout: 10), "Chơi did not open (\(lesson.slug)); \(screenNow(app))")
        if stopAtPlay { return }
        for key in lesson.trayOneOfEachGroup { tapShelf(app, key) }
        let done = app.buttons["lesson.play.done"].firstMatch
        XCTAssertTrue(done.waitForExistence(timeout: 5), "the tray is not balanced (\(lesson.slug))")
        done.tap()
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

    /// Taps a shelf item and checks it reached the tray (tapping one already on the tray takes
    /// it off again, so a missed tap must not pass unnoticed).
    private func tapShelf(_ app: XCUIApplication, _ key: String, file: StaticString = #filePath, line: UInt = #line) {
        // SK-059: a tap on the shelf opens the picture big; a drag picks it.
        PlayDrag.pick(app, key, file: file, line: line)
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
        /// SK-071: the cards of a `sort_into_groups` Chơi and their baskets (empty for a tray).
        var sortCards: [(key: String, group: String)] {
            guard play?["type"] as? String == "sort_into_groups" else { return [] }
            return (play?["items"] as? [[String: Any]] ?? []).map { ($0["key"] as? String ?? "", $0["group"] as? String ?? "") }
        }
        var trayRequired: [String] {
            (play?["groups"] as? [[String: Any]] ?? []).filter { $0["role"] as? String == "required" }.compactMap { $0["key"] as? String }
        }
        /// One food of every required group: a balanced tray (`buildTray`). SK-072: with
        /// `fill_no_limit` (Explorer) topped up to `capacity` with other items not of a limit group.
        var trayOneOfEachGroup: [String] {
            let items = play?["items"] as? [[String: Any]] ?? []
            var keys = trayRequired.compactMap { group in
                items.first { $0["group"] as? String == group }?["key"] as? String
            }
            if traySuccessWhen == "fill_no_limit" {
                let limit = Set(trayGroups(role: "limit"))
                let others = items.filter { !limit.contains($0["group"] as? String ?? "") }
                    .compactMap { $0["key"] as? String }.filter { !keys.contains($0) }
                keys += others.prefix(max(0, trayCapacity - keys.count))
            }
            return keys
        }
        /// SK-072: `success_when` of the tray (`all_required_and_no_limit` when absent).
        var traySuccessWhen: String { play?["success_when"] as? String ?? "all_required_and_no_limit" }
        var trayCapacity: Int { play?["capacity"] as? Int ?? 0 }
        func trayGroups(role: String) -> [String] {
            (play?["groups"] as? [[String: Any]] ?? []).filter { $0["role"] as? String == role }.compactMap { $0["key"] as? String }
        }
        /// Item keys of a tray group, in the content's order.
        func trayItems(of group: String) -> [String] {
            (play?["items"] as? [[String: Any]] ?? []).filter { $0["group"] as? String == group }.compactMap { $0["key"] as? String }
        }
        /// A tray message (`start`, `balanced`, `has_limited`…), EN and VI.
        func trayMessage(_ key: String) -> (en: String, vi: String) {
            let text = (play?["messages"] as? [String: Any])?[key] as? [String: Any]
            return (text?["en"] as? String ?? "<no \(key)>", text?["vi"] as? String ?? "<no \(key)>")
        }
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

    private static func repoRoot(from file: String) throws -> URL {
        var dir = URL(fileURLWithPath: file).deletingLastPathComponent()
        while dir.path != "/" {
            if FileManager.default.fileExists(atPath: dir.appendingPathComponent("content/syllabus.json").path) { return dir }
            dir.deleteLastPathComponent()
        }
        throw NSError(domain: "Pack", code: 4, userInfo: [NSLocalizedDescriptionKey: "no repo root above \(file)"])
    }
}
