import XCTest

/// SK-185 on the simulator (R1–R8), against the debug fake server (`-SKFakeAccount YES`: code
/// `123456`; `family@example.com` has Lan, seeded with lessons and minutes, and Bin, with
/// nothing). The app runs on its bundle only (`SKApp.makeBundleOnly`, downloads off), so "Why we
/// breathe" is not on the device and its goal and words come from `report-index.json` (R3).
///
/// - `testGuestSeesInvitation` (R1): guest → Góc phụ huynh opens on Báo cáo → the invitation →
///   Đăng ký tài khoản → SK-182's email step.
/// - `testFamilyReport` (R5, R2, R3, R4, R7, R8): gate closed (`-SKFakeReportGate premium`) → the
///   locked screen, no price, Quay lại only; relaunched with the gate open → Lan's report: the
///   seed's numbers plus this device's minutes (sent before the report, R7), 7 columns, goals
///   for the parent, new words, ≤ 3 points to talk about with the misconceptions, three kinds of
///   question and no "DOK", one VoiceOver line for the chart, targets ≥ 44; 30 days → 30
///   columns, the days before `usage_since` said, not drawn as 0; Bin → the empty state.
/// - `testOfflineRetryAndAccountGone` (R6): first report call offline → "Thử lại" → the report;
///   relaunched with the user deleted when the report is asked for → Welcome, "Tài khoản này
///   không còn nữa".
///
/// Lan's seed (`FakeReportBuilder`, days before today → minutes): 0: 20, 1: 15, 3: 25, 4: 18,
/// 6: 12, 9: 10, 12: 22, 13: 16; lessons 20, 10, 3, 1 and 0 days ago (4 in 30 days, 3 in 7).
@MainActor
final class ParentReportUITests: XCTestCase {
    /// Seeded minutes of Lan's last 7 days, and of the 7 before.
    private let seedWeek = 90
    private let seedWeekBefore = 48

    override func setUp() async throws {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = .portrait
    }

    private func launch(reset: Bool, extra: [String] = []) -> XCUIApplication {
        let app = SKApp.makeBundleOnly(baseURL: "none")
        app.launchArguments = ["-AppleLanguages", "(vi)", "-AppleLocale", "vi_VN", "-SKFakeAccount", "YES", "-SKReduceMotion", "YES"]
            + (reset ? ["-SKResetProfile", "YES"] : []) + extra + LearnGate.off
        app.launch()
        return app
    }

    private func element(_ app: XCUIApplication, _ identifier: String) -> XCUIElement {
        app.descendants(matching: .any)[identifier].firstMatch
    }

    @discardableResult
    private func waitFor(_ app: XCUIApplication, _ identifier: String, timeout: TimeInterval = 10, _ message: String) -> XCUIElement {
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

    private func passGate(_ app: XCUIApplication) {
        let problem = waitFor(app, "gate.problem", "the gate did not open")
        let numbers = problem.label.split(whereSeparator: { !$0.isNumber }).compactMap { Int($0) }
        XCTAssertEqual(numbers.count, 2, "gate label: \(problem.label)")
        let answer = app.textFields["gate.answer"]
        answer.tap()
        answer.typeText("\(numbers[0] * numbers[1])")
        app.buttons["gate.confirm"].tap()
    }

    private func signInFamily(_ app: XCUIApplication) {
        XCTAssertTrue(app.buttons["welcome.signin"].waitForExistence(timeout: 15), "Welcome has no sign-in link")
        app.buttons["welcome.signin"].tap()
        passGate(app)
        let field = app.textFields["auth.email"]
        XCTAssertTrue(field.waitForExistence(timeout: 5), "email step did not open")
        field.tap()
        field.typeText("family@example.com")
        app.buttons["auth.email.send"].tap()
        let code = app.textFields["auth.code"]
        XCTAssertTrue(code.waitForExistence(timeout: 5), "code step did not open")
        code.tap()
        code.typeText("123456")
        app.buttons["auth.code.confirm"].tap()
        waitFor(app, "auth.done.title", timeout: 10, "sign-in did not finish")
        app.buttons["auth.done.button"].tap()
        pickLan(app)
    }

    private func pickLan(_ app: XCUIApplication) {
        waitFor(app, "who.title", timeout: 15, "the account's profiles did not open Who is learning")
        app.buttons["who.profile.Lan"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8), "Lan's Home did not open")
    }

    /// Home → avatar → Góc phụ huynh → gate: the corner on its Báo cáo tab.
    private func openReports(_ app: XCUIApplication) {
        app.buttons["home.avatar"].tap()
        let parent = app.buttons["who.parent"]
        XCTAssertTrue(parent.waitForExistence(timeout: 5), "no Góc phụ huynh on Who is learning")
        parent.tap()
        passGate(app)
        waitFor(app, "parent.tab.report", "parents' corner did not open")
        XCTAssertTrue(app.buttons["parent.tab.report"].isSelected, "Báo cáo must be the tab Góc phụ huynh opens on")
    }

    /// "Thời gian dùng app: 1 giờ 31 phút" → 91.
    private func minutes(in label: String) -> Int {
        let numbers = label.split(whereSeparator: { !$0.isNumber }).compactMap { Int($0) }
        if label.contains("giờ"), numbers.count >= 2 { return numbers[numbers.count - 2] * 60 + numbers[numbers.count - 1] }
        return numbers.last ?? -1
    }

    private func assertTarget(_ item: XCUIElement, _ name: String) {
        XCTAssertGreaterThanOrEqual(item.frame.height, 44, "\(name) is \(item.frame.height) pt tall")
    }

    // MARK: - R1

    func testGuestSeesInvitation() throws {
        let app = launch(reset: true)
        XCTAssertTrue(app.buttons["welcome.next"].waitForExistence(timeout: 15), "Welcome did not open")
        app.buttons["welcome.mode.bilingual"].tap()
        app.buttons["welcome.next"].tap()
        let field = app.textFields["profile.name"]
        XCTAssertTrue(field.waitForExistence(timeout: 5), "Profile did not open")
        field.tap()
        field.typeText("Minh")
        app.buttons["profile.avatar.ech"].tap()
        app.buttons["profile.grade.3"].tap()
        app.buttons["profile.start"].tap()
        XCTAssertTrue(app.staticTexts["home.greeting"].waitForExistence(timeout: 8), "Home did not open")

        openReports(app)
        waitFor(app, "report.guest.title", "no invitation for a guest")
        XCTAssertFalse(element(app, "report.list.title").exists, "a guest has no profile list")
        shot(app, "SK185-guest")
        app.buttons["report.guest.signup"].tap()
        XCTAssertTrue(app.textFields["auth.email"].waitForExistence(timeout: 5), "the invitation did not open the sign-up")
    }

    // MARK: - R5, R2, R3, R4, R7, R8

    func testFamilyReport() throws {
        // R5: the gate closed → the locked screen, nothing to buy.
        var app = launch(reset: true, extra: ["-SKFakeReportGate", "premium"])
        signInFamily(app)
        openReports(app)
        app.buttons["report.row.Lan"].tap()
        waitFor(app, "report.locked", timeout: 12, "no locked screen with the gate closed")
        XCTAssertTrue(app.buttons["report.locked.back"].exists)
        for word in ["Premium", "₫", "VND", "mua"] {
            let found = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS[c] %@", word)).count
            XCTAssertEqual(found, 0, "the locked screen says \(word)")
        }
        XCTAssertFalse(element(app, "report.range.7d").exists, "no period choice on the locked screen")
        shot(app, "SK185-locked")
        app.terminate()

        // The gate open again: the report, no new app (the gate is read each time).
        app = launch(reset: false)
        pickLan(app)
        openReports(app)

        // R2: the list without numbers, then one tap.
        waitFor(app, "report.list.title", "no profile list")
        XCTAssertTrue(app.buttons["report.row.Lan"].exists && app.buttons["report.row.Bin"].exists, "Lan and Bin are not listed")
        XCTAssertFalse(element(app, "report.sum.screen").exists, "numbers on the profile list")
        assertTarget(app.buttons["report.row.Lan"], "a profile row")
        XCTAssertGreaterThanOrEqual(app.buttons["report.row.Lan"].frame.height, 80)
        shot(app, "SK185-list")
        app.buttons["report.row.Lan"].tap()

        let screen = waitFor(app, "report.sum.screen", timeout: 12, "Lan's report did not open")
        let total = minutes(in: screen.label)
        // R7: this device's minutes on Home were sent before the report was read.
        XCTAssertGreaterThan(total, seedWeek, "this device's minutes are missing: \(screen.label)")
        XCTAssertLessThan(total, seedWeek + 15, "too many minutes: \(screen.label)")
        let average = Int((Double(total) / 7).rounded())
        XCTAssertTrue(element(app, "report.sum.avg").label.contains("\(average) phút"), "average: \(element(app, "report.sum.avg").label)")
        XCTAssertTrue(element(app, "report.sum.lesson").label.contains("46 phút"), "lesson minutes: \(element(app, "report.sum.lesson").label)")
        XCTAssertTrue(element(app, "report.sum.lessons").label.contains("3 bài"), element(app, "report.sum.lessons").label)
        XCTAssertTrue(element(app, "report.sum.days").label.contains("3 ngày"), element(app, "report.sum.days").label)
        XCTAssertTrue(element(app, "report.sum.streak").label.contains("2 ngày"), element(app, "report.sum.streak").label)
        // R8: one line for the chart; 7 columns.
        let chart = element(app, "report.chart")
        XCTAssertTrue(chart.label.hasPrefix("Số phút mỗi ngày trong 7 ngày qua"), "chart: \(chart.label)")
        XCTAssertTrue(chart.label.contains("Tổng cộng \(total) phút"), "chart: \(chart.label)")
        XCTAssertFalse(element(app, "report.chart.nodata").exists, "7 days are all counted")
        XCTAssertTrue(element(app, "report.compare.sentence").label.hasPrefix("Nhiều hơn \(total - seedWeekBefore) phút"), element(app, "report.compare.sentence").label)
        for name in ["report.range.7d", "report.range.30d", "report.usage.help", "report.back"] {
            assertTarget(app.buttons[name], name)
        }
        shot(app, "SK185-report7-top")

        // R3: goals for the parent, a lesson of a topic not on the device, words, review, kinds.
        let breathing = element(app, "report.lesson.objective.41512052-e9f3-4050-9660-f5b3e2c09f4c")
        XCTAssertTrue(breathing.exists, "no goal for Why we breathe (report-index.json)")
        XCTAssertTrue(breathing.label.contains("Con đã học được") && breathing.label.contains("Con nói được"), breathing.label)
        XCTAssertTrue(element(app, "report.lesson.objective.9a489ced-a28a-42dd-adb4-ad3eaf43d638").label.contains("Con biết khủng long"))
        XCTAssertTrue(element(app, "report.words").exists)
        XCTAssertTrue(element(app, "report.review.item.0").label.contains("Con có thể đang nghĩ"), "a misconception first")
        XCTAssertTrue(element(app, "report.review.item.2").exists)
        XCTAssertFalse(element(app, "report.review.item.3").exists, "at most 3 points")
        for kind in ["recall", "understand", "reason"] {
            XCTAssertTrue(element(app, "report.kinds.\(kind)").exists, "no \(kind) kind")
        }
        let dok = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS 'DOK'")).count
        XCTAssertEqual(dok, 0, "the parent never reads DOK")

        app.swipeUp()
        app.swipeUp()
        shot(app, "SK185-report7-learn")
        app.swipeUp()
        app.swipeUp()
        shot(app, "SK185-report7-review")
        app.swipeUp()
        app.swipeUp()
        shot(app, "SK185-report7-end")
        app.swipeDown()
        app.swipeDown()
        app.swipeDown()
        app.swipeDown()
        app.swipeDown()
        app.swipeDown()

        // "Con số này đếm gì?"
        app.buttons["report.usage.help"].tap()
        waitFor(app, "report.usage.title", "the explanation did not open")
        shot(app, "SK185-usage-help")
        app.buttons["report.usage.close"].tap()
        XCTAssertTrue(element(app, "report.usage.title").waitForNonExistence(timeout: 5))

        // 30 days: 30 columns, the days before usage_since said (R4), minutes not compared.
        app.buttons["report.range.30d"].tap()
        let month = element(app, "report.chart")
        let monthLoaded = expectation(for: NSPredicate(format: "label BEGINSWITH %@", "Số phút mỗi ngày trong 30 ngày qua"), evaluatedWith: month)
        wait(for: [monthLoaded], timeout: 10)
        XCTAssertTrue(month.label.contains("Tổng cộng \(total + seedWeekBefore) phút"), "30 days: \(month.label)")
        XCTAssertTrue(element(app, "report.chart.nodata").label.hasPrefix("Chưa có số phút trước ngày"), element(app, "report.chart.nodata").label)
        XCTAssertTrue(element(app, "report.sum.lessons").label.contains("4 bài"))
        XCTAssertEqual(element(app, "report.compare.sentence").label, "Chưa có gì để so sánh.")
        XCTAssertTrue(element(app, "report.sum.avg").label.contains("\(Int((Double(total + seedWeekBefore) / 14).rounded())) phút"), "average over the 14 days counted")
        shot(app, "SK185-report30-top")

        // R4: Bin has nothing → the empty state.
        app.buttons["report.back"].tap()
        waitFor(app, "report.list.title", "not back on the list")
        app.buttons["report.row.Bin"].tap()
        waitFor(app, "report.empty", timeout: 12, "no empty state for Bin")
        XCTAssertTrue(app.buttons["report.empty.try30"].exists)
        shot(app, "SK185-empty")
    }

    // MARK: - R6

    func testOfflineRetryAndAccountGone() throws {
        var app = launch(reset: true, extra: ["-SKFakeAccountFail", "reportOffline"])
        signInFamily(app)
        openReports(app)
        app.buttons["report.row.Lan"].tap()
        waitFor(app, "report.offline", timeout: 15, "no offline state")
        shot(app, "SK185-offline")
        app.buttons["report.retry"].tap()
        waitFor(app, "report.sum.screen", timeout: 12, "Thử lại did not open the report")
        app.terminate()

        app = launch(reset: false, extra: ["-SKFakeAccountFail", "reportGone"])
        pickLan(app)
        openReports(app)
        app.buttons["report.row.Lan"].tap()
        waitFor(app, "welcome.notice", timeout: 15, "the lost account did not take the Account-Gone path")
        shot(app, "SK185-account-gone")
    }
}
