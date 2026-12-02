/// XP earned by one lesson attempt, shown on the Reward screen.
///
/// Provisional (SK-010 decision 2): technical-plan B4.4 rules; the server settles XP at
/// milestone 3. SK-101: vector `lesson-xp` (`compute_xp`) covers the quiz, game, lesson and
/// open question parts.
public struct XPAward: Hashable, Sendable {
    /// `xp_per_correct` × quiz points (a question right only on a later try earns nothing).
    public var correct: Int
    /// `xp_game_complete` when the mini-game was finished.
    public var gameComplete: Int
    /// `xp_lesson_complete` when the lesson is completed (all quiz questions answered).
    public var lessonComplete: Int
    /// SK-101: `xp_open_response` once the model answer of the open question was opened.
    public var openResponse: Int
    /// SK-101 Q2: `xp_experiment` once the home experiment reached Giải thích.
    public var experiment: Int

    public init(correct: Int, gameComplete: Int, lessonComplete: Int, openResponse: Int = 0, experiment: Int = 0) {
        self.correct = correct
        self.gameComplete = gameComplete
        self.lessonComplete = lessonComplete
        self.openResponse = openResponse
        self.experiment = experiment
    }

    public var total: Int { correct + gameComplete + lessonComplete + openResponse + experiment }
}

/// What the child did with the open question (SK-101, vector `lesson-xp` `open_response`): kept
/// on the device only, for Tổng kết; never the child's words.
public struct OpenResponseOutcome: Hashable, Sendable {
    /// The child opened "Xem câu trả lời mẫu".
    public var revealed: Bool
    /// Ideas of the model answer the child marked.
    public var pointsChecked: Int
    public var pointsTotal: Int

    public init(revealed: Bool, pointsChecked: Int, pointsTotal: Int) {
        self.revealed = revealed
        self.pointsChecked = pointsChecked
        self.pointsTotal = pointsTotal
    }
}

/// Why `computeLessonXP` refused its input (vector `lesson-xp`).
public enum XPError: String, Error, Hashable, Sendable {
    /// The model answer opened before the quiz was complete, or more ideas marked than it has.
    case invalidOpenResponse = "invalid_open_response"

    public var code: String { rawValue }
}

/// XP of one quiz question, as the result sheet shows it ("+10 XP"): `xp_per_correct` × the
/// question's `points` from `scoreItem` (B4.4). The same rule `computeXP` sums for the lesson, so the
/// quiz screen and Thưởng never disagree (SK-012 tester L4). Warmup questions earn none: callers
/// pass quiz scores only.
public func computeItemXP(score: ItemScore, rules: XPRules) -> Int {
    max(0, score.points) * rules.perCorrect
}

/// XP of one lesson attempt (B4.4): only added, never taken off. Warmup earns no XP.
/// The B4.4 "review reaches mastery +20" rule has no rules key yet and is not counted.
public func computeXP(score: LessonScore, gameCompleted: Bool, rules: XPRules) -> XPAward {
    XPAward(
        correct: max(0, score.correct) * rules.perCorrect,
        gameComplete: gameCompleted ? rules.gameComplete : 0,
        lessonComplete: score.completed ? rules.lessonComplete : 0
    )
}

/// XP of one lesson attempt with SK-101's effort parts (`compute_xp` of vector `lesson-xp`):
/// the open question adds `xp_open_response` once the model answer was opened, whatever the
/// ideas marked (D6); it never changes the score or the stars. `experimentDone`: the home
/// experiment reached Giải thích (`xp_experiment`, pm Q2; vectors lesson-xp-011…014).
/// `openResponse` is `nil` when the lesson has no open question.
public func computeLessonXP(
    score: LessonScore, gameCompleted: Bool, openResponse: OpenResponseOutcome?,
    experimentDone: Bool = false, rules: XPRules
) -> Result<XPAward, XPError> {
    if let open = openResponse {
        guard open.pointsChecked >= 0, open.pointsChecked <= open.pointsTotal,
              !(open.revealed && !score.completed)
        else { return .failure(.invalidOpenResponse) }
    }
    var award = computeXP(score: score, gameCompleted: gameCompleted, rules: rules)
    award.openResponse = openResponse?.revealed == true ? rules.openResponse : 0
    award.experiment = experimentDone ? rules.experiment : 0
    return .success(award)
}
