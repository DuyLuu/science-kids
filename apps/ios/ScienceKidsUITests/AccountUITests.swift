import XCTest

/// SK-182 on the simulator, against the debug fake server (`-SKFakeAccount YES`: code `123456`,
/// `000000` expired, guests 1 profile, parents 2, seeded `family@example.com` with Lan and Bin).
/// `-SKResetProfile YES` starts as a new install and empties the fake server too.
///
/// - `testGuestSignsUpAddsSecondProfileSwitchesAndSignsOut`: guest → Thêm hồ sơ → gate → cần tài
///   khoản → email → code → done → Thêm hồ sơ (frog taken) → Home of the new child → relaunch →
///   "Ai đang học?" 2/2 without the Add tile → switch → Góc phụ huynh → Đăng xuất → Welcome.
/// - `testGateAndCodeMistakes`: wrong gate answer (new sum), wrong code (kept), expired code, the
///   60 s countdown.
/// - `testSignInFromWelcomeBringsTheProfiles`: Welcome → Đăng nhập → the account's two profiles
///   come down → "Ai đang học?" in the Explorer layout (Bin is grade 1) → Bin's Home.
@MainActor
final class AccountUITests: XCTestCase {
    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
    }

    private func launch(reset: Bool) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKFakeAccount", "YES", "-SKReduceMotion", "YES"]
            + (reset ? ["-SKResetProfile", "YES"] : []) + LearnGate.off
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    private func waitFor(_ app: XCUIApplication, _ identifier: String, timeout: TimeInterval = 8, _ message: String) -> XCUIElement {
        let found = element(app, identifier)
        XCTAssertTrue(found.waitForExistence(timeout: timeout), message)
        return found
    }

    private func createGuestProfile(_ app: XCUIApplication, name: String = "Minh") {
        XCTAssertTrue(app.buttons["welcome.next"].waitForExistence(timeout: 15), "Welcome did not open")
        XCTAssertTrue(app.buttons["welcome.signin"].exists, "Welcome has no sign-in link")
        app.buttons["welcome.mode.bilingual"].tap()
        app.buttons["welcome.next"].tap()
        let field = app.textFields["profile.name"]
        XCTAssertTrue(field.waitForExistence(timeout: 5), "Profile did not open")
        field.tap()
        field.typeText(name)
        app.buttons["profile.avatar.ech"].tap()
        app.buttons["profile.grade.3"].tap()
        app.buttons["profile.start"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8), "Home did not open")
    }

    /// Reads the sum from its VoiceOver label ("13 nhân 7 bằng mấy?") and answers it.
    private func passGate(_ app: XCUIApplication) {
        let problem = waitFor(app, "gate.problem", "the gate did not open")
        let numbers = problem.label.split(whereSeparator: { !$0.isNumber }).compactMap { Int($0) }
        XCTAssertEqual(numbers.count, 2, "gate label: \(problem.label)")
        let answer = app.textFields["gate.answer"]
        answer.tap()
        answer.typeText("\(numbers[0] * numbers[1])")
        app.buttons["gate.confirm"].tap()
    }

    private func sendEmail(_ app: XCUIApplication, _ email: String) {
        let field = app.textFields["auth.email"]
        XCTAssertTrue(field.waitForExistence(timeout: 5), "email step did not open")
        field.tap()
        field.typeText(email)
        app.buttons["auth.email.send"].tap()
        XCTAssertTrue(element(app, "auth.code").waitForExistence(timeout: 5), "code step did not open")
    }

    private func typeCode(_ app: XCUIApplication, _ code: String) {
        let field = app.textFields["auth.code"]
        field.tap()
        field.typeText(code)
        app.buttons["auth.code.confirm"].tap()
    }

    // MARK: - Main flow

    func testGuestSignsUpAddsSecondProfileSwitchesAndSignsOut() throws {
        var app = launch(reset: true)
        createGuestProfile(app)

        // Guest: "Ai đang học?" shows the Add tile with "Cần tài khoản".
        app.buttons["home.avatar"].tap()
        _ = waitFor(app, "who.title", "Who is learning did not open from Home")
        XCTAssertTrue(app.buttons["who.back"].exists)
        app.buttons["who.add"].tap()
        passGate(app)
        _ = waitFor(app, "account.add.need_account.action", "a guest was not told a second profile needs an account")
        app.buttons["account.add.need_account.action"].tap()
        XCTAssertTrue(element(app, "auth.guest_card").waitForExistence(timeout: 5), "the guest profile card is missing")
        sendEmail(app, "parent@example.com")
        typeCode(app, "123456")
        _ = waitFor(app, "auth.done.title", "sign-up did not finish")
        app.buttons["auth.done.button"].tap()

        // A6: on to the second profile; the frog is the first child's.
        let name = app.textFields["profile.name"]
        XCTAssertTrue(name.waitForExistence(timeout: 5), "Add profile did not follow the sign-up")
        XCTAssertFalse(app.buttons["profile.avatar.ech"].isEnabled, "the avatar in use is not dimmed")
        name.tap()
        name.typeText("Lan")
        app.buttons["profile.grade.2"].tap()
        app.buttons["profile.start"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8), "Home did not open after adding")
        XCTAssertEqual(app.staticTexts["home.greeting"].label, "Chào Lan!")

        // Relaunch: two profiles → "Ai đang học?" first, full (2/2), no Add tile.
        app.terminate()
        app = launch(reset: false)
        _ = waitFor(app, "who.title", timeout: 15, "two profiles did not open on Who is learning")
        XCTAssertFalse(app.buttons["who.back"].exists, "the launch picker must not close")
        XCTAssertEqual(element(app, "who.count").label, "2 trên 2 hồ sơ")
        XCTAssertTrue(element(app, "who.full").exists, "no 'Đã đủ 2 hồ sơ'")
        XCTAssertFalse(app.buttons["who.add"].exists, "Add tile shown on a full account")
        app.buttons["who.profile.Minh"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8))
        XCTAssertEqual(app.staticTexts["home.greeting"].label, "Chào Minh!")

        // Góc phụ huynh → Đăng xuất → Welcome.
        app.buttons["home.avatar"].tap()
        app.buttons["who.parent"].tap()
        passGate(app)
        _ = waitFor(app, "parent.tab.account", "parents' corner did not open")
        app.buttons["parent.tab.account"].tap()  // SK-185: Báo cáo is the first tab
        XCTAssertEqual(waitFor(app, "account.email", "parents' corner did not open").label, "parent@example.com")
        XCTAssertTrue(element(app, "account.profiles.full").exists)
        app.buttons["account.signout"].tap()
        _ = waitFor(app, "dialog.proceed", "no sign-out confirmation")
        app.buttons["dialog.proceed"].tap()
        XCTAssertTrue(app.buttons["welcome.next"].waitForExistence(timeout: 10), "sign-out did not end on Welcome")
    }

    // MARK: - Mistakes

    func testGateAndCodeMistakes() throws {
        let app = launch(reset: true)
        createGuestProfile(app)
        app.buttons["home.avatar"].tap()
        app.buttons["who.parent"].tap()

        // Wrong answer: a slip and a new sum.
        let problem = waitFor(app, "gate.problem", "the gate did not open")
        let first = problem.label
        let answer = app.textFields["gate.answer"]
        answer.tap()
        answer.typeText("1")
        app.buttons["gate.confirm"].tap()
        _ = waitFor(app, "gate.wrong", "no slip after a wrong answer")
        XCTAssertNotEqual(problem.label, first, "the sum did not change")
        passGate(app)

        _ = waitFor(app, "parent.tab.account", "guest parents' corner did not open")
        app.buttons["parent.tab.account"].tap()  // SK-185: Báo cáo is the first tab
        _ = waitFor(app, "account.guest.signup", "guest parents' corner did not open")
        app.buttons["account.guest.signup"].tap()
        sendEmail(app, "parent@example.com")
        XCTAssertTrue(element(app, "auth.code.resend_wait").exists, "no 60 s countdown")

        typeCode(app, "999999")
        _ = waitFor(app, "auth.error", "no message after a wrong code")
        // The field reads its count to VoiceOver ("Mã sáu số, đã nhập 6 số"): six digits kept.
        XCTAssertTrue((app.textFields["auth.code"].value as? String)?.contains("6") == true, "a wrong code must stay")

        let field = app.textFields["auth.code"]
        field.tap()
        field.typeText(String(repeating: XCUIKeyboardKey.delete.rawValue, count: 6) + "000000")
        app.buttons["auth.code.confirm"].tap()
        let expired = expectation(for: NSPredicate(format: "label CONTAINS %@", "hết hạn"), evaluatedWith: element(app, "auth.error"))
        wait(for: [expired], timeout: 5)
        XCTAssertTrue(app.buttons["auth.code.confirm"].exists)
    }

    // MARK: - Sign-in on a new device

    func testSignInFromWelcomeBringsTheProfiles() throws {
        let app = launch(reset: true)
        XCTAssertTrue(app.buttons["welcome.signin"].waitForExistence(timeout: 15), "Welcome has no sign-in link")
        app.buttons["welcome.signin"].tap()
        passGate(app)
        sendEmail(app, "family@example.com")
        typeCode(app, "123456")
        _ = waitFor(app, "auth.done.title", timeout: 10, "sign-in did not finish")
        app.buttons["auth.done.button"].tap()
        _ = waitFor(app, "who.title", "the account's profiles did not open Who is learning")
        XCTAssertEqual(element(app, "who.title").label, "Ai đang học nào?", "not the Explorer layout")
        XCTAssertTrue(app.buttons["who.profile.Lan"].exists)
        app.buttons["who.profile.Bin"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8))
        XCTAssertEqual(app.staticTexts["home.greeting"].label, "Chào Bin!")
    }
}
