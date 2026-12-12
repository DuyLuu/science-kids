import XCTest

/// SK-117 lô 1–2 on the built pack the app embeds (`content/.build/pack`, `44778bfee12d`):
/// Discoverer *Oceans* (`new-oceans`, slug `dai-duong`, 8 lessons) and *Water changes state*
/// (`introduction-to-states-of-matter-and-changing-states`, slug `nuoc-doi-dang`, 7 lessons) lost
/// the old tray for the new Chơi (baskets or `arrange_board`).
///
/// - `testOceansLesson8RowToReward`: *dai-duong* lesson 8 (capstone, `row` of 6 places, one fixed)
///   from Khởi động to Thưởng: the board right at the first check, the quiz all right, Tổng kết.
/// - `testWaterLesson6StackToReward`: *nuoc-doi-dang* lesson 6 (`stack` of 3 tiers on a background
///   picture) to Thưởng. The picture is hidden from VoiceOver, so it is checked in the pack and
///   by eye on the shot `sk117-w6-00-board`.
/// - `testEveryLessonOfBothTopicsOpensItsPlay`: the 15 lessons, opened right at Chơi
///   (`-SKOpenAtPlay`): every one shows its baskets or its board (no lesson skips Chơi any more,
///   which is what an old tray did after SK-078); the pack's `play` of each is one of the two.
///
/// SK-117 lô 3 (pack `a4640f32a8dd`, 05/12): Discoverer #7 *The Solar System* (`new-solar-system`,
/// slug `he-mat-troi`, 8 lessons).
///
/// - `testSolarLesson4CycleToReward`: lesson 4 *The Moon: full and crescent* (`cycle` board) to
///   Thưởng.
/// - `testSolarLesson8ThreeBasketsToReward`: lesson 8 (capstone, `sort_into_groups` with three
///   baskets) to Thưởng: every card into its basket, the quiz all right, Tổng kết.
/// - `testEverySolarLessonOpensItsPlay`: the 8 lessons opened right at Chơi, each shows its baskets
///   or its board (no tray left).
///
/// SK-117 lô 4 and lô 5 (pack `8c007520b447`, 06/12, lượt 10): the last 13 trays; with them
/// Discoverer is 97/97 on the new Chơi (`ContentPackTests.builtPackDiscovererHasNoBuildTray`).
/// Lô 4: *Earth's surface* (`new-earth-surface`) lessons 3, 5 · *Dinosaurs* (`new-dinosaurs`)
/// lessons 1, 5 · *Breathing* (`new-breathing`) lessons 2, 3. Lô 5: *Brain* (`new-brain`) lesson 2 ·
/// *Weather* (`new-weather`) lesson 4 · *Rocks and soils* (`rocks-and-soils`) lessons 3, 12, 13,
/// 14 · *Rivers and lakes* (`new-rivers-and-lakes`) lesson 7.
///
/// - `testDinosaursLesson5AxisSixToReward`: *khung-long* lesson 5 (`axis` of 6 places, staggered)
///   to Thưởng; before the check every card name, in the bank and in its place, prints whole at
///   0.85 (the SK-116 probe, `SK116ArrangeLabelsUITests.seenWhole`): the six-place axis kept (pm
///   lượt 10, `row` the fallback).
/// - `testRocksLesson14StackFiveToReward`: *da-va-dat* lesson 14 (`stack` of 5 tiers on a
///   background picture) to Thưởng; every tier's picture probe `ok` (shows whole).
/// - `testEveryBatch4LessonOpensItsPlay` (6 lessons), `testEveryBatch5LessonOpensItsPlay` (7):
///   each opened right at Chơi shows its baskets or its board.
///
/// SK-131 (pack `2e2a56aee253`, 07/12): *Earth's surface* (`new-earth-surface`, bundled) rewritten
/// to the K1–K16 rubric (SK-125 lô 1; words, hints, one card of q2 in lessons 1 and 4, two
/// lesson 3 and four lesson 4 words left).
///
/// - `testEarthLesson3StackToReward`: lesson 3 *Inside the Earth* (`stack` of 3 tiers on a
///   background picture) from Khởi động to Thưởng.
/// - `testEarthLesson4BasketsToReward`: lesson 4 *Volcanoes* (two baskets; q2 bank with the new
///   card, q4 `multi_choice` with a renamed choice) to Thưởng.
///
/// SK-134 (pack `090476bfe185`, 08/12): *Dinosaurs* (`new-dinosaurs`, bundled) and *Breathing*
/// (`new-breathing`) rewritten to the K1–K16 rubric (SK-125 lô 2). Already played to Thưởng on
/// the new words: *khung-long* lesson 5 (`testDinosaursLesson5AxisSixToReward`, Chơi untouched)
/// and *ho-hap* lesson 1 (`SK047FlowUITests.testDiscovererGoldenFlowWithHintAndRecap`, Tổng kết
/// checked against the pack). Two more lessons, each to Thưởng with Tổng kết checked against the
/// pack (every key point card's words, every new word on page 2, the objective):
///
/// - `testDinosaursLesson2BasketsToReward`: *khung-long* lesson 2 *What were dinosaurs?* (three
///   baskets; q5 with a renamed right choice, `version` 2; q2 with its own sky picture).
/// - `testBreathingLesson2RowToReward`: *ho-hap* lesson 2 *The journey of air* (`row` board of 3;
///   new word `food_pipe`, two words left).
///
/// SK-137 (08/12): *Brain* (`new-brain`) and *Weather* (`new-weather`) rewritten to the K1–K16
/// rubric (SK-125 lô 3); neither is bundled. Already played to Thưởng on the new words, read from
/// the pack: *nao-bo-va-giac-quan* lesson 1
/// (`SK071PackPlayThroughUITests.testDiscovererRealBasketsToReward`, XP checked) and lesson 1 of
/// both topics with the hint on q1 (`SK047FlowUITests.testOneLessonOfEveryOtherDiscovererTopic`).
/// Two more lessons, each to Thưởng with Tổng kết checked against the pack
/// (`PackPlay.recapToRewardCheckingPack`):
///
/// - `testBrainLesson2RowToReward`: *nao-bo-va-giac-quan* lesson 2 *Nerves carry messages*
///   (`row` board; key point 1 and Học reworded, `backbone` left; `brain` a fourth vocab card
///   but not in `word_list`, so Tổng kết shows three words: nerve, message, spinal cord).
/// - `testWeatherLesson3BasketsToReward`: *thoi-tiet-va-thien-tai* lesson 3 (rebuilt: key point 2,
///   every Học group, words typhoon, eye, hurricane; `spin` left; two baskets).
///
/// SK-139 / SK-140 (08/12): *Rocks and soils* (`rocks-and-soils`, not bundled) rewritten to the
/// K1–K16 rubric (SK-125 lô 4), lessons 01–07 (SK-139) and 08–14 (SK-140). Already played on the
/// new words, read from the pack: lesson 7 q4 `order_sequence` (card `q4_decay` reworded, keys and
/// order kept; `SK047FlowUITests.testOrderSequenceLocksCardsInPlace`) and lesson 11 q4
/// `picture_bar_chart` (`SK047FlowUITests.testChartQuestionShowsItsBars`). To Thưởng with Tổng
/// kết checked against the pack (`PackPlay.recapToRewardCheckingPack`):
///
/// - `testRocksLesson7BasketsToReward` (SK-139): lesson 7 *How fossils are formed* (three
///   baskets, six fossils; q4 `order_sequence`; words sediment, imprint, amber; `decay`,
///   `minerals` and `resin` left, so Tổng kết must not show them).
/// - `testRocksLesson14StackFiveToReward` (SK-140, above): lesson 14 now also reads Tổng kết
///   against the pack (key points 1, 2 reworded; words outer core, inner core, liquid, solid;
///   q5 asks the outer core, `version` 4).
///
/// SK-144 (08/12): Discoverer #7 *The Solar System* (`new-solar-system`, not bundled) rewritten to
/// the K1–K16 rubric (SK-125 lô 5). Lesson 4 follows the sample review
/// (`docs/audit/sk-125-mau-truoc-sau.md` mục 2): Học four groups (the Moon rock group left), w2
/// new, q2 the new word `phase` (bank `q2_star`, `q2_cloud`, `q2_phase`), q4 three cards (the
/// nearly full Moon left), words `new_moon`, `phase` (`crater`, `moon_rock` left). Lesson 6 q2
/// `q2_mountains` for `q2_craters`; lesson 7 words `comet`, `meteorite`, `crater`
/// (`shooting_star`, `meteor_shower` left). `testEverySolarLessonOpensItsPlay` and
/// `testSolarLesson8ThreeBasketsToReward` (above) read the pack and need no change.
///
/// - `testSolarLesson4CycleToReward` (above) now plays through `playToRewardCheckingRecap`:
///   four Học pages, the `cycle` board, the quiz all right, Tổng kết read against the pack (one
///   card per key point with its words, `word_list` only, the objective), Thưởng. Shots
///   `sk144-s4-*`.
///
/// SK-148 (09/12): Discoverer #8 *Oceans* (`new-oceans`, not bundled) rewritten to the K1–K16
/// rubric (SK-125 lô 6). Lessons 2 and 8 reordered their Học groups so the last one answers the
/// axis question (key points now take groups 2, 4, 5 and 2, 3, 5, `KeyPointPicturesTests`); the
/// words `plain`, `crystal`, `algae`, `magnify` left. Chơi kept (`testEveryLessonOfBothTopicsOpensItsPlay`
/// reads the pack and needs no change).
///
/// - `testOceansLesson8RowToReward` (above) now plays through `playToRewardCheckingRecap`: five
///   Học pages in the new order, the `row` board, the quiz all right, Tổng kết read against the
///   pack (one card per key point with its words, `word_list` only, so no `magnify`; the
///   objective), Thưởng. Shots `sk148-o8-*`.
///
/// SK-152 (09/12): Discoverer #9 *Water changes state* (`introduction-to-states-of-matter-and-changing-states`,
/// not bundled) rewritten to the K1–K16 rubric (SK-125 lô 7). Lessons 2, 3, 5, 6 and 7 reordered
/// their Học groups so the last one answers the axis question (key points of 2, 3, 5, 7 now take
/// groups 2, 3, 5; lesson 6 reordered its key points too and keeps 2, 3, 4;
/// `KeyPointPicturesTests`); the words `degree` (lesson 4), `droplet` and `mist` (lesson 6)
/// left, `cloud` (lesson 6) new. Chơi kept, card keys too (lesson 6 `arrange_cloud` has a new
/// picture only), so `testEveryLessonOfBothTopicsOpensItsPlay` reads the pack and needs no change.
///
/// - `testWaterLesson6StackToReward` (above) now plays through `playToRewardCheckingRecap`: four
///   Học pages in the new order (Condensing last), the 3-tier `stack`, the quiz all right, Tổng
///   kết read against the pack (one card per key point with its words; `word_list` only, so no
///   `droplet`, no `mist`; the objective), Thưởng. Shots `sk152-w6-*`.
///
/// SK-155 (09/12): Discoverer #10 *Rivers and lakes* (`new-rivers-and-lakes`, slug
/// `song-ho-va-vong-tuan-hoan-nuoc`, not bundled) rewritten to the K1–K16 rubric (SK-125 lô 8).
/// Lessons 5 and 7 rebuilt and lesson 6 reordered so the last Học group answers the axis question
/// (key points of 5, 6, 7 now take groups 2, 3, 5; `KeyPointPicturesTests`); lesson 5 word `well`
/// left, w3 a new choice; lesson 6 Học has the cold-day idea back (Oak lesson 14 idea 6); lesson 7
/// w1, q2 new. Chơi kept (lesson 7 baskets already opened by `testEveryBatch5LessonOpensItsPlay`).
///
/// - `testRiversLesson6CycleToReward`: lesson 6 *The water cycle* (five Học pages in the new order,
///   The water cycle last; the 4-place `cycle` on its background picture, sea fixed; q5 an
///   `arrange_board` question) to Thưởng, Tổng kết read against the pack (one card per key point
///   with its words; `word_list` only; the objective). Shots `sk155-r6-*`.
/// - `testEveryRiversLessonOpensItsPlay`: the 7 lessons opened right at Chơi, each shows its
///   baskets or its board.
///
/// SK-157 (10/12): Discoverer #11 *How plants live* (`what-plants-do-and-what-they-need`, slug
/// `cay-song-the-nao`, not bundled) rewritten to the K1–K16 rubric (SK-125 lô 9). Lesson 5 key
/// points now take Học groups 1, 2, 4 (`KeyPointPicturesTests`); lesson 1 word `taproot` left,
/// `float` new, q2 `q2_leaves` for `q2_petals`; lesson 3 Học group `explore_store` left, q5
/// `q5_water` for `q5_sand`; lesson 6 words `nectar` left, `hive` now `nest`, `visit`, `fruit`
/// new, q3 `q3_rice` for `q3_sugarcane`. Chơi kept, card keys too, so `SK095PlantsUITests` (map,
/// lesson 1 baskets, lesson 9 axis) reads the pack and needs no change.
///
/// - `testPlantsLesson6RowToReward`: lesson 6 *Bees and butterflies help flowers* (four Học
///   pages; the 5-place `row` board; q5 an `arrange_board` question) to Thưởng, Tổng kết read
///   against the pack (one card per key point with its words; `word_list` only, so no `nectar`,
///   no `hive`; the objective). Shots `sk157-p6-*`.
/// - `testEveryPlantsLessonOpensItsPlay`: the 9 lessons opened right at Chơi, each shows its
///   baskets or its board.
///
/// SK-158 / SK-159 (10/12): Discoverer #12 *Light, shadows and rainbows*
/// (`introduction-to-light-and-shadows`, slug `anh-sang-bong-va-cau-vong`, 8 lessons) and #13
/// *Sounds in nature* (`introduction-to-sound`, slug `am-thanh-quanh-ta`, 7 lessons) rewritten to
/// the K1–K16 rubric (SK-125 lô 10). Key points unchanged against Học (`KeyPointPicturesTests`,
/// 15/15). #12: lesson 7 Học group 1 now "Most things reflect"; lesson 8 Chơi card names shortened;
/// lesson 5 Học group 3 "Same shape", q2 asks the `outline` another way (answer kept), q3
/// reworded; lesson 1 card `arrange_moonlit` "Full Moon night"; lesson 6 card fact "In the
/// tropics". #13: lesson 1 word `croak` left, `shake` new; lesson 5 Học `explore_rumble` left for
/// `explore_loud` ("High is not loud"), the `tray_low` basket picture moved from it; lesson 7 q2
/// `q2_grow` for `q2_freeze`, three card names of the `row` board reworded, w2 "a deep canyon"
/// (key `w2_gorge` kept); lesson 4 card `arrange_forest` "Deer by the forest". Card and basket
/// keys of Chơi kept, so `SK096LightUITests`
/// (map, lesson 4 baskets, lesson 8 row) and `SK097SoundsUITests` (map, lesson 1 baskets,
/// lesson 7 row) read the pack and need no change.
///
/// - `testLightLesson7BasketsToReward` (SK-158): lesson 7 *Reflections in water and mirrors*
///   (four Học pages; two baskets; q4 `order_sequence`) to Thưởng, Tổng kết read against the pack
///   (one card per key point with its words; `word_list` only, so no `ripple`; the objective).
///   Shots `sk158-l7-*`.
/// - `testSoundLesson5BasketsToReward` (SK-159): lesson 5 *High and low sounds*, the rebuilt
///   lesson (four Học pages with `explore_loud`, no `explore_rumble`; two baskets) to Thưởng,
///   Tổng kết read against the pack (`word_list` only, so no `peep`). Shots `sk159-s5-*`.
/// - `testEveryLightAndSoundLessonOpensItsPlay`: the 15 lessons opened right at Chơi, each shows
///   its baskets or its board.
///
/// SK-160 (10/12): Discoverer #14 *Caring for nature* (`living-things-and-the-environment`, slug
/// `bao-ve-thien-nhien`, 6 lessons) rewritten to the K1–K16 rubric (SK-125 lô 11). Key points
/// unchanged against Học (`KeyPointPicturesTests`, 6/6). Lesson 1 q2 wrong card `q2_chain` for
/// `q2_predator`; lesson 2 three EN names of the `cycle` board ("Lynx go up", "Hares go down",
/// "Lynx go down"); lesson 3 q1 new question (right answer "all the sea otters"), q3 option
/// `q3_more` for `q3_moon`; lesson 4 word `bare` for `shelter`; lesson 6 q1 now false. Chơi kind,
/// layout and card keys kept, so `SK098NatureUITests` (map, lesson 5 baskets, lesson 6 row) reads
/// the pack and needs no change.
///
/// - `testNaturePackRebuiltForSK160`: the pack carries those changes (no app; fails fast on a pack
///   not rebuilt after SK-160).
/// - `testNatureLesson1BasketsToReward`: lesson 1 *Food webs* (four Học pages; two baskets; q2
///   `fill_blank_bank`, q4 `order_sequence`) to Thưởng, Tổng kết read against the pack (one card
///   per key point with its words; `word_list` only, so no `grassland`; the objective). Shots
///   `sk160-n1-*`. Lessons 5 and 6 already play to Thưởng in `SK098NatureUITests`.
/// - `testEveryNatureLessonOpensItsPlay`: the 6 lessons opened right at Chơi, each shows its
///   baskets or its board.
///
/// Lessons, cards and answers are read from the pack (`Pack`), never written here. Helpers:
/// `PackPlay` (SK102ScientistTopic1UITests.swift). Muted (`SKApp.make()`). Run once on iPhone 16.
@MainActor
final class SK117DiscovererPlayUITests: XCTestCase {
    static let oceansKey = "new-oceans"
    static let waterKey = "introduction-to-states-of-matter-and-changing-states"
    static let solarKey = "new-solar-system"
    static let riversKey = "new-rivers-and-lakes"
    static let plantsKey = "what-plants-do-and-what-they-need"
    static let lightKey = "introduction-to-light-and-shadows"
    static let soundKey = "introduction-to-sound"
    static let natureKey = "living-things-and-the-environment"
    /// Lô 4 and lô 5: (syllabus key, lesson numbers, shot tag). SK-169: `new-weather` 4 is now an
    /// `axis` board (was `row`); `openPlay` reads the pack's type, so the list stays. No other test
    /// here points at a lesson SK-169 gave a new Chơi (`khung-long` 2, `thoi-tiet` 3, `da-va-dat` 7,
    /// `be-mat` 4 keep their baskets; their changed questions are answered from the pack).
    static let batch4: [(String, [Int], String)] = [
        ("new-earth-surface", [3, 5], "es"), ("new-dinosaurs", [1, 5], "dn"), ("new-breathing", [2, 3], "br"),
    ]
    static let batch5: [(String, [Int], String)] = [
        ("new-brain", [2], "bn"), ("new-weather", [4], "wt"), ("rocks-and-soils", [3, 12, 13, 14], "rs"),
        ("new-rivers-and-lakes", [7], "rl"),
    ]

    private var pack: Pack!

    override func setUp() async throws {
        continueAfterFailure = false
        pack = try Pack.load()
    }

    func testOceansLesson8RowToReward() throws {
        let lesson = try lesson(Self.oceansKey, 8)
        XCTAssertEqual(lesson.playLayout, "row", "dai-duong lesson 8 plays a row board")
        XCTAssertEqual(slotCount(lesson), 6, "dai-duong lesson 8: 6 places")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "free places on the board")
        // SK-148: Học reordered (key points take groups 2, 3, 5); Tổng kết read against the pack.
        XCTAssertFalse(lesson.exploreGroupKeys.isEmpty, "dai-duong lesson 8 has Học groups")
        XCTAssertFalse(lesson.words.isEmpty, "dai-duong lesson 8 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk148-o8")
    }

    func testWaterLesson6StackToReward() throws {
        let lesson = try lesson(Self.waterKey, 6)
        XCTAssertEqual(lesson.playLayout, "stack", "nuoc-doi-dang lesson 6 plays a stack board")
        XCTAssertNotNil(play(lesson)["background_image"], "nuoc-doi-dang lesson 6: the stack has a background picture")
        // SK-152: Học reordered (Condensing last; key points take groups 2, 3, 4), words `droplet`,
        // `mist` left and `cloud` new; Tổng kết read against the pack.
        XCTAssertEqual(slotCount(lesson), 3, "nuoc-doi-dang lesson 6: 3 tiers")
        XCTAssertFalse(lesson.exploreGroupKeys.isEmpty, "nuoc-doi-dang lesson 6 has Học groups")
        XCTAssertFalse(lesson.words.isEmpty, "nuoc-doi-dang lesson 6 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk152-w6")
    }

    func testSolarLesson4CycleToReward() throws {
        let lesson = try lesson(Self.solarKey, 4)
        XCTAssertEqual(lesson.playLayout, "cycle", "he-mat-troi lesson 4 plays a cycle board")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "free places on the board")
        // SK-144: Học lost its fifth group (`explore_moon_rock`); four pages, then Chơi.
        XCTAssertEqual(lesson.exploreGroupKeys.count, 4, "he-mat-troi lesson 4: four Học groups, got \(lesson.exploreGroupKeys)")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "he-mat-troi lesson 4 has an order_sequence question")
        XCTAssertFalse(lesson.words.isEmpty, "he-mat-troi lesson 4 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk144-s4")
    }

    func testSolarLesson8ThreeBasketsToReward() throws {
        let lesson = try lesson(Self.solarKey, 8)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "he-mat-troi lesson 8 plays baskets")
        let groups = Set(lesson.sortCards.map(\.group))
        XCTAssertEqual(groups.count, 3, "he-mat-troi lesson 8: three baskets, got \(groups.sorted())")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in groups.sorted() {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "basket \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-s8-00-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk117-s8")
    }

    func testEverySolarLessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay([(Self.solarKey, 8)], tag: { _ in "s" }), 8, "8 lessons opened")
    }

    func testEveryLessonOfBothTopicsOpensItsPlay() throws {
        let seen = openEveryPlay([(Self.oceansKey, 8), (Self.waterKey, 7)], tag: { $0 == Self.oceansKey ? "o" : "w" })
        XCTAssertEqual(seen, 15, "15 lessons opened")
    }

    // MARK: Lô 4 and lô 5

    func testDinosaursLesson5AxisSixToReward() throws {
        let lesson = try lesson("new-dinosaurs", 5)
        XCTAssertEqual(lesson.playLayout, "axis", "khung-long lesson 5 plays an axis board")
        XCTAssertEqual(slotCount(lesson), 6, "khung-long lesson 5: 6 places")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-d5-00-board")
        let bank = probes(app, suffix: ".name", prefix: "lesson.arrange.card.")
        XCTAssertGreaterThan(bank.count, 0, "name probes on the bank (is -SKPlayProbe on?), \(lesson.arrangeCards.count) cards")
        for (card, slot) in lesson.arrangePlaces { PackPlay.put(app, card: card, slot: slot) }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-d5-01-board-filled")
        let places = probes(app, suffix: ".name", prefix: "lesson.arrange.slot.")
        XCTAssertGreaterThan(places.count, 0, "name probes on the places")
        let cut = (bank + places).filter { !SK116ArrangeLabelsUITests.seenWhole($0.value) }
        XCTAssertTrue(cut.isEmpty, "names cut on the six-place axis:\n" + cut.map { "\($0.id) \($0.value)" }.joined(separator: "\n"))
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.isEnabled, "every place filled; \(A2Lesson.screenNow(app))")
        check.tap()
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)
        quizToReward(lesson, in: app, shotPrefix: "sk117-d5")
    }

    func testRocksLesson14StackFiveToReward() throws {
        let lesson = try lesson("rocks-and-soils", 14)
        XCTAssertEqual(lesson.playLayout, "stack", "da-va-dat lesson 14 plays a stack board")
        XCTAssertEqual(slotCount(lesson), 5, "da-va-dat lesson 14: 5 tiers")
        XCTAssertNotNil(play(lesson)["background_image"], "da-va-dat lesson 14: the stack has a background picture")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-r14-00-board")
        for (card, slot) in lesson.arrangePlaces { PackPlay.put(app, card: card, slot: slot) }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk117-r14-01-board-filled")
        let pictures = probes(app, suffix: ".picture", prefix: "lesson.arrange.slot.")
        XCTAssertEqual(pictures.count, 5, "a picture probe per stack tier")
        let short = pictures.filter { !$0.value.hasPrefix("ok") }
        XCTAssertTrue(short.isEmpty, "stack pictures not whole: \(short)")
        let check = app.buttons["lesson.arrange.check"].firstMatch
        XCTAssertTrue(check.isEnabled, "every tier filled; \(A2Lesson.screenNow(app))")
        check.tap()
        A2Lesson.tap(app, "lesson.play.done", timeout: 10)
        // SK-140: Tổng kết read against the pack on the way (shots `sk140-r14-*`).
        quizToReward(lesson, in: app, shotPrefix: "sk140-r14", checkRecap: true)
    }

    // MARK: SK-131

    func testEarthLesson3StackToReward() throws {
        let lesson = try lesson("new-earth-surface", 3)
        XCTAssertEqual(lesson.playLayout, "stack", "be-mat-trai-dat lesson 3 plays a stack board")
        playToReward(lesson, shotPrefix: "sk131-e3")
    }

    func testEarthLesson4BasketsToReward() throws {
        let lesson = try lesson("new-earth-surface", 4)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "be-mat-trai-dat lesson 4 plays baskets")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "multi_choice" }, "be-mat-trai-dat lesson 4 has a multi_choice question")
        let groups = Set(lesson.sortCards.map(\.group))
        XCTAssertFalse(groups.isEmpty, "be-mat-trai-dat lesson 4: cards in baskets")
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        for group in groups.sorted() {
            XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                          "basket \(group); \(A2Lesson.screenNow(app))")
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "sk131-e4-00-baskets")
        PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        quizToReward(lesson, in: app, shotPrefix: "sk131-e4")
    }

    // MARK: SK-134

    func testDinosaursLesson2BasketsToReward() throws {
        let lesson = try lesson("new-dinosaurs", 2)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "khung-long lesson 2 plays baskets")
        XCTAssertEqual(Set(lesson.sortCards.map(\.group)).count, 3, "khung-long lesson 2: three baskets")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk134-d2")
    }

    func testBreathingLesson2RowToReward() throws {
        let lesson = try lesson("new-breathing", 2)
        XCTAssertEqual(lesson.playLayout, "row", "ho-hap lesson 2 plays a row board")
        XCTAssertFalse(lesson.words.isEmpty, "ho-hap lesson 2 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk134-b2")
    }

    // MARK: SK-137

    func testBrainLesson2RowToReward() throws {
        let lesson = try lesson("new-brain", 2)
        XCTAssertEqual(lesson.playLayout, "row", "nao-bo-va-giac-quan lesson 2 plays a row board")
        XCTAssertFalse(lesson.words.isEmpty, "nao-bo-va-giac-quan lesson 2 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk137-n2")
    }

    func testWeatherLesson3BasketsToReward() throws {
        let lesson = try lesson("new-weather", 3)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "thoi-tiet-va-thien-tai lesson 3 plays baskets")
        XCTAssertFalse(lesson.sortCards.isEmpty, "thoi-tiet-va-thien-tai lesson 3: cards in baskets")
        XCTAssertFalse(lesson.words.isEmpty, "thoi-tiet-va-thien-tai lesson 3 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk137-w3")
    }

    // MARK: SK-139 / SK-140

    func testRocksLesson7BasketsToReward() throws {
        let lesson = try lesson("rocks-and-soils", 7)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "da-va-dat lesson 7 plays baskets")
        XCTAssertEqual(Set(lesson.sortCards.map(\.group)).count, 3, "da-va-dat lesson 7: three baskets")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "da-va-dat lesson 7 has an order_sequence question")
        XCTAssertFalse(lesson.words.isEmpty, "da-va-dat lesson 7 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk139-r7")
    }

    // MARK: SK-155

    func testRiversLesson6CycleToReward() throws {
        let lesson = try lesson(Self.riversKey, 6)
        XCTAssertEqual(lesson.playLayout, "cycle", "song-ho lesson 6 plays a cycle board")
        XCTAssertNotNil(play(lesson)["background_image"], "song-ho lesson 6: the cycle has a background picture")
        XCTAssertEqual(slotCount(lesson), 4, "song-ho lesson 6: 4 places")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "free places on the board")
        // SK-155: Học reordered (The water cycle last; key points take groups 2, 3, 5).
        XCTAssertEqual(lesson.exploreGroupKeys.count, 5, "song-ho lesson 6: five Học groups, got \(lesson.exploreGroupKeys)")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "arrange_board" }, "song-ho lesson 6 has an arrange_board question")
        XCTAssertFalse(lesson.words.isEmpty, "song-ho lesson 6 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk155-r6")
    }

    func testEveryRiversLessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay([(Self.riversKey, 7)], tag: { _ in "rv" }), 7, "7 lessons opened")
    }

    // MARK: SK-157

    func testPlantsLesson6RowToReward() throws {
        let lesson = try lesson(Self.plantsKey, 6)
        XCTAssertEqual(lesson.playLayout, "row", "cay-song lesson 6 plays a row board")
        XCTAssertEqual(slotCount(lesson), 5, "cay-song lesson 6: 5 places")
        XCTAssertFalse(lesson.arrangePlaces.isEmpty, "free places on the board")
        // SK-157: four Học groups; key points take groups 2, 3, 4.
        XCTAssertEqual(lesson.exploreGroupKeys.count, 4, "cay-song lesson 6: four Học groups, got \(lesson.exploreGroupKeys)")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "arrange_board" }, "cay-song lesson 6 has an arrange_board question")
        XCTAssertFalse(lesson.words.isEmpty, "cay-song lesson 6 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk157-p6")
    }

    func testEveryPlantsLessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay([(Self.plantsKey, 9)], tag: { _ in "pl" }), 9, "9 lessons opened")
    }

    // MARK: SK-158 / SK-159

    func testLightLesson7BasketsToReward() throws {
        let lesson = try lesson(Self.lightKey, 7)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "anh-sang lesson 7 plays baskets")
        XCTAssertEqual(Set(lesson.sortCards.map(\.group)).count, 2, "anh-sang lesson 7: two baskets")
        // SK-158: four Học groups (Most things reflect first); key points take groups 1, 2, 4.
        XCTAssertEqual(lesson.exploreGroupKeys.count, 4, "anh-sang lesson 7: four Học groups, got \(lesson.exploreGroupKeys)")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "anh-sang lesson 7 has an order_sequence question")
        XCTAssertFalse(lesson.words.isEmpty, "anh-sang lesson 7 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk158-l7")
    }

    func testSoundLesson5BasketsToReward() throws {
        let lesson = try lesson(Self.soundKey, 5)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "am-thanh lesson 5 plays baskets")
        XCTAssertEqual(Set(lesson.sortCards.map(\.group)).count, 2, "am-thanh lesson 5: two baskets")
        // SK-159: Học rebuilt, `explore_rumble` left for `explore_loud`; key points take groups 1, 3, 4.
        XCTAssertEqual(lesson.exploreGroupKeys.count, 4, "am-thanh lesson 5: four Học groups, got \(lesson.exploreGroupKeys)")
        XCTAssertFalse(lesson.exploreGroupKeys.contains("explore_rumble"),
                       "am-thanh lesson 5: `explore_rumble` left in SK-159 (pack not rebuilt?), got \(lesson.exploreGroupKeys)")
        XCTAssertFalse(lesson.words.isEmpty, "am-thanh lesson 5 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk159-s5")
    }

    func testEveryLightAndSoundLessonOpensItsPlay() throws {
        let seen = openEveryPlay([(Self.lightKey, 8), (Self.soundKey, 7)], tag: { $0 == Self.lightKey ? "li" : "so" })
        XCTAssertEqual(seen, 15, "15 lessons opened")
    }

    // MARK: SK-160

    func testNaturePackRebuiltForSK160() throws {
        let rebuilt = "(pack not rebuilt after SK-160?)"
        // Lesson 1 q2: the wrong card `q2_predator` left for `q2_chain`.
        let food = try lesson(Self.natureKey, 1)
        let q2 = try XCTUnwrap(food.quiz.first { $0.format == "fill_blank_bank" }, "bao-ve lesson 1: a fill_blank_bank question")
        let bank = (q2.raw["bank"] as? [[String: Any]] ?? []).compactMap { $0["key"] as? String }
        XCTAssertTrue(bank.contains("q2_chain"), "bao-ve lesson 1 q2: `q2_chain` in the bank \(rebuilt), got \(bank)")
        XCTAssertFalse(bank.contains("q2_predator"), "bao-ve lesson 1 q2: `q2_predator` left \(rebuilt), got \(bank)")
        // Lesson 2: three EN names of the cycle board reworded.
        let balance = try lesson(Self.natureKey, 2)
        XCTAssertEqual(balance.playLayout, "cycle", "bao-ve lesson 2 plays a cycle board")
        let names = (play(balance)["cards"] as? [[String: Any]] ?? [])
            .compactMap { ($0["label"] as? [String: Any])?["en"] as? String }
        for name in ["Lynx go up", "Hares go down", "Lynx go down"] {
            XCTAssertTrue(names.contains(name), "bao-ve lesson 2: card '\(name)' \(rebuilt), got \(names)")
        }
        // Lesson 3: q1 right answer "all the sea otters"; q3 option `q3_more` for `q3_moon`.
        let gone = try lesson(Self.natureKey, 3)
        let q1 = try XCTUnwrap(gone.quiz.first { $0.key == "q1" }, "bao-ve lesson 3: q1")
        let right = (q1.raw["options"] as? [[String: Any]] ?? []).filter { $0["correct"] as? Bool == true }
            .compactMap { ($0["label"] as? [String: Any])?["en"] as? String }
        XCTAssertEqual(right, ["all the sea otters"], "bao-ve lesson 3 q1: the right answer \(rebuilt)")
        let q3 = try XCTUnwrap(gone.quiz.first { $0.key == "q3" }, "bao-ve lesson 3: q3")
        XCTAssertTrue(q3.optionKeys.contains("q3_more"), "bao-ve lesson 3 q3: `q3_more` \(rebuilt), got \(q3.optionKeys)")
        XCTAssertFalse(q3.optionKeys.contains("q3_moon"), "bao-ve lesson 3 q3: `q3_moon` left \(rebuilt), got \(q3.optionKeys)")
        // Lesson 6 q1 (version 2): now a false statement.
        let keep = try lesson(Self.natureKey, 6)
        let first = try XCTUnwrap(keep.quiz.first, "bao-ve lesson 6: a quiz")
        XCTAssertEqual(first.format, "true_false", "bao-ve lesson 6 q1 is true_false")
        XCTAssertFalse(first.isTrue, "bao-ve lesson 6 q1: the answer is now false \(rebuilt)")
    }

    func testNatureLesson1BasketsToReward() throws {
        let lesson = try lesson(Self.natureKey, 1)
        XCTAssertEqual(play(lesson)["type"] as? String, "sort_into_groups", "bao-ve lesson 1 plays baskets")
        XCTAssertEqual(Set(lesson.sortCards.map(\.group)).count, 2, "bao-ve lesson 1: two baskets")
        // SK-160: four Học groups (the food chain recalled first); key points take groups 2, 3, 4.
        XCTAssertEqual(lesson.exploreGroupKeys.count, 4, "bao-ve lesson 1: four Học groups, got \(lesson.exploreGroupKeys)")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "fill_blank_bank" }, "bao-ve lesson 1 has a fill_blank_bank question")
        XCTAssertTrue(lesson.quiz.contains { $0.format == "order_sequence" }, "bao-ve lesson 1 has an order_sequence question")
        XCTAssertFalse(lesson.words.isEmpty, "bao-ve lesson 1 has new words")
        playToRewardCheckingRecap(lesson, shotPrefix: "sk160-n1")
    }

    func testEveryNatureLessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay([(Self.natureKey, 6)], tag: { _ in "na" }), 6, "6 lessons opened")
    }

    func testEveryBatch4LessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay(lessonsOf: Self.batch4), 6, "6 lessons of lô 4 opened")
    }

    func testEveryBatch5LessonOpensItsPlay() throws {
        XCTAssertEqual(openEveryPlay(lessonsOf: Self.batch5), 7, "7 lessons of lô 5 opened")
    }

    // MARK: Helpers

    /// The given lessons of the topics opened right at Chơi. Returns how many.
    private func openEveryPlay(lessonsOf batch: [(String, [Int], String)]) -> Int {
        var seen = 0
        for (key, numbers, tag) in batch {
            for number in numbers {
                guard let lesson = pack.lessons(ofTopic: key).first(where: { $0.number == number })?.lesson else {
                    XCTFail("lesson \(number) of \(key) is not in content/.build/pack")
                    continue
                }
                if openPlay(lesson, name: "\(key)/\(number) \(lesson.slug)", shot: "sk117-play-\(tag)\(number)") { seen += 1 }
            }
        }
        return seen
    }

    /// One lesson opened right at Chơi: its baskets or its board. False when it has neither.
    @discardableResult
    private func openPlay(_ lesson: Pack.Lesson, name: String, shot: String) -> Bool {
        let type = play(lesson)["type"] as? String
        XCTAssertTrue(type == "sort_into_groups" || type == "arrange_board", "\(name): play is \(type ?? "none")")
        let app = launchAtPlay(lesson)
        defer { app.terminate() }
        if type == "arrange_board" {
            guard A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20) else {
                XCTFail("\(name): no board; \(A2Lesson.screenNow(app))"); return false
            }
            XCTAssertTrue(app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 5),
                          "\(name): no check; \(A2Lesson.screenNow(app))")
        } else {
            let group = lesson.sortCards.first?.group ?? ""
            XCTAssertFalse(group.isEmpty, "\(name): no card in the baskets")
            guard app.buttons["lesson.sort.basket.\(group)"].firstMatch.waitForExistence(timeout: 20) else {
                XCTFail("\(name): no basket \(group); \(A2Lesson.screenNow(app))"); return false
            }
        }
        usleep(PlayDrag.settle)
        PackPlay.shot(self, shot)
        return true
    }

    /// The SK-116 probes (`-SKPlayProbe YES`): (identifier, value) of every element whose
    /// identifier starts with `prefix` and ends with `suffix`.
    private func probes(_ app: XCUIApplication, suffix: String, prefix: String) -> [(id: String, value: String)] {
        let query = app.descendants(matching: .any)
            .matching(NSPredicate(format: "identifier BEGINSWITH %@ AND identifier ENDSWITH %@", prefix, suffix))
        return query.allElementsBoundByIndex.map { ($0.identifier, $0.value as? String ?? "") }
    }

    /// Every lesson of the topics opened right at Chơi: its baskets or its board. Returns how many.
    private func openEveryPlay(_ topics: [(String, Int)], tag: (String) -> String) -> Int {
        var seen = 0
        for (key, count) in topics {
            let lessons = pack.lessons(ofTopic: key)
            XCTAssertEqual(lessons.map(\.number), Array(1...count), "\(key): lessons 1–\(count) in the pack")
            for (number, lesson) in lessons {
                let name = "\(key)/\(number) \(lesson.slug)"
                let type = play(lesson)["type"] as? String
                XCTAssertTrue(type == "sort_into_groups" || type == "arrange_board", "\(name): play is \(type ?? "none")")
                let app = launchAtPlay(lesson)
                if type == "arrange_board" {
                    XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 20),
                                  "\(name): no board; \(A2Lesson.screenNow(app))")
                    XCTAssertTrue(app.buttons["lesson.arrange.check"].firstMatch.waitForExistence(timeout: 5),
                                  "\(name): no check; \(A2Lesson.screenNow(app))")
                } else {
                    let group = lesson.sortCards.first?.group ?? ""
                    XCTAssertFalse(group.isEmpty, "\(name): no card in the baskets")
                    XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].firstMatch.waitForExistence(timeout: 20),
                                  "\(name): no basket \(group); \(A2Lesson.screenNow(app))")
                }
                usleep(PlayDrag.settle)
                PackPlay.shot(self, "sk117-play-\(tag(key))\(number)")
                app.terminate()
                seen += 1
            }
        }
        return seen
    }

    /// Khởi động, Học, the board right at the first check, the quiz all right, Tổng kết, Thưởng.
    private func playToReward(_ lesson: Pack.Lesson, shotPrefix: String) {
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
        usleep(PlayDrag.settle)
        PackPlay.shot(self, "\(shotPrefix)-00-board")
        PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "\(shotPrefix)-01-board-filled")
        quizToReward(lesson, in: app, shotPrefix: shotPrefix)
    }

    /// SK-134: Khởi động, Học, Chơi (baskets, or a board right at the first check), the quiz all
    /// right, then Tổng kết read against the pack: page 1 one card per key point with its words,
    /// page 2 every new word of `word_list` and the objective; then Thưởng.
    private func playToRewardCheckingRecap(_ lesson: Pack.Lesson, shotPrefix: String) {
        let app = PackPlay.launch(openLesson: lesson.id)
        PackPlay.warmup(lesson, in: app)
        A2Lesson.learn(app)
        if lesson.sortCards.isEmpty {
            XCTAssertTrue(A2Lesson.element(app, "lesson.arrange.board").waitForExistence(timeout: 10), "the board; \(A2Lesson.screenNow(app))")
            usleep(PlayDrag.settle)
            PackPlay.shot(self, "\(shotPrefix)-00-board")
            PackPlay.arrangeBoard(lesson, in: app, test: self, shot: "\(shotPrefix)-01-board-filled")
        } else {
            for group in Set(lesson.sortCards.map(\.group)).sorted() {
                XCTAssertTrue(app.buttons["lesson.sort.basket.\(group)"].waitForExistence(timeout: 10),
                              "basket \(group); \(A2Lesson.screenNow(app))")
            }
            usleep(PlayDrag.settle)
            PackPlay.shot(self, "\(shotPrefix)-00-baskets")
            PlayDrag.sortAll(app, lesson.sortCards, slug: lesson.slug)
        }
        A2Lesson.waitQuiz(app)
        for item in lesson.quiz {
            PackPlay.answerRight(item, in: app)
            A2Lesson.next(app)
        }
        // SK-136: the Tổng kết checks moved to `PackPlay.recapToRewardCheckingPack` (shared with
        // Scientist), same checks and shot names.
        PackPlay.recapToRewardCheckingPack(lesson, in: app, test: self,
                                           shots: ("\(shotPrefix)-02-recap1", "\(shotPrefix)-03-recap2", "\(shotPrefix)-04-reward"))
        app.terminate()
    }

    /// The quiz all right, Tổng kết, Thưởng. SK-140: `checkRecap` reads Tổng kết against the
    /// pack on the way (`PackPlay.recapToRewardCheckingPack`).
    private func quizToReward(_ lesson: Pack.Lesson, in app: XCUIApplication, shotPrefix: String, checkRecap: Bool = false) {
        A2Lesson.waitQuiz(app)
        for (index, item) in lesson.quiz.enumerated() {
            PackPlay.answerRight(item, in: app)
            if item.format == "order_sequence" { PackPlay.shot(self, "\(shotPrefix)-02-quiz-order-q\(index + 1)") }
            A2Lesson.next(app)
        }
        if checkRecap {
            PackPlay.recapToRewardCheckingPack(lesson, in: app, test: self,
                                               shots: ("\(shotPrefix)-03-recap1", "\(shotPrefix)-04-recap2", "\(shotPrefix)-05-reward"))
            app.terminate()
            return
        }
        A2Lesson.throughRecap(app)
        PackPlay.shot(self, "\(shotPrefix)-03-reward")
        app.terminate()
    }

    private func launchAtPlay(_ lesson: Pack.Lesson) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US", "-SKSyncOff", "YES",
                               "-SKTestProfile", "YES", "-SKResetProfile", "YES", "-SKReduceMotion", "YES",
                               "-SKOpenLesson", lesson.id, "-SKOpenAtPlay", "YES"]
            + PlayDrag.noHint + LearnGate.off + PlayDrag.probe
        app.launch()
        return app
    }

    private func play(_ lesson: Pack.Lesson) -> [String: Any] { lesson.raw["play"] as? [String: Any] ?? [:] }

    private func slotCount(_ lesson: Pack.Lesson) -> Int { (play(lesson)["slots"] as? [Any])?.count ?? 0 }

    private func lesson(_ topic: String, _ number: Int) throws -> Pack.Lesson {
        try XCTUnwrap(pack.lessons(ofTopic: topic).first { $0.number == number }?.lesson,
                      "lesson \(number) of \(topic) is not in content/.build/pack")
    }
}
