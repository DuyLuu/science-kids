import XCTest

/// SK-183 on the simulator, against the debug fake server (`-SKFakeAccount YES`: code `123456`;
/// `family@example.com` Lan + Bin (full at 2), `one@example.com` Mai, `empty@example.com` none).
/// Each test starts as a new install (`-SKResetProfile YES`). Screens are kept as attachments
/// (`shot`) for the hand-over.
///
/// - `testDeleteAccount` (D6): sign in → Góc phụ huynh, "Xoá tài khoản" seen without scrolling →
///   gate → what goes (Lan, Bin) → code → Welcome with "Đã xoá tài khoản".
/// - `testGuestDeletesData` (D8): guest → "Xoá dữ liệu của bé" → gate → Xoá → Welcome slip.
/// - `testMergeAsNewProfile` (M1): guest Minh → Đăng nhập one@ → the choice → Thêm mới → done →
///   "Ai đang học?" with Minh and Mai.
/// - `testMergeIntoFullAccount` (M3, M5): guest Minh → family@ (full) → no Thêm mới → Gộp vào Lan.
/// - `testHideRestoreDelete` (H1–H6): Quản lý Bin → Ẩn → Hồ sơ đã ẩn → Đưa về lại → Ẩn → Xoá hẳn.
/// - `testAccountGoneOnRelaunch` (K1): signed in, relaunched with the user deleted on the server
///   → Welcome with the slip "Tài khoản này không còn nữa".
@MainActor
final class AccountManageUITests: XCTestCase {
    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
    }

    private func launch(reset: Bool, extra: [String] = []) -> XCUIApplication {
        let app = SKApp.make()
        app.launchArguments = ["-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKFakeAccount", "YES", "-SKReduceMotion", "YES"]
            + (reset ? ["-SKResetProfile", "YES"] : []) + extra + LearnGate.off
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    @discardableResult
    private func waitFor(_ app: XCUIApplication, _ identifier: String, timeout: TimeInterval = 8, _ message: String) -> XCUIElement {
        let found = element(app, identifier)
        XCTAssertTrue(found.waitForExistence(timeout: timeout), message)
        return found
    }

    private func shot(_ app: XCUIApplication, _ name: String) {
        let attachment = XCTAttachment(screenshot: app.screenshot())
        attachment.name = name
        attachment.lifetime = .keepAlways
        add(attachment)
    }

    private func createGuestProfile(_ app: XCUIApplication, name: String = "Minh") {
        XCTAssertTrue(app.buttons["welcome.next"].waitForExistence(timeout: 15), "Welcome did not open")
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

    /// Welcome → Đăng nhập → family@ → done → "Ai đang học?" → `child`'s Home.
    private func signInFamily(_ app: XCUIApplication, child: String = "Lan") {
        XCTAssertTrue(app.buttons["welcome.signin"].waitForExistence(timeout: 15), "Welcome has no sign-in link")
        app.buttons["welcome.signin"].tap()
        passGate(app)
        sendEmail(app, "family@example.com")
        typeCode(app, "123456")
        waitFor(app, "auth.done.title", timeout: 10, "sign-in did not finish")
        app.buttons["auth.done.button"].tap()
        waitFor(app, "who.title", "the account's profiles did not open Who is learning")
        app.buttons["who.profile.\(child)"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8))
    }

    private func openParentsCorner(_ app: XCUIApplication) {
        app.buttons["home.avatar"].tap()
        let parent = app.buttons["who.parent"]
        XCTAssertTrue(parent.waitForExistence(timeout: 5), "no Góc phụ huynh on Who is learning")
        parent.tap()
        passGate(app)
        waitFor(app, "parent.title", "parents' corner did not open")
        // SK-185: the corner opens on Báo cáo; the account is the second tab.
        app.buttons["parent.tab.account"].tap()
    }

    // MARK: - B2, B3

    func testDeleteAccount() throws {
        let app = launch(reset: true)
        signInFamily(app)
        openParentsCorner(app)
        let delete = app.buttons["account.delete.button"]
        XCTAssertTrue(delete.waitForExistence(timeout: 5), "no Xoá tài khoản")
        XCTAssertTrue(delete.isHittable, "Xoá tài khoản must show without scrolling (D6)")
        XCTAssertTrue(app.buttons["profile.manage.Bin"].exists, "no Quản lý on a profile row")
        shot(app, "SK183-parent-corner-signed2")
        delete.tap()
        passGate(app)
        let profiles = waitFor(app, "account.delete.item.profiles", "the explain screen did not open")
        XCTAssertTrue(profiles.label.contains("Lan") && profiles.label.contains("Bin"), "names: \(profiles.label)")
        shot(app, "SK183-delete-explain")
        app.buttons["account.delete.go"].tap()
        waitFor(app, "account.delete.code.title", "the deletion code screen did not open")
        XCTAssertFalse(app.buttons["auth.code.confirm"].isEnabled, "Xoá tài khoản must wait for six digits")
        shot(app, "SK183-delete-code")
        typeCode(app, "123456")
        waitFor(app, "welcome.notice", timeout: 10, "Welcome did not say the account was deleted")
        shot(app, "SK183-welcome-deleted")
        app.buttons["welcome.notice.ok"].tap()
        XCTAssertFalse(element(app, "welcome.notice").waitForExistence(timeout: 1))
        XCTAssertTrue(app.buttons["welcome.next"].exists)
    }

    func testGuestDeletesData() throws {
        let app = launch(reset: true)
        createGuestProfile(app)
        openParentsCorner(app)
        let delete = app.buttons["guest.delete.button"]
        XCTAssertTrue(delete.waitForExistence(timeout: 5), "no Xoá dữ liệu của bé")
        shot(app, "SK183-parent-corner-guest")
        delete.tap()
        passGate(app)
        waitFor(app, "guest.delete.body", "the guest explain screen did not open")
        shot(app, "SK183-guest-delete-explain")
        app.buttons["account.delete.go"].tap()
        waitFor(app, "welcome.notice", timeout: 10, "Welcome did not say the data was deleted")
        shot(app, "SK183-welcome-guest-deleted")
    }

    // MARK: - B5

    func testMergeAsNewProfile() throws {
        let app = launch(reset: true)
        createGuestProfile(app)
        openParentsCorner(app)
        app.buttons["account.guest.signin"].tap()
        sendEmail(app, "one@example.com")
        typeCode(app, "123456")
        waitFor(app, "merge.title", timeout: 10, "the merge choice did not open")
        XCTAssertTrue(app.buttons["merge.into.Mai"].exists, "no Gộp vào hồ sơ Mai")
        XCTAssertTrue(app.buttons["merge.discard"].exists)
        shot(app, "SK183-merge-room")
        app.buttons["merge.new"].tap()
        waitFor(app, "auth.done.title", timeout: 10, "the merge did not finish")
        shot(app, "SK183-merge-done")
        app.buttons["auth.done.button"].tap()
        waitFor(app, "who.title", "two profiles did not open Who is learning")
        XCTAssertTrue(app.buttons["who.profile.Minh"].exists && app.buttons["who.profile.Mai"].exists)
    }

    func testMergeIntoFullAccount() throws {
        let app = launch(reset: true)
        createGuestProfile(app)
        openParentsCorner(app)
        app.buttons["account.guest.signin"].tap()
        sendEmail(app, "family@example.com")
        typeCode(app, "123456")
        waitFor(app, "merge.full", timeout: 10, "the full account did not say so")
        XCTAssertFalse(app.buttons["merge.new"].exists, "Thêm mới on a full account")
        shot(app, "SK183-merge-full")
        app.buttons["merge.discard"].tap()
        waitFor(app, "dialog.proceed", "no second ask before dropping the progress")
        shot(app, "SK183-merge-discard-ask")
        app.buttons["dialog.safe"].tap()
        app.buttons["merge.into.Lan"].tap()
        waitFor(app, "auth.done.title", timeout: 10, "the merge did not finish")
        app.buttons["auth.done.button"].tap()
        waitFor(app, "who.title", "the account's profiles did not open Who is learning")
        XCTAssertFalse(app.buttons["who.profile.Minh"].exists, "the guest's profile stayed after into")
    }

    // MARK: - B6

    func testHideRestoreDelete() throws {
        let app = launch(reset: true)
        signInFamily(app)
        openParentsCorner(app)
        app.buttons["profile.manage.Bin"].tap()
        waitFor(app, "profile.manage.title", "Quản lý did not open")
        shot(app, "SK183-profile-manage")
        app.buttons["profile.archive.button"].tap()
        waitFor(app, "dialog.proceed", "no ask before hiding")
        shot(app, "SK183-archive-ask")
        app.buttons["dialog.proceed"].tap()
        let open = app.buttons["profile.hidden.open"]
        XCTAssertTrue(open.waitForExistence(timeout: 8), "no Hồ sơ đã ẩn after hiding")
        XCTAssertFalse(element(app, "account.profile.Bin").exists, "Bin still listed")
        shot(app, "SK183-parent-corner-hidden")
        open.tap()
        waitFor(app, "profile.hidden.title", "Hồ sơ đã ẩn did not open")
        shot(app, "SK183-hidden-profiles")
        app.buttons["profile.restore.Bin"].tap()
        // The last hidden one back: the list is empty, the screen goes back to the corner with Bin.
        waitFor(app, "account.profile.Bin", "Bin did not come back")
        app.buttons["profile.manage.Bin"].tap()
        app.buttons["profile.archive.button"].tap()
        app.buttons["dialog.proceed"].tap()
        XCTAssertTrue(open.waitForExistence(timeout: 8))
        open.tap()
        app.buttons["profile.delete.Bin"].tap()
        passGate(app)
        waitFor(app, "dialog.proceed", "no first ask")
        shot(app, "SK183-delete-profile-1")
        app.buttons["dialog.proceed"].tap()
        let title = element(app, "dialog.title")
        let second = expectation(for: NSPredicate(format: "label CONTAINS %@", "lần cuối"), evaluatedWith: title)
        wait(for: [second], timeout: 5)
        shot(app, "SK183-delete-profile-2")
        app.buttons["dialog.proceed"].tap()
        XCTAssertTrue(element(app, "parent.title").waitForExistence(timeout: 8), "not back on Góc phụ huynh")
        XCTAssertFalse(app.buttons["profile.hidden.open"].waitForExistence(timeout: 2), "Hồ sơ đã ẩn still shows")
    }

    // MARK: - B4

    func testAccountGoneOnRelaunch() throws {
        var app = launch(reset: true)
        signInFamily(app)
        app.terminate()
        app = launch(reset: false, extra: ["-SKFakeAccountGone", "YES"])
        waitFor(app, "welcome.notice", timeout: 15, "Welcome did not say the account is gone")
        assertWelcomeFits(app)
        shot(app, "SK183-welcome-gone")
    }

    /// Decision 32: the account's session refused → Welcome with the "sign-in ended" slip; the
    /// same account signs in again and its two profiles are there.
    func testSessionRefusedThenSameAccountAgain() throws {
        var app = launch(reset: true)
        signInFamily(app)
        app.terminate()
        app = launch(reset: false, extra: ["-SKFakeAccountRefused", "YES"])
        waitFor(app, "welcome.notice", timeout: 15, "Welcome did not say the sign-in ended")
        assertWelcomeFits(app)
        shot(app, "SK183-welcome-ended")
        app.buttons["welcome.notice.ok"].tap()
        signInFamily(app, child: "Bin")
    }

    /// Tester SK-183 góp ý 3: with the slip, the question and the first mode card still show above
    /// "Tiếp" on an iPhone 16.
    private func assertWelcomeFits(_ app: XCUIApplication) {
        let first = app.buttons["welcome.mode.bilingual"]
        XCTAssertTrue(first.waitForExistence(timeout: 5))
        XCTAssertTrue(first.isHittable, "the first mode card is under the slip or Tiếp")
        let next = app.buttons["welcome.next"]
        if next.exists { XCTAssertLessThanOrEqual(first.frame.maxY, next.frame.minY, "the first mode card is under Tiếp") }
    }
}
