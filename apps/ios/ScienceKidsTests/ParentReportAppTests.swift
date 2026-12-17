import Foundation
import Profiles
import Reports
import Sync
import Testing
@testable import ScienceKids

// SK-185, app side, with the fake server of `AccountAppTests.swift`: what the usage count is told
// as the screens change (B1), usage sent from an account only and removed with the account
// (U4), the report sending first (R7), a guest (R1), the gate closed (R5), offline (R6).

@MainActor
@Suite struct ParentReportAppTests {
    typealias Device = AccountAppTests.Device

    /// Lets the Observation hand-off (`trackUsageContext`) run.
    static func settle() async {
        for _ in 0..<5 { await Task.yield() }
    }

    /// B1: no profile → excluded; Home → app; Góc phụ huynh (any grown-up flow) → excluded; a
    /// lesson on the stack → lesson; "Ai đang học?" → excluded. The tracker follows.
    @Test func usageActivityFollowsTheScreens() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let model = device.model(server: AppFakeServer())
        await model.restoreAccountIfNeeded()
        #expect(model.usageActivity == .excluded)
        let minh = try AccountAppTests.profile("Minh")
        try model.createProfile(minh)
        await Self.settle()
        #expect(model.usageActivity == .app)
        #expect(model.usage.profile?.childId == minh.id)
        #expect(model.usage.profile?.timezone == minh.timezone)
        #expect(model.usage.activity == .app)

        model.accountFlow = .parentCorner
        await Self.settle()
        #expect(model.usage.activity == .excluded)
        model.accountFlow = nil
        model.path = [.lesson(topicID: UUID(), lessonID: UUID())]
        await Self.settle()
        #expect(model.usage.activity == .lesson)
        model.path = []
        model.showProfilePicker()
        await Self.settle()
        #expect(model.usage.activity == .excluded)
        model.closeProfilePicker()
        await Self.settle()
        #expect(model.usage.activity == .app)
    }

    /// U4: a guest's usage makes no `submit_usage`; signed up, it goes; signing out removes
    /// `sync/usage.json` with the account's files.
    @Test func usageGoesFromAnAccountAndLeavesWithIt() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let minh = try AccountAppTests.profile("Minh")
        try model.createProfile(minh)
        await model.syncNow()
        model.sync?.addUsage([UsageEntry(childId: minh.id, localDate: "2026-12-17", seconds: 600, lessonSeconds: 300)])
        #expect(device.exists("sync/usage.json"))
        await model.syncNow()
        #expect(await !server.calls.contains("submit_usage"), "a guest's usage stays on the device")

        try await AccountAppTests.signUp(model)
        await model.syncNow()
        #expect(await server.calls.filter { $0 == "submit_usage" }.count == 1)
        #expect(model.sync?.pendingUsageCount == 0)

        #expect(await model.signOut() == .signedOut)
        #expect(!device.exists("sync/usage.json"))
    }

    /// R1: a guest gets the invitation without a call. R7: opening a report sends the waiting
    /// attempts and usage first. R5: the gate closed → locked. R6: offline → offline.
    @Test func reportStates() async throws {
        let device = Device()
        defer { device.cleanUp() }
        let server = AppFakeServer()
        let model = device.model(server: server)
        let minh = try AccountAppTests.profile("Minh")
        try model.createProfile(minh)
        await model.syncNow()
        #expect(await model.loadParentReport(childId: minh.id, range: .week) == .needsAccount)
        #expect(await !server.calls.contains("get_parent_report"))

        try await AccountAppTests.signUp(model)
        await model.syncNow()
        await server.setOffline(true)
        let record = SyncAppTests.record(day: "2026-12-17", stars: 2, child: minh.id)
        try device.attempts.append(record)
        await model.sync?.attemptFinished(AttemptPayload(record))
        model.sync?.addUsage([UsageEntry(childId: minh.id, localDate: "2026-12-17", seconds: 900, lessonSeconds: 300)])
        await server.setOffline(false)
        let before = await server.calls.count

        let opened = await model.loadParentReport(childId: minh.id, range: .week)
        guard case .ready(let summary) = opened else {
            Issue.record("report not ready: \(opened)")
            return
        }
        #expect(summary.range == .week)
        #expect(summary.overview.screenMinutes == 15)
        let calls = Array(await server.calls.dropFirst(before))
        let report = try #require(calls.firstIndex(of: "get_parent_report"))
        #expect(calls.firstIndex(of: "submit_attempts").map { $0 < report } == true)
        #expect(calls.firstIndex(of: "submit_usage").map { $0 < report } == true)

        await server.setReportGate("premium")
        #expect(await model.loadParentReport(childId: minh.id, range: .month, sendsFirst: false) == .locked)
        await server.setReportGate("open")
        await server.setOffline(true)
        #expect(await model.loadParentReport(childId: minh.id, range: .week) == .offline)
    }
}
